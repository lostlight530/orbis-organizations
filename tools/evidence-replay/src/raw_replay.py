"""L2 raw-response replay adapter: offline only, Python standard library."""
import argparse
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

import replay

MAX_BODY = 16 * 1024 * 1024
MAX_TOTAL = 64 * 1024 * 1024
MAX_PAGES = 20
MAX_RECORDS = 2000
ROLES = ("metadata", "projection_issues", "reference_pulls", "reference_issues")

require = replay.require


def digest(raw):
    return hashlib.sha256(raw).hexdigest()


def utc(value):
    require(isinstance(value, str), "Invalid UTC observation clock")
    try:
        t = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError as exc:
        raise replay.ReplayError("Invalid UTC observation clock") from exc
    require(t.tzinfo is not None and t.utcoffset().total_seconds() == 0, "Observation clock is not UTC")
    return t


def make_protocol(repository, week_end, declared_at_utc):
    require(isinstance(repository, str) and replay.REPO.fullmatch(repository), "Invalid public repository")
    window = replay.window_for(week_end)
    require(utc(declared_at_utc) >= replay.stamp(window["toUtc"]), "Capture requires a closed weekly window")
    base = "https://api.github.com/repos/" + repository
    return {"mode": "L2_REAL_PUBLIC_API_CAPTURE", "repository": repository, "window": window,
            "declared_at_utc": declared_at_utc, "routes": [
                ["metadata", base], ["projection_issues", base + "/issues?state=all&per_page=100"],
                ["reference_pulls", base + "/pulls?state=all&per_page=100"],
                ["reference_issues", base + "/issues?state=all&per_page=100"]],
            "acceptance": "Exact captured response bytes and complete pagination; offline normalization and comparison; no historical backfill"}


def validate_url(url, repository, role, page, repo_id):
    require(isinstance(url, str), "Invalid API route")
    try:
        u = urlsplit(url)
        port = u.port
    except ValueError as exc:
        raise replay.ReplayError("Invalid API route") from exc
    require(u.scheme == "https" and u.hostname == "api.github.com" and port is None
            and not u.username and not u.password and not u.fragment, "Unapproved API origin")
    endpoint = "pulls" if role == "reference_pulls" else "issues"
    path = "/repos/" + repository
    if role == "metadata":
        require(u.path.lower() == path.lower() and not u.query and page == 1, "Invalid metadata route")
        return
    paths = {path.lower() + "/" + endpoint}
    if type(repo_id) is int and repo_id > 0:
        paths.add(f"/repositories/{repo_id}/{endpoint}")
    require(u.path.lower() in paths, "Unapproved endpoint")
    pairs = parse_qsl(u.query, keep_blank_values=True)
    params = dict(pairs)
    require(len(params) == len(pairs) and params.get("state") == "all"
            and params.get("per_page") == "100" and set(params) <= {"state", "per_page", "page"}
            and params.get("page", "1") == str(page), "Invalid pagination query")


def next_link(header):
    require(isinstance(header, str), "Invalid Link header")
    urls = re.findall(r'<([^>]+)>\s*;\s*rel="next"', header)
    require(len(urls) <= 1 and ('rel="next"' not in header or len(urls) == 1), "Ambiguous next page")
    return urls[0] if urls else None


def explicit_next(url, page):
    u = urlsplit(url)
    q = dict(parse_qsl(u.query))
    q["page"] = str(page + 1)
    return urlunsplit(u._replace(query=urlencode(q)))


def read_file(root, name, limit):
    require(isinstance(name,str) and re.fullmatch(r"[a-zA-Z0-9_.-]+",name), "Invalid package filename")
    p = root / name
    require(p.resolve().is_relative_to(root), "Input path leaves the package")
    try:
        with p.open("rb") as stream:
            raw = stream.read(limit + 1)
    except OSError as exc:
        raise replay.ReplayError("Cannot read " + name) from exc
    require(len(raw) <= limit, "Input exceeds replay bound")
    return raw


