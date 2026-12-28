"""Offline tests for archived, already-derived observation rows."""
import copy
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
import replay

ARCHIVE = ROOT.parents[1] / "research/track-a/weekly-reports/2026-11-30"
REPOS = ["lostlight530/assets-knowwhere", "inclusionAI/ling-cookbook"]
END = "2026-12-07"


class ReplayTests(unittest.TestCase):
    def test_fixed_historical_package(self):
        result = replay.replay(ARCHIVE, END, REPOS)
        self.assertEqual(result["mode"], "DERIVED_EVIDENCE_REPLAY")
        self.assertEqual(result["source_retrieval"], "NOT_EXECUTED")
        self.assertEqual(result["results"][0]["recomputed_status"], "MATCH")
        self.assertEqual(result["results"][1]["recomputed_status"], "MATCH")
        self.assertEqual(result["results"][0]["counts"]["opened_pr"], 42)
        self.assertEqual(result["results"][1]["counts"]["closed_unmerged_pr"], 3)
        self.assertEqual(result["results"][1]["prior"]["replay_status"], "NOT_REPLAYABLE")
        f = ARCHIVE / "status.json"
        self.assertEqual(result["input_sha256"]["status.json"], hashlib.sha256(f.read_bytes()).hexdigest())

    def test_wrong_window_or_targets_rejected(self):
        for end, repos in [("2026-12-14", REPOS), (END, ["fixture/unknown"]), (END, [REPOS[0], REPOS[0]])]:
            with self.assertRaises(replay.ReplayError):
                replay.replay(ARCHIVE, end, repos)

    def test_missing_or_corrupted_repository_preserves_other(self):
        import shutil
        with tempfile.TemporaryDirectory() as d:
            root = Path(d) / "input"
            shutil.copytree(ARCHIVE, root)
            (root / "evidence/lostlight530--assets-knowwhere/evidence.json").unlink()
            out = replay.replay(root, END, REPOS)
            self.assertEqual(out["results"][0]["replay_status"], "BLOCKED")
            self.assertEqual(out["results"][1]["recomputed_status"], "MATCH")
            f = root / "evidence/lostlight530--assets-knowwhere/evidence.json"
            f.write_text('{"repo":1,"repo":2}', encoding="utf-8")
            self.assertEqual(replay.replay(root, END, REPOS)["results"][0]["replay_status"], "BLOCKED")

    def test_tampered_counts_and_rows_are_not_accepted(self):
        import shutil
        with tempfile.TemporaryDirectory() as d:
            root = Path(d) / "input"
            shutil.copytree(ARCHIVE, root)
            f = root / "evidence/lostlight530--assets-knowwhere/evidence.json"
            original = json.loads(f.read_text())
            data = copy.deepcopy(original)
            data["rows"].append(data["rows"][0])
            f.write_text(json.dumps(data))
            self.assertEqual(replay.replay(root, END, REPOS)["results"][0]["replay_status"], "BLOCKED")
            f.write_text(json.dumps(original))
            s = root / "status.json"
            summary = json.loads(s.read_text())
            summary["results"][0]["counts"][0][1] += 1
            s.write_text(json.dumps(summary))
            self.assertEqual(replay.replay(root, END, REPOS)["results"][0]["replay_status"], "BLOCKED")

    def test_exact_one_second_only(self):
        w = replay.window_for(END)
        a = [{"kind": "opened_pr", "number": 1, "event_time": "2026-12-01 00:00:00"}]
        b = [{"kind": "opened_pr", "number": 1, "event_time": "2026-12-01T00:00:01Z"}]
        self.assertEqual(replay.compare(a, b, w)[0], "OPEN_TIME_DIFFERENCE")
        b[0]["event_time"] = "2026-12-01T00:00:02Z"
        self.assertEqual(replay.compare(a, b, w)[0], "WINDOW_MISMATCH")
        b[0]["event_time"] = "2026-11-29T15:59:59Z"
        self.assertEqual(replay.compare(a, b, w)[0], "WINDOW_MISMATCH")

    def test_unknown_duplicate_and_invalid_identity_are_rejected(self):
        w = replay.window_for(END)
        bad = {"kind": "unknown", "number": 1, "event_time": "2026-12-01T00:00:00Z"}
        valid = dict(bad, kind="opened_pr")
        for rows in [[bad], [valid, valid], [dict(valid, number=True)], [dict(valid, kind="unassigned_issue")]]:
            with self.assertRaises(replay.ReplayError):
                replay.compare(rows, rows, w)

    def test_snapshot_does_not_become_week(self):
        w = replay.window_for(END)
        a = [{"kind": "open_pr", "number": 1, "event_time": "2026-12-10T00:00:00Z"}]
        self.assertEqual(replay.compare(a, [], w)[0], "SNAPSHOT_DIFFERENCE")

    def test_partial_does_not_emit_complete_counts(self):
        import shutil
        with tempfile.TemporaryDirectory() as d:
            root = Path(d) / "input"
            shutil.copytree(ARCHIVE, root)
            summary_path = root / "status.json"
            audit_path = root / "evidence/lostlight530--assets-knowwhere/audit.json"
            summary = json.loads(summary_path.read_text())
            audit = json.loads(audit_path.read_text())
            summary["results"][0]["status"] = audit["status"] = "PARTIAL"
            summary_path.write_text(json.dumps(summary))
            audit_path.write_text(json.dumps(audit))
            result = replay.replay(root, END, REPOS)["results"][0]
            self.assertEqual(result["original_status"], "PARTIAL")
            self.assertEqual(result["replay_status"], "NOT_REPLAYABLE")
            self.assertNotIn("counts", result)

    def test_modern_prior_has_independent_window(self):
        week = replay.window_for(END)
        prior_week = replay.window_for(week["from"])
        left = [{"kind": "opened_pr", "number": 1, "event_time": "2026-11-24 00:00:00"}]
        right = [{"kind": "opened_pr", "number": 1, "event_time": "2026-11-24T00:00:01Z"}]
        status, cells = replay.compare(left, right, prior_week)
        prior = {"window": prior_week, "status": status, "rows": left, "referenceRows": right,
                 "cells": cells[:5]}
        record = {"priorStatus": status, "prior": {c["kind"]: c["a"] for c in cells[:5]}}
        result = replay.prior_replay(prior, week, record)
        self.assertEqual(result["recomputed_status"], "OPEN_TIME_DIFFERENCE")
        self.assertEqual(result["cells"][0]["timeMismatch"], [1])
        wrong = copy.deepcopy(prior)
        wrong["window"] = week
        with self.assertRaises(replay.ReplayError):
            replay.prior_replay(wrong, week, record)

    def test_source_files_do_not_change(self):
        before = {p: hashlib.sha256(p.read_bytes()).hexdigest() for p in ARCHIVE.rglob("*.json")}
        replay.replay(ARCHIVE, END, REPOS)
        self.assertEqual(before, {p: hashlib.sha256(p.read_bytes()).hexdigest() for p in ARCHIVE.rglob("*.json")})

    def test_cli_read_only(self):
        result = subprocess.run([sys.executable, str(ROOT / "src/replay.py"), str(ARCHIVE),
                                 "--week-end", END, "--repository", REPOS[0], "--repository", REPOS[1]],
                                capture_output=True, text=True, check=True)
        data = json.loads(result.stdout)
        self.assertEqual(data["source_retrieval"], "NOT_EXECUTED")
        self.assertIn("replayed_at_utc", data)


    def test_current_rules_qualify_mirrored_and_snapshot_creation_times(self):
        week = replay.window_for("2026-12-28")
        old_a = {"kind": "open_pr", "number": 2330, "event_time": "2026-08-16 16:16:45"}
        old_b = dict(old_a, event_time="2026-08-16T16:16:44Z")
        a = [{"kind": k, "number": 42, "event_time": "2026-12-21 07:47:11"} for k in ("opened_pr", "open_pr")]
        b = [dict(r, event_time="2026-12-21T07:47:10Z") for r in a]
        self.assertEqual(replay.compare(a,b,week)[0], "WINDOW_MISMATCH")
        self.assertEqual(replay.compare(a,b,week,policy="current")[0], "OPEN_TIME_DIFFERENCE")
        self.assertEqual(replay.compare([old_a],[old_b],week,policy="current")[0], "SNAPSHOT_TIME_DIFFERENCE")
        self.assertEqual(replay.compare(a+[old_a],b+[old_b],week,policy="current")[0], "OPEN_TIME_DIFFERENCE")
        self.assertEqual(replay.compare(a,b[:1],week,policy="current")[0], "WINDOW_MISMATCH")
        self.assertEqual(replay.compare([old_a],[dict(old_b,event_time="2026-08-16T16:16:43Z")],week,policy="current")[0],"SNAPSHOT_DIFFERENCE")

    def test_recorded_failure_is_not_rewritten_by_current_rules(self):
        week = replay.window_for("2026-12-28")
        a = [{"kind": k, "number": 42, "event_time": "2026-12-21 07:47:11"} for k in ("opened_pr", "open_pr")]
        b = [dict(r, event_time="2026-12-21T07:47:10Z") for r in a]
        original,cells,current,policies = replay.compare_recorded(a,b,week,"WINDOW_MISMATCH")
        self.assertEqual(original,"WINDOW_MISMATCH")
        self.assertEqual(current,"OPEN_TIME_DIFFERENCE")
        self.assertEqual(policies,["legacy"])
        self.assertEqual(cells[0]["timeMismatch"],[42])
        original,cells,current,policies = replay.compare_recorded(a,b,week,"OPEN_TIME_DIFFERENCE")
        self.assertEqual(policies,["current"])
        with self.assertRaises(replay.ReplayError):
            replay.compare_recorded(a,b,week,"MATCH")
        with self.assertRaises(replay.ReplayError):
            replay.compare_recorded(a,b,week,"OPEN_TIME_DIFFERENCE",known_policy="legacy")
        with self.assertRaises(replay.ReplayError):
            replay.compare_recorded(a,b,week,"WINDOW_MISMATCH",known_policy="current")

    def test_bounded_coverage_is_internal_consistency_not_source_retrieval(self):
        window = replay.window_for("2026-12-28")
        cutoff=window["fromUtc"]
        coverage={"mode":"open_and_updated","cutoff":cutoff,"since":"2026-12-20T15:59:59Z","issues":1,"prs":1,"cap":2000,"rawCount":2,"membership":{"issues":[2],"prs":[1]}}
        reference_coverage={"pulls":{"uniqueCount":1},"issuesProjection":{"uniqueCount":2},"projectedPrCount":1,"standaloneIssueCount":1}
        a=[{"kind":"open_pr","number":1,"event_time":"2026-12-21 07:47:11"},{"kind":"open_issue","number":2,"event_time":"2026-12-21 07:47:11"}]
        self.assertEqual(replay.validate_coverage(coverage,reference_coverage,a,a,window),"INTERNAL_BOUNDED_IDENTITIES_CHECKED")
        broken=copy.deepcopy(coverage);broken["membership"]["prs"]=[3]
        with self.assertRaises(replay.ReplayError):
            replay.validate_coverage(broken,reference_coverage,a,a,window)
        with self.assertRaises(replay.ReplayError):
            replay.validate_coverage(coverage,dict(reference_coverage,projectedPrCount=2),a,a,window)


if __name__ == "__main__":
    unittest.main()
