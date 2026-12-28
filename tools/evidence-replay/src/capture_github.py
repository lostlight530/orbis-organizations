"""Optional manual public GitHub capture for the L2 offline replay adapter."""
import argparse
from datetime import datetime,timezone
import json
from pathlib import Path
import sys
import urllib.error
import urllib.request

import raw_replay as contract
import replay

require=replay.require

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):
        return None


def now():
    return datetime.now(timezone.utc).isoformat()


def read_response(url):
    req=urllib.request.Request(url,headers={"Accept":"application/vnd.github+json",
            "X-GitHub-Api-Version":"2022-11-28","User-Agent":"orbis-read-only-l2"})
    opener=urllib.request.build_opener(NoRedirect())
    try:
        response=opener.open(req,timeout=20)
    except urllib.error.HTTPError as exc:
        response=exc
    except OSError as exc:
        raise replay.ReplayError("Public API request unavailable") from exc
    with response:
        body=response.read(contract.MAX_BODY+1)
        headers={k:response.headers.get(k) for k in ("Date","ETag","Content-Type","Link","X-RateLimit-Remaining")
                 if response.headers.get(k) is not None}
        return response.status,body,headers


def capture(repository,week_end,output,declared_at_utc=None):
    protocol=contract.make_protocol(repository,week_end,declared_at_utc or now())
    root=Path(output)
    require(not root.exists(),"Capture output must be a new directory")
    root.mkdir(parents=True,mode=0o700)
    (root/"protocol.json").write_text(json.dumps(protocol,indent=2)+"\n",encoding="utf-8")
    manifest=[];total=0;repo_id=None
    def save():
        (root/"capture-manifest.json").write_text(json.dumps(manifest,indent=2)+"\n",encoding="utf-8")
    save()
    for role,initial in protocol["routes"]:
        url=initial;page=1;probe=False;count=0
        while url:
            require(page<=contract.MAX_PAGES,"Capture page bound exceeded")
            contract.validate_url(url,repository,role,page,repo_id)
            began=now()
            try:
                status,body,headers=read_response(url)
            except replay.ReplayError as exc:
                manifest.append({"role":role,"page":page,"url":url,"status":None,
                    "started_at_utc":began,"ended_at_utc":now(),"error":str(exc)})
                save();raise
            total+=len(body)
            require(len(body)<=contract.MAX_BODY and total<=contract.MAX_TOTAL,"Capture response byte bound exceeded")
            name=f"{role}-{page:02d}.json"
            (root/name).write_bytes(body)
            m={"role":role,"page":page,"url":url,"status":status,"started_at_utc":began,"ended_at_utc":now(),
               "body_file":name,"bytes":len(body),"sha256":contract.digest(body),"response_headers":headers}
            manifest.append(m);save()
            require(status==200,"Public API HTTP "+str(status))
            obj=contract.parse(body)
            link=contract.next_link(headers.get("Link",""))
            if role=="metadata":
                require(isinstance(obj,dict) and isinstance(obj.get("full_name"),str)
                        and obj["full_name"].lower()==repository.lower()
                        and type(obj.get("id")) is int and obj["id"]>0 and link is None,"Repository identity mismatch")
                repo_id=obj["id"];m["records"]=1;save();url=None;continue
            require(isinstance(obj,list) and len(obj)<=100,"Invalid list cardinality")
            count+=len(obj);m["records"]=len(obj);save()
            require(count<=contract.MAX_RECORDS,"Activity capture bound exceeded")
            if probe:require(not obj and link is None,"Unverified full terminal page")
            if link:
                require(not probe and bool(obj),"Invalid continuation")
                contract.validate_url(link,repository,role,page+1,repo_id);url=link
            elif len(obj)==100:
                require(not probe,"Unverified full terminal page")
                url=contract.explicit_next(url,page);probe=True
            else:url=None
            page+=1
    contract.read_package(root,repository,week_end)
    return {"mode":"L2_REAL_PUBLIC_API_CAPTURE","status":"CAPTURE_COMPLETE","repository":repository,
            "window":protocol["window"],"response_count":len(manifest),"response_bytes":total,
            "qualification":"Captured observed public response bytes locally, not historical original execution; replay separately."}


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repository",required=True)
    parser.add_argument("--week-end",required=True)
    parser.add_argument("--output",type=Path,required=True)
    args=parser.parse_args()
    try:
        result=capture(args.repository,args.week_end,args.output)
    except (replay.ReplayError,OSError,ValueError,KeyError,TypeError) as exc:
        print(json.dumps({"mode":"L2_REAL_PUBLIC_API_CAPTURE","status":"PARTIAL","reason":str(exc)},ensure_ascii=False,indent=2))
        return 2
    print(json.dumps(result,ensure_ascii=False,indent=2))
    return 0


if __name__=="__main__":
    sys.exit(main())