def parse(raw):
    try:
        return json.loads(raw, object_pairs_hook=replay.no_duplicates, parse_constant=replay.nonfinite)
    except (UnicodeError,json.JSONDecodeError) as exc:
        raise replay.ReplayError("Invalid retained JSON") from exc


def read_package(root, repository, week_end):
    root=Path(root).resolve()
    protocol=parse(read_file(root,"protocol.json",1024*1024))
    manifest=parse(read_file(root,"capture-manifest.json",1024*1024))
    require(isinstance(protocol,dict) and isinstance(manifest,list), "Invalid capture metadata")
    expected=make_protocol(repository,week_end,protocol.get("declared_at_utc"))
    require(all(protocol.get(k)==expected[k] for k in ("mode","repository","window","routes")), "Capture protocol mismatch")
    require(all(isinstance(m,dict) for m in manifest), "Invalid capture manifest")
    groups,position,total,repo_id={},0,0,None
    for role,initial in expected["routes"]:
        url=initial; page=1; terminal_probe=False; accumulated=[]
        while url:
            require(position<len(manifest) and page<=MAX_PAGES, "Missing or excessive captured page")
            m=manifest[position];position+=1
            require(m.get("role")==role and m.get("page")==page and m.get("url")==url
                    and m.get("status")==200, "Incomplete or wrong captured page")
            validate_url(url,repository,role,page,repo_id)
            require(utc(protocol["declared_at_utc"])<=utc(m.get("started_at_utc"))<=utc(m.get("ended_at_utc")), "Capture clock ordering")
            name=f"{role}-{page:02d}.json"
            require(m.get("body_file")==name,"Raw response filename mismatch")
            raw=read_file(root,name,MAX_BODY);total+=len(raw)
            require(total<=MAX_TOTAL and m.get("bytes")==len(raw) and m.get("sha256")==digest(raw), "Raw response identity mismatch")
            body=parse(raw);headers=m.get("response_headers")
            require(isinstance(headers,dict), "Missing capture headers")
            link=next_link(headers.get("Link",""))
            if role=="metadata":
                require(isinstance(body,dict) and m.get("records")==1 and link is None
                        and isinstance(body.get("full_name"),str) and body["full_name"].lower()==repository.lower()
                        and type(body.get("id")) is int and body["id"]>0, "Repository identity mismatch")
                groups[role]=body;repo_id=body["id"];url=None
                continue
            require(isinstance(body,list) and len(body)<=100 and m.get("records")==len(body), "Invalid page cardinality")
            if terminal_probe:
                require(not body and link is None, "Unverified full terminal page")
            accumulated.extend(body)
            require(len(accumulated)<=MAX_RECORDS, "Activity capture bound exceeded")
            if link:
                require(not terminal_probe and bool(body), "Invalid continuation")
                validate_url(link,repository,role,page+1,repo_id)
                url=link
            elif len(body)==100:
                require(not terminal_probe,"Unverified full terminal page")
                url=explicit_next(url,page);terminal_probe=True
            else:url=None
            page+=1
        if role!="metadata":groups[role]=accumulated
    require(position==len(manifest), "Unrecognized captured pages")
    require(utc(groups["metadata"]["created_at"])<replay.stamp(protocol["window"]["toUtc"]), "Repository did not exist at window end")
    return protocol,manifest,groups


def normalize(items, source, repository):
    out=[]
    for obj in items:
        require(isinstance(obj,dict),"Invalid activity object")
        n=obj.get("number");state=obj.get("state")
        require(type(n) is int and 0<n<=2**53-1 and state in ("open","closed"),"Invalid object identity")
        pr=source=="pulls" or isinstance(obj.get("pull_request"),dict)
        expected="https://github.com/"+repository+("/pull/" if pr else "/issues/")+str(n)
        url=obj.get("html_url")
        require(isinstance(url,str) and url.lower()==expected.lower(),"Object repository/type mismatch")
        created,updated=replay.stamp(obj.get("created_at")),replay.stamp(obj.get("updated_at"))
        require(created<=updated,"Object clock ordering")
        def optional(t):return replay.stamp(t) if t is not None else None
        closed=optional(obj.get("closed_at"))
        merged=optional(obj.get("merged_at") if source=="pulls" else obj.get("pull_request",{}).get("merged_at")) if pr else None
        require((closed is None or closed<=updated) and (merged is None or merged<=updated),"Lifecycle clock ordering")
        assignees=obj.get("assignees")
        require(isinstance(assignees,list),"Missing assignee field")
        out.append({"number":n,"category":"pr" if pr else "issue","state":state,"created":created,
                    "updated":updated,"closed":closed,"merged":merged,"assignee_count":len(assignees)})
    require(len({r["number"] for r in out})==len(out),"Duplicate source identity")
    return out


