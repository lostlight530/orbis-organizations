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
 const openTimeOnly=w&&differences.length===1&&differences[0].kind==='opened_pr'&&
   !differences[0].avaOnly.length&&!differences[0].restOnly.length&&differences[0].timeMismatch.every(n=>{
     const left=normalize(a.find(x=>x.kind==='opened_pr'&&x.number===n).event_time);
     const right=normalize(b.find(x=>x.kind==='opened_pr'&&x.number===n).event_time);
     return include(left,w)&&include(right,w)&&Math.abs(Date.parse(left)-Date.parse(right))===1000;
   });
 return {status:openTimeOnly?'OPEN_TIME_DIFFERENCE':differences.some(x=>Object.hasOwn(event,x.kind))?'WINDOW_MISMATCH':differences.length?'SNAPSHOT_DIFFERENCE':'MATCH',cells};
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
 if(!['MATCH','SNAPSHOT_DIFFERENCE','OPEN_TIME_DIFFERENCE'].includes(audit.status))return [...base,'## 本期数据还没核齐','暂不发布完整周统计或跟进判断，[查看核对结果](audit.json)'].join('\n\n')+'\n';
 if(audit.status==='OPEN_TIME_DIFFERENCE')base.push('两路周内 PR 编号一致，但 '+audit.cells.find(x=>x.kind==='opened_pr').timeMismatch.map(n=>'#'+n).join('、')+' 的创建时间不同（相差 1 秒）；周计数保留，两种时间见证据，不做秒级断言');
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
