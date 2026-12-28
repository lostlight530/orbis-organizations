"""Read-only reconciliation of retained weekly projections, not source collection."""

import argparse
from datetime import date, datetime, time, timedelta, timezone
import hashlib
import json
from pathlib import Path
import re
import sys

EVENTS = ("opened_pr", "merged_pr", "closed_unmerged_pr", "opened_issue", "closed_issue")
KINDS = EVENTS + ("open_pr", "open_issue", "unassigned_issue")
SHANGHAI = timezone(timedelta(hours=8))
UTC = timezone.utc
REPO = re.compile(r"[A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9_][A-Za-z0-9_.-]*")
SUCCESS = {"MATCH", "OPEN_TIME_DIFFERENCE", "SNAPSHOT_TIME_DIFFERENCE"}
# Exact observed source revisions at the policy transition, not a version guess.
KNOWN_GENERATOR_POLICIES = {
    "3f05538a32f91a2a0cbfb5962c2f1f67ba97a7b9": "legacy",
    "ea2b31336c8727f32929bf18da6dd99a900a73ec": "current",
    "6353f68eba7d68ec319297a825da2158f646e8ac": "current",
    "373e1a1637c30ebf94b38c4a8cfa56bda159859f": "current",
}


class ReplayError(ValueError):
    """The retained material does not support the requested replay."""


def require(condition, reason):
    if not condition:
        raise ReplayError(reason)


def stamp(value):
    require(isinstance(value, str), "Invalid timestamp")
    # The recorded projections use UTC ISO timestamps and UTC SQL timestamps.
    require(re.fullmatch(r"\d{4}-\d\d-\d\d(?:T| )\d\d:\d\d:\d\d(?:\.\d{1,3})?Z?", value),
            "Invalid timestamp")
    require(value.endswith("Z") or " " in value, "Timestamp has no UTC convention")
    try:
        return datetime.fromisoformat(value.replace("Z", "+00:00")).replace(tzinfo=UTC)
    except ValueError as exc:
        raise ReplayError("Invalid timestamp") from exc


def iso(value):
    return value.isoformat(timespec="milliseconds").replace("+00:00", "Z")


def window_for(end):
    try:
        until = date.fromisoformat(end)
    except (ValueError, TypeError) as exc:
        raise ReplayError("Invalid week end") from exc
    require(until.isoformat() == end and until.weekday() == 0, "Week end must be a Monday")
    try:
        start = until - timedelta(days=7)
    except OverflowError as exc:
        raise ReplayError("Invalid week end") from exc
    return {"from": start.isoformat(), "to": end,
            "fromUtc": iso(datetime.combine(start, time(), SHANGHAI).astimezone(UTC)),
            "toUtc": iso(datetime.combine(until, time(), SHANGHAI).astimezone(UTC)),
            "timezone": "Asia/Shanghai"}


def no_duplicates(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, "Duplicate JSON member")
        result[key] = value
    return result


def nonfinite(value):
    raise ReplayError("Non-finite JSON number")


def read_json(root, relative, digests):
    path = root / relative
    require(path.resolve().is_relative_to(root), "Input path leaves the selected package")
    try:
        with path.open("rb") as file:
            raw = file.read(16 * 1024 * 1024 + 1)
        require(len(raw) <= 16 * 1024 * 1024, "Input exceeds replay bound")
        digests[relative] = hashlib.sha256(raw).hexdigest()
        result = json.loads(raw, object_pairs_hook=no_duplicates, parse_constant=nonfinite)
    except (OSError, UnicodeError, json.JSONDecodeError) as exc:
        raise ReplayError(f"Cannot read {relative}") from exc
    require(isinstance(result, dict), "Expected JSON object")
    return result


def row_map(rows):
    require(isinstance(rows, list), "Missing retained row array")
    maps = {kind: {} for kind in KINDS}
    for row in rows:
        require(isinstance(row, dict) and row.get("kind") in KINDS, "Unclassified row")
        kind, number = row["kind"], row.get("number")
        require(type(number) is int and 0 < number <= 2**53 - 1, "Invalid record number")
        require(number not in maps[kind], "Duplicate classified record")
        maps[kind][number] = stamp(row.get("event_time"))
    require(not (maps["merged_pr"].keys() & maps["closed_unmerged_pr"].keys()),
            "Conflicting PR closure")
    pr_ids = set().union(*(maps[k].keys() for k in KINDS if k.endswith("_pr")))
    issue_ids = set().union(*(maps[k].keys() for k in KINDS if k.endswith("_issue")))
    require(not (pr_ids & issue_ids), "PR and Issue number collision")
    require(all(maps["open_issue"].get(n) == t for n, t in maps["unassigned_issue"].items()),
            "Inconsistent unassigned issue")
    return maps