def derive(items,window):
    start,end=replay.stamp(window["fromUtc"]),replay.stamp(window["toUtc"])
    rows=[]
    def add(kind,r,t):
        rows.append({"kind":kind,"number":r["number"],"event_time":replay.iso(t)})
    for r in items:
        kind=r["category"]
        if start<=r["created"]<end:add("opened_"+kind,r,r["created"])
        if kind=="pr":
            if r["merged"] and start<=r["merged"]<end:add("merged_pr",r,r["merged"])
            if not r["merged"] and r["closed"] and start<=r["closed"]<end:add("closed_unmerged_pr",r,r["closed"])
        elif r["closed"] and start<=r["closed"]<end:add("closed_issue",r,r["closed"])
        if r["state"]=="open":
            add("open_"+kind,r,r["created"])
            if kind=="issue" and not r["assignee_count"]:add("unassigned_issue",r,r["created"])
    return sorted(rows,key=lambda r:(r["kind"],r["event_time"],r["number"]))


def replay_package(root,repository,week_end):
    protocol,manifest,raw=read_package(root,repository,week_end)
    left=normalize(raw["projection_issues"],"issues",repository)
    prs=normalize(raw["reference_pulls"],"pulls",repository)
    issues=normalize(raw["reference_issues"],"issues",repository)
    right=prs+[x for x in issues if x["category"]=="issue"]
    require({x["number"] for x in prs}=={x["number"] for x in issues if x["category"]=="pr"},"Reference projected PR membership differs")
    require({(x["category"],x["number"]) for x in left}=={(x["category"],x["number"]) for x in right},"Two source memberships differ")
    a,b=derive(left,protocol["window"]),derive(right,protocol["window"])
    status,cells=replay.compare(a,b,protocol["window"],policy="current")
    return {"mode":"L2_RAW_RESPONSE_REPLAY","source_retrieval":"NOT_EXECUTED","repository":repository,
            "window":protocol["window"],"capture_start_utc":manifest[0]["started_at_utc"],
            "capture_end_utc":manifest[-1]["ended_at_utc"],
            "input_sha256":{m["body_file"]:m["sha256"] for m in manifest},
            "source_counts":{"projection_records":len(left),"reference_prs":len(prs),
                             "reference_standalone_issues":len(right)-len(prs),"reference_records":len(right)},
            "status":status,"counts":{c["kind"]:[c["a"],c["b"]] for c in cells},
            "week_counts_usable":status in replay.SUCCESS or status=="SNAPSHOT_DIFFERENCE",
            "snapshot_counts_usable":status in replay.SUCCESS,"cells":cells,"rows":a,"referenceRows":b,
            "qualification":"Recomputed from retained public response bytes; open queues describe capture time, not historical week-end. Not a native execution or scientific acceptance."}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("package",type=Path)
    parser.add_argument("--repository",required=True)
    parser.add_argument("--week-end",required=True)
    args=parser.parse_args()
    try:
        result=replay_package(args.package,args.repository,args.week_end)
    except (replay.ReplayError,KeyError,TypeError,ValueError) as exc:
        print(json.dumps({"mode":"L2_RAW_RESPONSE_REPLAY","source_retrieval":"NOT_EXECUTED","status":"BLOCKED","reason":str(exc)},ensure_ascii=False,indent=2))
        return 2
    print(json.dumps(result,ensure_ascii=False,indent=2))
    return 0 if result["status"] in replay.SUCCESS else 1


if __name__=="__main__":
    sys.exit(main())
