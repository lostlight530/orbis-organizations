const D=86400000,O=28800000;
export function windowFor(end='',now=Date.now()){
 const day=Math.floor((now+O)/D)*D,current=day-((new Date(day).getUTCDay()+6)%7)*D;
 const t=end?Date.parse(end+'T00:00:00Z'):current;
 if(!Number.isFinite(t)||t>current||new Date(t).getUTCDay()!==1||(end&&new Date(t).toISOString().slice(0,10)!==end))throw Error('需要一个已结束的北京时间周一截点');
 return {from:new Date(t-7*D).toISOString().slice(0,10),to:new Date(t).toISOString().slice(0,10),fromUtc:new Date(t-7*D-O).toISOString(),toUtc:new Date(t-O).toISOString(),timezone:'Asia/Shanghai'};
}
export const event={opened_pr:'created_at',merged_pr:'merged_at',closed_unmerged_pr:'closed_at',opened_issue:'created_at',closed_issue:'closed_at'};
export const snapshots=['open_pr','open_issue','unassigned_issue'];
const normalize=x=>new Date(x.endsWith('Z')?x:x.replace(' ','T')+'Z').toISOString();
const include=(x,w)=>typeof x==='string'&&x>=w.fromUtc&&x<w.toUtc;
export function reference(prs,issues,w){
 const rows=[];
 for(const [kind,f] of Object.entries(event)){
  for(const x of kind.endsWith('_pr')?prs:issues) {
   if(x[f]&&include(normalize(x[f]),w)&&!(kind==='closed_unmerged_pr'&&x.merged_at))rows.push({kind,number:x.number,event_time:x[f]});
  }
 }
 for(const [kind,entries] of [['open_pr',prs],['open_issue',issues],['unassigned_issue',issues]]){
  for(const x of entries){
   if(x.state!=='open')continue;
   if(kind==='unassigned_issue'&&!Array.isArray(x.assignees))throw Error('开放 Issue 缺少负责人字段');
   if(kind==='unassigned_issue'&&x.assignees.length)continue;
   rows.push({kind,number:x.number,event_time:x.created_at});
  }
 }
 return rows;
}
export function compare(a,b,w){
 const kinds=[...Object.keys(event),...snapshots];
 for(const rows of [a,b]){
  if(!Array.isArray(rows)||rows.some(r=>!r||!kinds.includes(r.kind)))throw Error('存在未分类事件行，无法完成对账');
  const openIssues=new Map(rows.filter(r=>r.kind==='open_issue').map(r=>[r.number,r.event_time]));
  const prIds=new Set(rows.filter(r=>r.kind.endsWith('_pr')).map(r=>r.number));
  const mergedPrIds=new Set(rows.filter(r=>r.kind==='merged_pr').map(r=>r.number));
  if(rows.some(r=>r.kind==='closed_unmerged_pr'&&mergedPrIds.has(r.number)))throw Error('同一 PR 同时被归类为合并和未合并关闭，无法完成对账');
  if(rows.some(r=>r.kind.endsWith('_issue')&&prIds.has(r.number)))throw Error('PR 与独立 Issue 编号冲突，无法完成对账');
  if(rows.some(r=>r.kind==='unassigned_issue'&&(!openIssues.has(r.number)||normalize(openIssues.get(r.number))!==normalize(r.event_time))))throw Error('未指派 Issue 不属于一致的开放 Issue，无法完成对账');
 }
 const cells=[];
 for(const kind of kinds){
  const toMap=rows=>{const q=rows.filter(r=>r.kind===kind);if(q.some(r=>!Number.isSafeInteger(r.number)||r.number<1))throw Error('事件编号无效，无法完成对账');const m=new Map(q.map(r=>[r.number,normalize(r.event_time)]));if(m.size!==q.length)throw Error('同类事件编号重复');return m;};
  const l=toMap(a),r=toMap(b);
  cells.push({kind,a:l.size,b:r.size,avaOnly:[...l.keys()].filter(k=>!r.has(k)),restOnly:[...r.keys()].filter(k=>!l.has(k)),timeMismatch:[...l.keys()].filter(k=>r.has(k)&&l.get(k)!==r.get(k)),matched:[...l.keys()].filter(k=>r.get(k)===l.get(k)).sort((a,b)=>a-b)});
 }
 const diff=x=>x.avaOnly.length||x.restOnly.length||x.timeMismatch.length;
 const differences=cells.filter(diff);
 const outsideWindow=w&&[a,b].flatMap((rows,i)=>rows.filter(r=>Object.hasOwn(event,r.kind)&&!include(normalize(r.event_time),w)).map(r=>({source:i===0?'ava':'rest',kind:r.kind,number:r.number,event_time:r.event_time})));
 if(outsideWindow?.length)return {status:'WINDOW_MISMATCH',cells,reason:'存在统计窗口之外的生命周期事件',outsideWindow};
 // The AVA GitHub loader projects PRs from /issues, while the check uses /pulls.
 // Keep timestamp conflicts in the audit; only the same-window count can agree.
 const opening=differences.find(c=>c.kind==='opened_pr');
 const openSnapshot=differences.find(c=>c.kind==='open_pr');
 const time=(rows,kind,n)=>{const r=rows.find(x=>x.kind===kind&&x.number===n);return r?normalize(r.event_time):null;};
 const oneSecond=(l,r)=>l!==null&&r!==null&&Math.abs(Date.parse(l)-Date.parse(r))===1000;
 const openingValid=n=>{
   const l=time(a,'opened_pr',n),r=time(b,'opened_pr',n),lo=time(a,'open_pr',n),ro=time(b,'open_pr',n);
   return oneSecond(l,r)&&include(l,w)&&include(r,w)&&((lo===null&&ro===null)||(lo===l&&ro===r));
 };
 const snapshotValid=n=>{
   const l=time(a,'open_pr',n),r=time(b,'open_pr',n);
   if(!oneSecond(l,r))return false;
   // Opening time inside this window must also be represented in the week rows.
   if(include(l,w)||include(r,w))return Boolean(opening?.timeMismatch.includes(n)&&openingValid(n));
   return true;
 };
 const qualified=w&&differences.length>0&&differences.every(c=>['opened_pr','open_pr'].includes(c.kind)&&!c.avaOnly.length&&!c.restOnly.length)&&
   (!opening||opening.timeMismatch.every(openingValid))&&(!openSnapshot||openSnapshot.timeMismatch.every(snapshotValid));
 return {status:qualified?(opening?'OPEN_TIME_DIFFERENCE':'SNAPSHOT_TIME_DIFFERENCE'):differences.some(x=>Object.hasOwn(event,x.kind))?'WINDOW_MISMATCH':differences.length?'SNAPSHOT_DIFFERENCE':'MATCH',cells};
}
export function comparePrior(rows,prs,issues,w){
 if(!w)throw Error('缺少上期统计窗口');
 const referenceRows=reference(prs,issues,w);
 return {...compare(rows,referenceRows,w),rows,referenceRows};
}
const sentence=x=>x.replace(/。/g,'，').replace(/[，。]+$/,'');
export function render({repo,window:w,rows,audit,editorial,readEnd,previous,previousAudit,availableFrom}){
 const base=['# '+repo+'｜仓库周报','北京时间 '+w.from+' 00:00 至 '+w.to+' 00:00（不含）'];
 if(audit.status==='NOT_YET_CREATED')return [...base,'这个统计窗口结束时，仓库还未建立，不计为空周'].join('\n\n')+'\n';
 if(!['MATCH','SNAPSHOT_DIFFERENCE','OPEN_TIME_DIFFERENCE','SNAPSHOT_TIME_DIFFERENCE'].includes(audit.status))return [...base,'## 本期数据还没核齐','暂不发布完整周统计或跟进判断，[查看核对结果](audit.json)'].join('\n\n')+'\n';
 if(audit.status==='OPEN_TIME_DIFFERENCE')base.push('两路周内 PR 编号一致，但 '+audit.cells.find(x=>x.kind==='opened_pr').timeMismatch.map(n=>'#'+n).join('、')+' 的创建时间不同（相差 1 秒）；周计数保留，两种时间见证据，不做秒级断言');
 if(['OPEN_TIME_DIFFERENCE','SNAPSHOT_TIME_DIFFERENCE'].includes(audit.status)&&audit.cells.find(x=>x.kind==='open_pr')?.timeMismatch.length)base.push('当前开放 PR 的编号一致，'+audit.cells.find(x=>x.kind==='open_pr').timeMismatch.length+' 个创建时间差异为 1 秒；队列计数保留，具体两路时间见核对证据');
 if(availableFrom)base.push('仓库在本周中途建立（'+availableFrom+'）；以下只数建仓后出现的事件，不和已有完整周直接比');
 const g=Object.fromEntries([...Object.keys(event),...snapshots].map(k=>[k,rows.filter(x=>x.kind===k)]));
 const valid=n=>{
  if(!audit.cells.find(c=>c.kind===n.kind)?.matched.includes(n.id))return false;
  try{
   const u=new URL(n.evidence),p=u.pathname.split('/').filter(Boolean);
   return u.origin==='https://github.com'&&!u.username&&!u.password&&p.slice(0,2).join('/').toLowerCase()===repo.toLowerCase()&&
     ((p[2]==='pull'&&p[3]===String(n.id)&&p.length===4)||(p[2]==='blob'&&/^[a-f0-9]{40}$/.test(p[3])&&p.length>4));
  }catch{return false;}
 };
 const supplied=editorial?.window?.from===w.from&&editorial?.window?.to===w.to?editorial.notes[repo]:null;
 const notes=supplied&&supplied.claims.every(valid)&&(!supplied.action||valid(supplied.action))?supplied:null;
 const active=Object.keys(event).some(k=>g[k].length);
 if(notes){
  base.push(sentence(notes.lead),'## 本周值得看');
  for(const c of notes.claims.slice(0,3))base.push('- **'+c.headline+'**：[来源 #'+c.id+']('+c.evidence+') · '+sentence(c.context)+'；'+sentence(c.next));
  if(notes.action)base.push('## 建议先做这一件','**'+notes.action.headline+'**：[原帖 #'+notes.action.id+']('+notes.action.evidence+') · '+sentence(notes.action.next));
 }else if(!active)base.push('本周没有符合这份周报口径的新开、记录关闭或合并事件');
 else base.push('本期已核对仓库活动，尚未做编辑研判；不把开放 PR 写成待审，也不自动指定优先级');
 base.push('## 数字与来源','PR：新开 '+g.opened_pr.length+'，合并 '+g.merged_pr.length+'，未合并而记录关闭 '+g.closed_unmerged_pr.length+'；Issue：新开 '+g.opened_issue.length+'，记录关闭 '+g.closed_issue.length);
 if(previous)base.push('按本次可见记录回算上期：新开 PR '+previous.opened_pr+'，合并 '+previous.merged_pr+'，未合并而记录关闭 '+previous.closed_unmerged_pr+'；这不是团队绩效对比');
 if(previous&&previousAudit?.status==='OPEN_TIME_DIFFERENCE')base.push('上期两路新开 PR 编号一致，但 '+previousAudit.cells.find(x=>x.kind==='opened_pr').timeMismatch.map(n=>'#'+n).join('、')+' 的创建时间不同（相差 1 秒）；上期周计数保留，两种时间见证据，不做秒级断言');
 base.push(audit.status!=='SNAPSHOT_DIFFERENCE'?'读取于 '+readEnd+' 附近：开放 PR '+g.open_pr.length+'，开放 Issue '+g.open_issue.length+'（未指派 '+g.unassigned_issue.length+'）。这是读取时快照，不是周末历史状态':'两次读取的当前队列不同，先保留差异；不把任一方当成周末状态');
 base.push('[完整事件与来源](evidence.json) · [编号及时间对账](audit.json) · [观测方法]('+editorial.method+')','这里统计公开 Issue 和 PR；记录关闭不代表全部关闭或重开事件，不据此推断发布、采用或个人绩效');
 return base.join('\n\n').replaceAll('。','')+'\n';
}