def compare(rows, reference_rows, window, policy="legacy"):
    """Recompute eight row-level comparisons from the retained projections."""
    require(policy in {"legacy", "current"}, "Unrecognized comparison policy")
    left, right = row_map(rows), row_map(reference_rows)
    start, end = stamp(window["fromUtc"]), stamp(window["toUtc"])
    cells = []
    for kind in KINDS:
        a, b = left[kind], right[kind]
        shared = a.keys() & b.keys()
        cells.append({"kind": kind, "a": len(a), "b": len(b),
                      "avaOnly": sorted(a.keys() - b.keys()), "restOnly": sorted(b.keys() - a.keys()),
                      "timeMismatch": sorted(n for n in shared if a[n] != b[n]),
                      "matched": sorted(n for n in shared if a[n] == b[n])})
    outside = any(not start <= t < end for side in (left, right)
                  for kind in EVENTS for t in side[kind].values())
    different = [c for c in cells if c["avaOnly"] or c["restOnly"] or c["timeMismatch"]]
    if outside:
        status = "WINDOW_MISMATCH"
    elif not different:
        status = "MATCH"
    elif policy == "legacy" and (len(different) == 1 and different[0]["kind"] == "opened_pr"
          and not different[0]["avaOnly"] and not different[0]["restOnly"]
          and all(abs(left["opened_pr"][n] - right["opened_pr"][n]) == timedelta(seconds=1)
                  for n in different[0]["timeMismatch"])):
        status = "OPEN_TIME_DIFFERENCE"
    elif policy == "current":
        opening = next((c for c in different if c["kind"] == "opened_pr"), None)
        snapshot = next((c for c in different if c["kind"] == "open_pr"), None)

        def one_second(a, b):
            return a is not None and b is not None and abs(a - b) == timedelta(seconds=1)

        def within(t):
            return t is not None and start <= t < end

        def opening_valid(n):
            a, b = left["opened_pr"].get(n), right["opened_pr"].get(n)
            ao, bo = left["open_pr"].get(n), right["open_pr"].get(n)
            return (one_second(a, b) and within(a) and within(b)
                    and ((ao is None and bo is None) or (ao == a and bo == b)))

        def snapshot_valid(n):
            a, b = left["open_pr"].get(n), right["open_pr"].get(n)
            if not one_second(a, b):
                return False
            if within(a) or within(b):
                return opening is not None and n in opening["timeMismatch"] and opening_valid(n)
            return True

        qualified = (all(c["kind"] in {"opened_pr", "open_pr"}
                         and not c["avaOnly"] and not c["restOnly"] for c in different)
                     and (opening is None or all(opening_valid(n) for n in opening["timeMismatch"]))
                     and (snapshot is None or all(snapshot_valid(n) for n in snapshot["timeMismatch"])))
        if qualified:
            status = "OPEN_TIME_DIFFERENCE" if opening else "SNAPSHOT_TIME_DIFFERENCE"
        else:
            status = "WINDOW_MISMATCH" if any(c["kind"] in EVENTS for c in different) else "SNAPSHOT_DIFFERENCE"
    elif any(c["kind"] in EVENTS for c in different):
        status = "WINDOW_MISMATCH"
    else:
        status = "SNAPSHOT_DIFFERENCE"
    return status, cells


def compare_recorded(rows, reference_rows, window, recorded_status, known_policy=None):
    """Preserve recorded status; compatibility does not prove the generator's policy."""
    legacy, cells = compare(rows, reference_rows, window, policy="legacy")
    current, current_cells = compare(rows, reference_rows, window, policy="current")
    require(cells == current_cells, "Policy cell identity differs")
    matching = [name for name, result in (("legacy", legacy), ("current", current))
                if result == recorded_status]
    require(bool(matching), "Recomputed status disagrees with recorded result")
    require(known_policy is None or known_policy in matching, "Recorded status disagrees with known generator policy")
    return recorded_status, cells, current, matching


