"""Controlled raw-response replay contracts; all fixtures are synthetic."""
import hashlib
import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"src"))
import raw_replay
import capture_github
import replay

REPO="fixture/sample"
END="2026-12-28"
WINDOW=replay.window_for(END)

def item(n,pr=False,state="open",created="2026-12-21T07:47:10Z"):
    r={"number":n,"state":state,"created_at":created,"updated_at":"2026-12-26T06:00:00Z",
       "closed_at":None,"assignees":[],"html_url":f"https://github.com/{REPO}/"+("pull/" if pr else "issues/")+str(n)}
    if pr:r["pull_request"]={"merged_at":None}
    return r

def fixture(root):
    root=Path(root)
    protocol=raw_replay.make_protocol(REPO,END,"2026-12-28T09:00:00Z")
    (root/"protocol.json").write_text(json.dumps(protocol))
    p=item(1,True);i=item(2)
    direct=dict(p);direct.pop("pull_request");direct["merged_at"]=None
    payload={"metadata":{"id":42,"full_name":REPO,"created_at":"2024-01-01T00:00:00Z"},
             "projection_issues":[p,i],"reference_pulls":[direct],"reference_issues":[p,i]}
    manifest=[]
    for role,url in protocol["routes"]:
        name=role+"-01.json";b=json.dumps(payload[role]).encode()
        (root/name).write_bytes(b)
        manifest.append({"role":role,"url":url,"page":1,"status":200,"started_at_utc":"2026-12-28T09:00:00Z","ended_at_utc":"2026-12-28T09:00:01Z","body_file":name,"bytes":len(b),"sha256":hashlib.sha256(b).hexdigest(),"response_headers":{},"records":len(payload[role]) if isinstance(payload[role],list) else 1})
    (root/"capture-manifest.json").write_text(json.dumps(manifest))
    return manifest

class RawReplayTests(unittest.TestCase):
    def test_offline_capture_replays_two_routes_identically(self):
        with tempfile.TemporaryDirectory() as path:
            fixture(path)
            with patch("socket.socket",side_effect=AssertionError("network forbidden")):
                a=raw_replay.replay_package(path,REPO,END)
                b=raw_replay.replay_package(path,REPO,END)
            self.assertEqual(a,b)
            self.assertEqual(a["status"],"MATCH")
            self.assertEqual(a["source_retrieval"],"NOT_EXECUTED")
            self.assertEqual(a["counts"]["opened_pr"],[1,1])
            self.assertEqual(a["counts"]["opened_issue"],[1,1])
    def test_byte_tamper_and_wrong_identity_block(self):
        with tempfile.TemporaryDirectory() as path:
            fixture(path)
            with self.assertRaises(replay.ReplayError):
                raw_replay.replay_package(path,"fixture/other",END)
            p=Path(path)/"projection_issues-01.json"
            p.write_bytes(p.read_bytes()+b" ")
            with self.assertRaises(replay.ReplayError):
                raw_replay.replay_package(path,REPO,END)
    def test_incomplete_pagination_blocks_even_with_good_body(self):
        with tempfile.TemporaryDirectory() as path:
            m=fixture(path)
            m[1]["response_headers"]["Link"]='<https://api.github.com/repos/fixture/sample/issues?state=all&per_page=100&page=2>; rel="next"'
            (Path(path)/"capture-manifest.json").write_text(json.dumps(m))
            with self.assertRaises(replay.ReplayError):
                raw_replay.replay_package(path,REPO,END)
    def test_unexpected_url_and_missing_route_block(self):
        with tempfile.TemporaryDirectory() as path:
            m=fixture(path);m[1]["url"]="https://example.com/private"
            (Path(path)/"capture-manifest.json").write_text(json.dumps(m))
            with self.assertRaises(replay.ReplayError):
                raw_replay.replay_package(path,REPO,END)
            m=fixture(path);m.pop();(Path(path)/"capture-manifest.json").write_text(json.dumps(m))
            with self.assertRaises(replay.ReplayError):
                raw_replay.replay_package(path,REPO,END)
    def test_capture_future_window_is_rejected_before_network(self):
        with tempfile.TemporaryDirectory() as path:
            with patch("capture_github.read_response",side_effect=AssertionError("network forbidden")):
                with self.assertRaises(replay.ReplayError):
                    capture_github.capture(REPO,"2027-01-04",Path(path)/"new","2026-12-28T09:00:00Z")
    def test_capture_writes_exact_bytes_and_replays(self):
        with tempfile.TemporaryDirectory() as f:
            fixtures=Path(f)/"fixture";fixtures.mkdir();m=fixture(fixtures)
            lookup={x["url"]:[] for x in m}
            for x in m:lookup[x["url"]].append((x["status"],(fixtures/x["body_file"]).read_bytes(),{}))
            def read(url):return lookup[url].pop(0)
            target=Path(f)/"actual"
            with patch("capture_github.read_response",side_effect=read):
                capture_github.capture(REPO,END,target,"2026-12-28T09:00:00Z")
            self.assertEqual(raw_replay.replay_package(target,REPO,END)["status"],"MATCH")
            with self.assertRaises(replay.ReplayError):capture_github.capture(REPO,END,target,"2026-12-28T09:00:00Z")

    def test_failed_response_is_not_replayed_as_empty(self):
        with tempfile.TemporaryDirectory() as path:
            m=fixture(path);m[1]["status"]=403
            (Path(path)/"capture-manifest.json").write_text(json.dumps(m))
            with self.assertRaises(replay.ReplayError):
                raw_replay.replay_package(path,REPO,END)

    def test_rehashed_wrong_object_still_rejected(self):
        with tempfile.TemporaryDirectory() as path:
            m=fixture(path);p=Path(path)/m[1]["body_file"]
            values=json.loads(p.read_text());values[0]["html_url"]="https://github.com/fixture/other/pull/1"
            b=json.dumps(values).encode();p.write_bytes(b);m[1]["sha256"]=hashlib.sha256(b).hexdigest();m[1]["bytes"]=len(b)
            (Path(path)/"capture-manifest.json").write_text(json.dumps(m))
            with self.assertRaises(replay.ReplayError):
                raw_replay.replay_package(path,REPO,END)

if __name__=="__main__":
    unittest.main()