export function rootReport(w,entries){
 const sections=entries.map(({repo,brief})=>{
   const key=repo.replace('/','--');
   return brief.replace(/^# /,'## ').replace(/^## /gm,'### ').replace(/^### /,'## ')
     .replace('北京时间 '+w.from+' 00:00 至 '+w.to+' 00:00（不含）\n\n','')
     .replaceAll('(evidence.json)','(evidence/'+key+'/evidence.json)')
     .replaceAll('(audit.json)','(evidence/'+key+'/audit.json)').trim();
 });
 return ['# 开源仓库周报','北京时间 '+w.from+' 00:00 至 '+w.to+' 00:00（不含）',...sections,'[本期采集状态](status.json)'].join('\n\n')+'\n';
}

const cohortStart='2026-12-28';
const cohortNew='agentscope-ai/agentscope';
export function repositoriesFor(w,override=''){
 const defaultRepos=w.from<cohortStart?'lostlight530/assets-knowwhere,inclusionAI/ling-cookbook':'lostlight530/assets-knowwhere,'+cohortNew;
 const targets=[...new Set((override?.trim()||defaultRepos).split(',').map(x=>x.trim()))];
 if(targets.length>2||targets.some(s=>!/^[A-Za-z0-9][A-Za-z0-9-]*\/[A-Za-z0-9_.-]+$/.test(s)))throw Error('请输入至多两个公开仓库 owner/repo');
 return targets;
}
export function priorAllowed(repo,w){
 return repo.toLowerCase()!==cohortNew||w.from>cohortStart;
}
// Default historical replay retains the original full-list path; explicit samples may be large.
export function boundedSince(w,prev,mayCompare,explicitOverride=false){
 if(w.from<cohortStart&&!explicitOverride)return null;
 return mayCompare?prev.fromUtc:w.fromUtc;
}
export function sourceSince(cutoff){return new Date(Date.parse(cutoff)-1000).toISOString().replace('.000Z','Z');}
export const boundedCap=2000;
const apiOrigin='https://api.github.com';
function safeTime(value){
 const t=typeof value==='string'?Date.parse(value):NaN;
 if(!Number.isFinite(t))throw Error('事件时间无效，无法核实覆盖');
 return t;
}
function validActivity(item,endpoint,repo){
 if(!item||!Number.isSafeInteger(item.number)||item.number<1||!['open','closed'].includes(item.state))throw Error('活动对象身份无效');
 const created=safeTime(item.created_at),updated=safeTime(item.updated_at);
 if(updated<created)throw Error('活动更新时间早于创建时间');
 if(endpoint==='issues'&&!item.pull_request&&item.state==='open'&&!Array.isArray(item.assignees))throw Error('开放 Issue 缺少负责人字段');
 if(item.closed_at&&safeTime(item.closed_at)>updated)throw Error('关闭时间晚于更新时间');
 const merged=endpoint==='pulls'?item.merged_at:item.pull_request?.merged_at;
 if(merged&&safeTime(merged)>updated)throw Error('合并时间晚于更新时间');
 const kind=endpoint==='pulls'||item.pull_request?'pull':'issues';
 if(item.html_url){const u=new URL(item.html_url);if(u.origin!=='https://github.com'||u.pathname.toLowerCase()!==('/'+repo+'/'+kind+'/'+item.number).toLowerCase())throw Error('活动对象所属仓库或类型无效');}
 return updated;
}
// Collect every open object and every object updated on/after the required boundary.
// Pulls has no since parameter: stop only after observing a verified descending page
// with a value strictly older than the boundary. Issues uses the documented since filter.
export async function collectBoundedActivity({repo,repoId,endpoint,cutoff,readPage,maxPages=20,cap=boundedCap}){
 if(!['pulls','issues'].includes(endpoint)||!Number.isSafeInteger(repoId)||repoId<1)throw Error('活动范围身份无效');
 const threshold=safeTime(cutoff),path='/repos/'+repo+'/'+endpoint;
 async function scan(query,updatedMode){
  const wanted=new URLSearchParams({per_page:'100',...query});
  let url=apiOrigin+path+'?'+wanted,previous=Infinity,pages=0,done=false,orderDrift=0;
  const seenLinks=new Set(),seenIds=new Set(),selected=[];
  while(url){
   const u=new URL(url);
   if(u.origin!==apiOrigin||u.username||u.password||u.hash||!(u.pathname.toLowerCase()===path.toLowerCase()||u.pathname==='/repositories/'+repoId+'/'+endpoint)||seenLinks.has(url)||++pages>maxPages)throw Error('分页未完整核实');
   for(const [key,value] of wanted)if(u.searchParams.getAll(key).length!==1||u.searchParams.get(key)!==value)throw Error('分页查询条件变化');
   for(const key of u.searchParams.keys())if(!wanted.has(key)&&key!=='page')throw Error('分页查询条件变化');
   seenLinks.add(url);
   const [rows,link]=await readPage(url);
   if(!Array.isArray(rows)||rows.length>100)throw Error('列表响应不完整');
   let older=false;
   for(const item of rows){
    const updated=validActivity(item,endpoint,repo);
    if(seenIds.has(item.number))throw Error('跨页编号重复');
    seenIds.add(item.number);
    if(updatedMode){
     if(updated>previous){
      if(endpoint==='pulls')throw Error('更新时间未按降序返回');
      // Issues has a server-side since filter and is scanned through its terminal page.
      // Ordering is not a coverage assumption on this route; retain observed drift.
      orderDrift++;
     }
     previous=updated;
     if(updated<threshold){
      if(endpoint==='issues'){
       if(updated<threshold-1000)throw Error('Issues 返回早于 since 的对象');
      }else older=true;
      continue;
     }
    }else if(item.state!=='open')throw Error('开放列表返回非开放对象');
    selected.push(item);
    if(selected.length>=cap)throw Error('活动覆盖达到安全上限');
   }
   const next=link.match(/<([^>]+)>\s*;\s*rel="next"/)?.[1];
   if(link.includes('rel="next"')&&!next)throw Error('分页未完整核实');
   if(!older&&!next&&rows.length===100){
    // Exactly 100 records may be a legitimate last page; confirm an empty next page
    // rather than assuming completeness or rejecting an otherwise valid result.
    const page=Number(u.searchParams.get('page')||1);
    if(!Number.isSafeInteger(page)||page<1||++pages>maxPages)throw Error('满页缺少后续分页边界');
    const probe=new URL(u);probe.searchParams.set('page',String(page+1));
    if(seenLinks.has(probe.href))throw Error('分页未完整核实');
    const [terminal,terminalLink]=await readPage(probe.href);
    if(!Array.isArray(terminal)||terminal.length!==0||terminalLink.includes('rel="next"'))throw Error('满页缺少后续分页边界');
   }
   if(older||!next){done=true;break;}
   if(rows.length===0)throw Error('分页未完整核实');
   url=next;
  }
  if(!done)throw Error('分页未完整核实');
  return {rows:selected,pages,stop:updatedMode&&endpoint==='pulls'&&previous<threshold?'older_than_cutoff':'terminal_page',orderDrift};
 }
 const open=await scan({state:'open'},false);
 const recent=await scan({state:'all',sort:'updated',direction:'desc',...(endpoint==='issues'?{since:sourceSince(cutoff)}:{})},true);
 // Overlapping reads must agree on retained fields; do not hide concurrent changes.
 const records=new Map(open.rows.map(item=>[item.number,item]));
 const fields=item=>[item.state,item.created_at,item.updated_at,item.closed_at??null,endpoint==='pulls'?item.merged_at??null:item.pull_request?.merged_at??null,Boolean(item.pull_request),Array.isArray(item.assignees)?item.assignees.map(x=>x.login??x.id).sort():null];
 for(const item of recent.rows){
  if(records.has(item.number)&&JSON.stringify(fields(records.get(item.number)))!==JSON.stringify(fields(item)))throw Error('开放和更新列表之间状态变化，覆盖未核实');
  records.set(item.number,item);
  if(records.size>=cap)throw Error('活动覆盖达到安全上限');
 }
 // Every open item updated within the window must appear in both scans.
 const recentIds=new Set(recent.rows.map(item=>item.number)),openIds=new Set(open.rows.map(item=>item.number));
 if(open.rows.some(item=>safeTime(item.updated_at)>=threshold&&!recentIds.has(item.number))||recent.rows.some(item=>item.state==='open'&&!openIds.has(item.number)))throw Error('开放和更新列表覆盖不一致');
 return {rows:[...records.values()],coverage:{cutoff,openPages:open.pages,updatedPages:recent.pages,updatedStop:recent.stop,updatedOrderDrift:recent.orderDrift,openCount:open.rows.length,updatedCount:recent.rows.length,uniqueCount:records.size}};
}

// Pull objects include substantially heavier nested repository data than Issues.
// Keep the existing page size and coverage ceilings; extend only their read deadline.
export async function readRestPage(url,trace,fetcher=fetch){
 const headers={accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'};
 const stamp=()=>new Date().toISOString();
 const timeoutMs=/\/pulls\/?$/i.test(new URL(url).pathname)?60000:18000;
 const meta={url,startedAt:stamp(),timeoutMs};trace.push(meta);
 let stage='headers';
 try{
  const r=await fetcher(url,{headers,redirect:'error',signal:AbortSignal.timeout(timeoutMs)});
  meta.http=r.status;meta.etag=r.headers.get('etag');
  stage='http';
  if(!r.ok)throw Error('GitHub HTTP '+r.status);
  stage='body';
  const json=await r.json();
  meta.records=Array.isArray(json)?json.length:1;
  return [json,r.headers.get('link')||''];
 }catch(err){meta.failureStage=stage;throw err;}
 finally{meta.endedAt=stamp();}
}