def validate_coverage(coverage, reference_coverage, rows, reference_rows, window):
    require(isinstance(coverage, dict) and all(type(coverage.get(k)) is int for k in ("issues", "prs", "cap"))
            and min(coverage["issues"], coverage["prs"]) >= 0
            and coverage["issues"] + coverage["prs"] < coverage["cap"], "Unusable source coverage")
    if coverage.get("mode") is None:
        return "LEGACY_RECORDED_COUNTS_ONLY"
    require(coverage.get("mode") == "open_and_updated", "Unknown source coverage mode")
    require(type(coverage.get("rawCount")) is int
            and coverage["issues"] + coverage["prs"] <= coverage["rawCount"] < coverage["cap"], "Unusable raw source count")
    cut = stamp(coverage.get("cutoff"))
    valid_cuts = {stamp(window["fromUtc"]), stamp(window_for(window["from"])["fromUtc"])}
    require(cut in valid_cuts and stamp(coverage.get("since")) == cut - timedelta(seconds=1), "Invalid source cutoff")
    membership = coverage.get("membership")
    require(isinstance(membership, dict), "Missing bounded membership")
    ids = {}
    for key in ("issues", "prs"):
        values = membership.get(key)
        require(isinstance(values, list) and all(type(n) is int and 0 < n <= 2**53 - 1 for n in values)
                and len(set(values)) == len(values) == coverage[key], "Invalid bounded membership")
        ids[key] = set(values)
    require(not ids["issues"] & ids["prs"], "Overlapping source identities")
    for side in (rows, reference_rows):
        maps = row_map(side)
        require(all(set(maps[kind]) <= ids["prs" if kind.endswith("_pr") else "issues"] for kind in KINDS),
                "Retained rows not in bounded membership")
    require(isinstance(reference_coverage, dict)
            and isinstance(reference_coverage.get("pulls"), dict)
            and isinstance(reference_coverage.get("issuesProjection"), dict)
            and reference_coverage["pulls"].get("uniqueCount") == coverage["prs"]
            and reference_coverage["issuesProjection"].get("uniqueCount") == coverage["prs"] + coverage["issues"]
            and reference_coverage.get("projectedPrCount") == coverage["prs"]
            and reference_coverage.get("standaloneIssueCount") == coverage["issues"], "Reference coverage count mismatch")
    return "INTERNAL_BOUNDED_IDENTITIES_CHECKED"


def normalized_cells(cells):
    require(isinstance(cells, list), "Missing comparison cells")
    clean = []
    for cell in cells:
        require(isinstance(cell, dict) and cell.get("kind") in KINDS, "Invalid comparison cell")
        require(all(type(cell.get(k)) is int and cell[k] >= 0 for k in ("a", "b")), "Invalid cell count")
        item = {"kind": cell["kind"], "a": cell["a"], "b": cell["b"]}
        for key in ("avaOnly", "restOnly", "timeMismatch", "matched"):
            numbers = cell.get(key)
            require(isinstance(numbers, list) and all(type(n) is int and n > 0 for n in numbers),
                    "Invalid cell identities")
            require(len(set(numbers)) == len(numbers), "Duplicate cell identities")
            item[key] = sorted(numbers)
        clean.append(item)
    return clean


def prior_replay(prior, current_window, recorded, known_policy=None):
    if prior is None:
        require(recorded.get("prior") is None and recorded.get("priorStatus") is None,
                "Missing retained prior evidence")
        return {"replay_status": "NOT_AVAILABLE"}
    require(isinstance(prior, dict), "Invalid prior evidence")
    w = window_for(current_window["from"])
    require(prior.get("window") == w, "Prior window mismatch")
    if "rows" not in prior and "referenceRows" not in prior:
        # Earlier packages kept only the summarized prior comparison.
        # A summary is not sufficient to reproduce a row-level comparison.
        return {"replay_status": "NOT_REPLAYABLE", "reason": "Prior row projections not retained",
                "window": w}
    require(prior.get("status") == recorded.get("priorStatus"), "Prior status mismatch")
    status, cells, current, policies = compare_recorded(prior.get("rows"), prior.get("referenceRows"), w, prior.get("status"), known_policy)
    event_cells = [cell for cell in cells if cell["kind"] in EVENTS]
    require(normalized_cells(prior.get("cells")) == event_cells, "Prior cell mismatch")
    counts = {cell["kind"]: cell["a"] for cell in event_cells}
    if recorded.get("prior") is not None:
        require(status != "WINDOW_MISMATCH" and recorded["prior"] == counts, "Prior counts mismatch")
    return {"replay_status": "RECOMPUTED", "recomputed_status": status, "current_rule_status": current,
            "compatible_policies": policies, "window": w, "cells": event_cells}


