import {AVA} from '@antv/ava';
import {mkdir,readFile,writeFile,appendFile,mkdtemp} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {windowFor,event,reference,compare,comparePrior,render,rootReport} from './report.mjs';
const cap=1000;
const pfx='https://api.github.com';
const targets=[...new Set((process.env.REPOSITORIES?.trim()||'lostlight530/assets-knowwhere,inclusionAI/ling-cookbook').split(',').map(x=>x.trim()))];
if(targets.length>2||targets.some(s=>!/^[A-Za-z0-9][A-Za-z0-9-]*\/[A-Za-z0-9_][A-Za-z0-9_.-]*$/.test(s)))throw Error('请输入至多两个公开仓库 owner/repo');
const w=windowFor(process.env.WEEK_END||'');
const prev=windowFor(w.from);
const editorial=JSON.parse(await readFile(new URL('./editorial.json',import.meta.url),'utf8'));
const output=process.env.OUTPUT_ROOT||'out';
if(/[\r\n]/.test(output))throw Error('输出目录不得包含换行');
await mkdir(output,{recursive:true});
const run=await mkdtemp(join(output,'weekly-'));
const provenance={node:process.version,ava:JSON.parse(await readFile(new URL('../node_modules/@antv/ava/package.json',import.meta.url),'utf8')).version,generatorSha:process.env.GITHUB_SHA??null,runId:process.env.GITHUB_RUN_ID??null,runAttempt:process.env.GITHUB_RUN_ATTEMPT??null};
const headers={accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
const stamp=()=>new Date().toISOString();
const sqlTemplate=await readFile(new URL('./weekly.sql',import.meta.url),'utf8');
function sqlFor(w){const utc=s=>s.slice(0,19).replace('T',' ');return sqlTemplate.replaceAll(/\{\{([a-z_]+)\}\}/g,(_m,c)=>c+" >= TIMESTAMP '"+utc(w.fromUtc)+"' AND "+c+" < TIMESTAMP '"+utc(w.toUtc)+"'");}
async function api(url,trace){
 const meta={url,startedAt:stamp()};trace.push(meta);
 try{
  const r=await fetch(url,{headers,redirect:'error',signal:AbortSignal.timeout(18000)});
  meta.http=r.status;meta.etag=r.headers.get('etag');
  if(!r.ok)throw Error('GitHub HTTP '+r.status);
  const json=await r.json();
  meta.records=Array.isArray(json)?json.length:1;
  return [json,r.headers.get('link')||''];
 } finally {meta.endedAt=stamp();}
}
async function list(repo,endpoint,trace){
 const rows=[];let url=pfx+'/repos/'+repo+'/'+endpoint+'?state=all&per_page=100', pages=0;
 const seen=new Set();
 while(url){
  const u=new URL(url);
  if(u.origin!==pfx||u.username||u.password||u.hash||!(u.pathname.toLowerCase()===('/repos/'+repo+'/'+endpoint).toLowerCase()||new RegExp('^/repositories/[0-9]+/'+endpoint+'$').test(u.pathname))||seen.has(url)||++pages>12)throw Error('分页未完整核实');
  seen.add(url);
  const [a,link]=await api(url,trace);
  if(!Array.isArray(a))throw Error('列表响应不完整');
  rows.push(...a);
  url=link.match(/<([^>]+)>\s*;\s*rel="next"/)?.[1];
 }
 if(new Set(rows.map(x=>x.number)).size!==rows.length)throw Error('跨页编号重复');
 return rows;
}
function guardResult(q){if(!Array.isArray(q.data)||q.truncated||q.rowCount!==q.data.length)throw Error('SQL 结果不完整');return q.data;}
const results=[],entries=[];
for(const repo of targets){
 let rows=[],readEnd=null,prior=null,priorEvidence=null,referenceRows=null,sourceCoverage=null,createdAt=null,availableFrom=null,audit={status:'PARTIAL',cells:[]};
 const trace=[],start=stamp(),dir=join(run,'evidence',repo.replace('/','--'));
 await mkdir(dir,{recursive:true});
 let ava;
 try{
  const [meta]=await api(pfx+'/repos/'+repo,trace);
  if(!meta.created_at||meta.full_name.toLowerCase()!==repo.toLowerCase())throw Error('仓库身份未核实');
  createdAt=meta.created_at;
  if(Date.parse(createdAt)>=Date.parse(w.toUtc))audit.status='NOT_YET_CREATED';
  else{
   if(Date.parse(createdAt)>Date.parse(w.fromUtc)) availableFrom=createdAt;
   ava=new AVA({});
   const avaStart=stamp();
   await ava.source({type:'github',options:{repository:repo,maxRecords:cap,timeoutMs:30000}});
   const q=guardResult(await ava.query('SELECT (SELECT count(*) FROM issues) AS issues,(SELECT count(*) FROM pull_requests) AS prs'))[0];
   const count=Number(q?.issues)+Number(q?.prs);
   if(!Number.isSafeInteger(count)||count>=cap)throw Error('AVA 源覆盖不确定');
   sourceCoverage={avaStart,issues:Number(q.issues),prs:Number(q.prs),cap};
   rows=guardResult(await ava.query(sqlFor(w),{maxRows:5000,maxResultBytes:8388608}));
   const mayCompare=Date.parse(meta.created_at)<=Date.parse(prev.fromUtc);
   const previousRows=mayCompare?guardResult(await ava.query(sqlFor(prev),{maxRows:5000,maxResultBytes:8388608})):[];
   readEnd=stamp();
   const prs=await list(repo,'pulls',trace);
   const issues=(await list(repo,'issues',trace)).filter(x=>!x.pull_request);
   referenceRows=reference(prs,issues,w);
   audit=compare(rows,referenceRows,w);
   if(prs.length!==sourceCoverage.prs||issues.length!==sourceCoverage.issues)audit={...audit,status:'PARTIAL',reason:'AVA 和直接 REST 的源记录总数不同；可能有读取间隔变化，不推断原因'};
   if(mayCompare){
     const c=comparePrior(previousRows,prs,issues,prev);
     priorEvidence={window:prev,status:c.status,cells:c.cells.filter(x=>Object.hasOwn(event,x.kind)),sql:sqlFor(prev),rows:c.rows,referenceRows:c.referenceRows};
     if(['MATCH','SNAPSHOT_DIFFERENCE','OPEN_TIME_DIFFERENCE'].includes(audit.status)&&c.status!=='WINDOW_MISMATCH'){
       prior=Object.fromEntries(priorEvidence.cells.map(x=>[x.kind,x.a]));
     }
   }
  }
 }catch(err){audit={status:'PARTIAL',cells:[],reason:err.message};}
 finally{if(ava)await ava.dispose();}
 Object.assign(audit,{repo,window:w,collectionStart:start,avaReadEnd:readEnd,createdAt,availableFrom,checkedAt:stamp(),trace});
 const evidence={repo,window:w,generator:provenance,createdAt,availableFrom,sourceCoverage,readEnd,sql:sqlFor(w),rows,referenceRows,priorEvidence,qualifications:'公开 PR/Issue 对象字段，不包含完整历史状态转换和组织内部活动'};
 await writeFile(join(dir,'evidence.json'),JSON.stringify(evidence,(_k,v)=>typeof v==='bigint'?Number(v):v,2)+'\n');
 await writeFile(join(dir,'audit.json'),JSON.stringify(audit,null,2)+'\n');
 const brief=render({repo,window:w,rows,audit,editorial,readEnd,previous:prior,previousAudit:priorEvidence,availableFrom});
 entries.push({repo,brief});
 results.push({repo,status:audit.status,reason:audit.reason,createdAt,availableFrom,counts:audit.cells.map(x=>[x.kind,x.a]),prior,priorStatus:priorEvidence?.status??null});
}
await writeFile(join(run,'status.json'),JSON.stringify({window:w,generator:provenance,results},null,2)+'\n');
await writeFile(join(run,'WEEKLY.md'),rootReport(w,entries));
if(process.env.GITHUB_OUTPUT) await appendFile(process.env.GITHUB_OUTPUT,'artifact_path='+resolve(run)+'\n');
console.log(JSON.stringify({run,results},null,2));
if(results.some(x=>!['MATCH','NOT_YET_CREATED','OPEN_TIME_DIFFERENCE'].includes(x.status)))process.exitCode=1;