def repository_replay(root, recorded, window, generator, digests):
    repo = recorded["repo"]
    prefix = "evidence/" + repo.replace("/", "--")
    evidence = read_json(root, prefix + "/evidence.json", digests)
    audit = read_json(root, prefix + "/audit.json", digests)
    for obj in (evidence, audit):
        require(obj.get("repo") == repo and obj.get("window") == window, "Repository/window mismatch")
        require(obj.get("createdAt") == recorded.get("createdAt")
                and obj.get("availableFrom") == recorded.get("availableFrom"), "Repository time mismatch")
    require(evidence.get("generator") == generator, "Generator identity mismatch")
    original = recorded.get("status")
    known_policy = KNOWN_GENERATOR_POLICIES.get(generator.get("generatorSha"))
    require(isinstance(original, str) and original in SUCCESS | {"PARTIAL", "NOT_YET_CREATED", "WINDOW_MISMATCH", "SNAPSHOT_DIFFERENCE"},
            "Unknown recorded status")
    require(audit.get("status") == original, "Recorded status mismatch")
    require(evidence.get("readEnd") == audit.get("avaReadEnd"), "Observation time mismatch")
    result = {"repo": repo, "original_status": original, "original_observation": {
        "collection_start": audit.get("collectionStart"), "read_end": evidence.get("readEnd"),
        "checked_at": audit.get("checkedAt")}}
    if original in {"PARTIAL", "NOT_YET_CREATED"}:
        return {**result, "replay_status": "NOT_REPLAYABLE",
                "reason": "Original material does not establish a complete comparison"}
    coverage = evidence.get("sourceCoverage")
    require(evidence.get("referenceCoverage") == audit.get("referenceCoverage"), "Reference coverage identity mismatch")
    coverage_check = validate_coverage(coverage, evidence.get("referenceCoverage"),
                                       evidence.get("rows"), evidence.get("referenceRows"), window)
    require(stamp(audit.get("collectionStart")) <= stamp(coverage.get("avaStart"))
            <= stamp(evidence.get("readEnd")) <= stamp(audit.get("checkedAt")), "Observation time ordering")
    status, cells, current, policies = compare_recorded(evidence.get("rows"), evidence.get("referenceRows"), window, original, known_policy)
    require(normalized_cells(audit.get("cells")) == cells, "Stored comparison disagrees with retained rows")
    require(recorded.get("counts") == [[c["kind"], c["a"]] for c in cells], "Stored counts disagree with retained rows")
    return {**result, "replay_status": "RECOMPUTED", "recomputed_status": status,
            "current_rule_status": current, "compatible_policies": policies, "known_generator_policy": known_policy, "coverage_check": coverage_check, "cells": cells,
            "counts": {c["kind"]: c["a"] for c in cells},
            "week_counts_usable": status in SUCCESS or status == "SNAPSHOT_DIFFERENCE",
            "snapshot_counts_usable": status in SUCCESS,
            "prior": prior_replay(evidence.get("priorEvidence"), window, recorded, known_policy)}


def replay(root, week_end, repositories):
    root = Path(root).resolve()
    window = window_for(week_end)
    require(isinstance(repositories, list) and 1 <= len(repositories) <= 2
            and all(isinstance(r, str) and REPO.fullmatch(r) for r in repositories)
            and len(set(repositories)) == len(repositories), "Invalid selected repositories")
    digests = {}
    status = read_json(root, "status.json", digests)
    require(status.get("window") == window, "Selected window and package differ")
    generator = status.get("generator")
    require(isinstance(generator, dict) and isinstance(generator.get("node"), str), "Missing generator metadata")
    require(isinstance(status.get("results"), list), "Missing package results")
    entries = {}
    for record in status["results"]:
        require(isinstance(record, dict) and isinstance(record.get("repo"), str)
                and REPO.fullmatch(record["repo"]) and record["repo"] not in entries, "Invalid package repository list")
        entries[record["repo"]] = record
    require(set(entries) == set(repositories), "Selected repositories and package differ")
    require(len({repo.replace("/", "--") for repo in repositories}) == len(repositories),
            "Ambiguous repository evidence paths")
    results = []
    for repo in repositories:
        try:
            results.append(repository_replay(root, entries[repo], window, generator, digests))
        except ReplayError as exc:
            results.append({"repo": repo, "original_status": entries[repo].get("status"),
                            "replay_status": "BLOCKED", "reason": str(exc)})
    return {"mode": "DERIVED_EVIDENCE_REPLAY", "source_retrieval": "NOT_EXECUTED",
            "original_generator": generator, "window": window,
            "replayed_at_utc": iso(datetime.now(UTC)), "input_sha256": digests,
            "qualification": "L1 retained row comparison only; compatible policies do not identify the original generator rule; hashes do not establish collection completeness or source authenticity",
            "results": results}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("package", type=Path)
    parser.add_argument("--week-end", required=True)
    parser.add_argument("--repository", required=True, action="append")
    args = parser.parse_args()
    try:
        output = replay(args.package, args.week_end, args.repository)
    except ReplayError as exc:
        print(json.dumps({"mode": "DERIVED_EVIDENCE_REPLAY", "source_retrieval": "NOT_EXECUTED",
                          "replay_status": "BLOCKED", "reason": str(exc)}, ensure_ascii=False, indent=2))
        return 2
    print(json.dumps(output, ensure_ascii=False, indent=2))
    return 0 if all(r.get("recomputed_status") in SUCCESS for r in output["results"]) else 1


if __name__ == "__main__":
    sys.exit(main())
