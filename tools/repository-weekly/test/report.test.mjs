import {test} from 'node:test';
import * as report from '../src/report.mjs';
import assert from 'node:assert/strict';
import {windowFor,compare,comparePrior,reference,render,repositoriesFor,priorAllowed,boundedSince,sourceSince,collectBoundedActivity} from '../src/report.mjs';
const now=Date.parse('2026-12-10T02:00:00Z'),w=windowFor('',now);
const row=(kind='opened_pr',number=4,event_time='2026-12-01T06:22:00Z')=>({kind,number,event_time});
const method={method:'https://github.com/example/orbis/test',window:{from:w.from,to:w.to},notes:{'x/y':{lead:'人工判断',claims:[{kind:'opened_pr',id:4,headline:'验证',context:'上下文',next:'后续',evidence:'https://github.com/x/y/pull/4'}]}}};
const show=(a,rows=[],editorial=method)=>render({repo:'x/y',window:w,audit:a,rows,editorial,readEnd:'2026-12-10T02:00:00Z'});
test('closed Shanghai week is half-open',()=>{assert.equal(w.fromUtc,'2026-11-29T16:00:00.000Z');assert.equal(w.toUtc,'2026-12-06T16:00:00.000Z');assert.throws(()=>windowFor('2026-12-14',now));});
test('midnight at start counts, end does not',()=>assert.deepEqual(reference([{number:1,created_at:w.fromUtc},{number:2,created_at:w.toUtc}],[],w).map(x=>x.number),[1]));
test('merge is not a standalone closed-unmerged event',()=>{const x={number:4,created_at:w.fromUtc,closed_at:w.fromUtc,merged_at:w.fromUtc};assert.deepEqual(reference([x],[],w).map(x=>x.kind),['opened_pr','merged_pr']);});
test('equal totals with different IDs or timestamps disagree',()=>{assert.equal(compare([row()],[row('opened_pr',5)]).status,'WINDOW_MISMATCH');assert.equal(compare([row()],[row('opened_pr',4,w.fromUtc)]).status,'WINDOW_MISMATCH');});
test('snapshot discrepancy does not become a week discrepancy',()=>{const a=compare([row(),row('open_pr')],[row()]);assert.equal(a.status,'SNAPSHOT_DIFFERENCE');assert.match(show(a,[row(),row('open_pr')]),/两次读取的当前队列不同/);});
test('partial and pre-creation are never reported as zero',()=>{assert.doesNotMatch(show({status:'PARTIAL'}),/新开 0/);assert.match(show({status:'NOT_YET_CREATED'}),/仓库还未建立/);});
test('verified editorial stays scoped to its window and IDs',()=>{assert.match(show(compare([row()],[row()]),[row()]),/人工判断/);assert.doesNotMatch(show(compare([row('opened_pr',5)],[row('opened_pr',5)]),[row('opened_pr',5)]),/人工判断/);assert.doesNotMatch(show(compare([row()],[row()]),[row()],{...method,window:{from:'2026-11-23',to:'2026-11-30'}}),/人工判断/);});
test('verified empty window is readable, with no raw HTML or Chinese full stop',()=>{const s=show(compare([],[]));assert.match(s,/本周没有符合/);assert.doesNotMatch(s,/<[a-zA-Z]|。/);});
test('same repository link for a different PR cannot anchor an editorial claim',()=>{const n=structuredClone(method);n.notes['x/y'].claims[0].evidence='https://github.com/x/y/pull/5';assert.doesNotMatch(show(compare([row()],[row()]),[row()],n),/人工判断/);});
test('unclassified rows cannot hide behind a match',()=>{
 const a=row(),u=row('reopened_pr');
 for(const [l,r] of [[[a,u],[a]],[[a],[a,u]],[[a,u],[a,u]],[[u],[u]],[[null],[]]])assert.throws(()=>compare(l,r),/未分类事件行/);
 assert.equal(compare([],[]).status,'MATCH');
});

test('same-week PR opening time difference permits counts without asserting an exact match',()=>{
 const a=row('opened_pr',54,'2026-12-01 06:22:01'),b=row('opened_pr',54);
 const audit=compare([a],[b],w);
 assert.equal(audit.status,'OPEN_TIME_DIFFERENCE');
 assert.deepEqual(audit.cells[0].timeMismatch,[54]);
 assert.deepEqual(audit.cells[0].matched,[]);
 const s=show(audit,[a]);
 assert.match(s,/创建时间不同/);
 assert.match(s,/新开 1/);
 assert.match(s,/#54/);
});
test('opening exception cannot hide a different identifier, window, merge time, or snapshot',()=>{
 const a=row(),later=row('opened_pr',4,'2026-12-01T06:22:01Z');
 assert.equal(compare([a],[row('opened_pr',5,later.event_time)],w).status,'WINDOW_MISMATCH');
 assert.equal(compare([a],[row('opened_pr',4,w.toUtc)],w).status,'WINDOW_MISMATCH');
 assert.equal(compare([row('opened_pr',4,w.fromUtc)],[row('opened_pr',4,'2026-11-29T15:59:59Z')],w).status,'WINDOW_MISMATCH');
 assert.equal(compare([a],[row('opened_pr',4,'2026-12-01T06:22:02Z')],w).status,'WINDOW_MISMATCH');
 assert.equal(compare([row('merged_pr')],[row('merged_pr',4,later.event_time)],w).status,'WINDOW_MISMATCH');
 assert.equal(compare([a,row('open_pr')],[later],w).status,'WINDOW_MISMATCH');
 assert.equal(compare([a],[later]).status,'WINDOW_MISMATCH');
});

test('reject invalid IDs consistently on either or both input paths',()=>{
 const normal=row();
 for(const n of [undefined,null,0,-4,1.25,'4',Number.MAX_SAFE_INTEGER+1]){
  const broken={...normal,number:n};
  for(const [l,r] of [[[broken],[normal]],[[normal],[broken]],[[broken],[broken]]])assert.throws(()=>compare(l,r,w),/事件编号无效/);
 }
 assert.equal(compare([normal],[normal],w).status,'MATCH');
});
test('today closes exactly the Shanghai Dec14–21 window',()=>{
 const v=windowFor('',Date.parse('2026-12-21T03:12:00Z'));
 assert.equal(v.fromUtc,'2026-12-13T16:00:00.000Z');
 assert.equal(v.toUtc,'2026-12-20T16:00:00.000Z');
});

test('matching lifecycle events outside the window cannot pass independent reconciliation',()=>{
 const before=new Date(Date.parse(w.fromUtc)-1000).toISOString();
 for(const kind of ['opened_pr','merged_pr','closed_unmerged_pr','opened_issue','closed_issue']){
  for(const time of [before,w.toUtc]){
   const bad=row(kind,4,time);
   const c=compare([bad],[bad],w);
   assert.equal(c.status,'WINDOW_MISMATCH');
   assert.deepEqual(c.outsideWindow.map(x=>x.source),['ava','rest']);
   assert.doesNotMatch(show(c,[bad]),/PR：新开/);
  }
  assert.equal(compare([row(kind,4,w.fromUtc)],[row(kind,4,w.fromUtc)],w).status,'MATCH');
 }
});
test('snapshot creation times are not bounded to the lifecycle window',()=>{
 const before=new Date(Date.parse(w.fromUtc)-1000).toISOString();
 const rows=[row('open_pr',1,before),row('open_issue',2,before),row('unassigned_issue',2,before)];
 assert.equal(compare(rows,rows,w).status,'MATCH');
});

test('matching orphan or inconsistent unassigned snapshot cannot pass',()=>{
 const opened=row('open_issue',8),orphan=row('unassigned_issue',9),wrongTime=row('unassigned_issue',8,w.fromUtc);
 for(const bad of [[orphan],[opened,wrongTime]])for(const [l,r] of [[bad,[]],[[],bad],[bad,bad]])assert.throws(()=>compare(l,r,w),/未指派 Issue 不属于一致的开放 Issue/);
 const good=[opened,row('unassigned_issue',8)];assert.equal(compare(good,good,w).status,'MATCH');
});
test('matching overlapping PR and standalone Issue numbers cannot pass',()=>{
 const bad=[row('open_pr',8),row('opened_issue',8)];
 for(const [l,r] of [[bad,[]],[[],bad],[bad,bad]])assert.throws(()=>compare(l,r,w),/PR 与独立 Issue 编号冲突/);
 assert.equal(compare([row('open_pr',8),row('opened_issue',9)],[row('open_pr',8),row('opened_issue',9)],w).status,'MATCH');
});

test('prior report applies its own window and preserves a bounded opening-time discrepancy',()=>{
 const prev=windowFor('2026-12-21',Date.parse('2026-12-24T14:29:42Z'));
 const p={number:94,created_at:'2026-12-17T06:33:48Z',merged_at:'2026-12-17T06:34:13Z',closed_at:'2026-12-17T06:34:13Z',state:'closed'};
 const a=[row('opened_pr',94,'2026-12-17T06:33:49Z'),row('merged_pr',94,p.merged_at)];
 const result=comparePrior(a,[p],[],prev);
 assert.equal(result.status,'OPEN_TIME_DIFFERENCE');
 assert.deepEqual(result.cells[0].timeMismatch,[94]);
 assert.equal(result.cells[0].a,1);
 assert.equal(comparePrior([row('opened_pr',94,p.created_at),a[1]],[p],[],prev).status,'MATCH');
 assert.equal(comparePrior([row('opened_pr',94,'2026-12-17T06:33:50Z'),a[1]],[p],[],prev).status,'WINDOW_MISMATCH');
 assert.equal(comparePrior([row('opened_pr',95,a[0].event_time),a[1]],[p],[],prev).status,'WINDOW_MISMATCH');
 assert.equal(comparePrior([row('opened_pr',94,prev.toUtc),a[1]],[p],[],prev).status,'WINDOW_MISMATCH');
 assert.throws(()=>comparePrior([],[],[]),/缺少上期统计窗口/);
});

test('merged and closed-unmerged classifications cannot coexist for one PR in one projection',()=>{
 const merged=row('merged_pr',12),closed=row('closed_unmerged_pr',12);
 const impossible=[merged,closed];
 for(const [l,r] of [[impossible,[]],[[],impossible],[impossible,impossible]])
  assert.throws(()=>compare(l,r,w),/同一 PR 同时被归类为合并和未合并关闭/);
 assert.equal(compare([row('opened_pr',12),merged],[row('opened_pr',12),merged],w).status,'MATCH');
 assert.equal(compare([merged,row('closed_unmerged_pr',13)],[merged,row('closed_unmerged_pr',13)],w).status,'MATCH');
});

test('prior-period opening discrepancy preserves both times and is visible in the weekly brief',()=>{
 const prev=windowFor('2026-12-21',Date.parse('2026-12-29T00:00:00Z'));
 const current=windowFor('2026-12-28',Date.parse('2026-12-29T00:00:00Z'));
 const p={number:94,created_at:'2026-12-17T06:33:48Z',merged_at:'2026-12-17T06:34:13Z',closed_at:'2026-12-17T06:34:13Z',state:'closed'};
 const a=[row('opened_pr',94,'2026-12-17T06:33:49Z'),row('merged_pr',94,p.merged_at)];
 const audit=comparePrior(a,[p],[],prev);
 assert.equal(audit.status,'OPEN_TIME_DIFFERENCE');
 assert.equal(audit.rows.find(x=>x.kind==='opened_pr').event_time,a[0].event_time);
 assert.equal(audit.referenceRows.find(x=>x.kind==='opened_pr').event_time,p.created_at);
 const base={repo:'x/y',window:current,rows:[],audit:compare([],[],current),editorial:method,readEnd:'2026-12-29',previous:{opened_pr:1,merged_pr:1,closed_unmerged_pr:0}};
 assert.match(render({...base,previousAudit:audit}),/上期.*#94.*相差 1 秒/);
 assert.doesNotMatch(render({...base,previousAudit:comparePrior([row('opened_pr',94,p.created_at),a[1]],[p],[],prev)}),/相差 1 秒/);
});

const beforeCut='2026-12-27T15:59:59Z',cutoff='2026-12-27T16:00:00.000Z',afterCut='2026-12-28T06:00:00Z';
const cohortFixture={repo:'x/y',repoId:42,cutoff};
const activity=(number,state='open',updated_at=afterCut,pr=false)=>({number,state,created_at:'2025-01-01T00:00:00Z',updated_at,assignees:[],closed_at:state==='closed'?updated_at:null,html_url:'https://github.com/x/y/'+(pr?'pull':'issues')+'/'+number,...(pr?{pull_request:{merged_at:state==='closed'?updated_at:null}}:{})});
function mockPages(open,recent,mutate){
 const calls=[];
 return {calls,readPage:async url=>{
   calls.push(url);const u=new URL(url),p=Number(u.searchParams.get('page')||1),pages=u.searchParams.get('state')==='open'?open:recent;
   if(p>pages.length)throw Error('unexpected page');
   const next=new URL(u);next.searchParams.set('page',p+1);
   const response=[pages[p-1],p<pages.length?'<'+next.href+'>; rel="next"':''];
   return mutate?mutate(response,u):response;
 }};
}
test('W52 replay remains old sample; W53 only after exclusive cutoff; explicit override persists',()=>{
 const now=Date.parse('2027-01-04T01:17:00Z'),old=windowFor('2026-12-28',now),fresh=windowFor('',now);
 assert.deepEqual(repositoriesFor(old),['lostlight530/assets-knowwhere','inclusionAI/ling-cookbook']);
 assert.deepEqual(repositoriesFor(fresh),['lostlight530/assets-knowwhere','agentscope-ai/agentscope']);
 assert.deepEqual(repositoriesFor(fresh,' x/y, x/y, a/b '),['x/y','a/b']);
 assert.deepEqual(repositoriesFor(fresh,'inclusionAI/ling-cookbook'),['inclusionAI/ling-cookbook']);
 assert.throws(()=>repositoriesFor(fresh,'x/a,x/b,x/c'));assert.throws(()=>repositoriesFor(fresh,'x'));
 assert.equal(boundedSince(old,old,true),null);assert.equal(boundedSince(fresh,old,true),old.fromUtc);
 assert.equal(boundedSince(fresh,old,false),fresh.fromUtc);
 assert.equal(priorAllowed('agentscope-ai/agentscope',fresh),false);
 assert.equal(priorAllowed('lostlight530/assets-knowwhere',fresh),true);
 assert.equal(priorAllowed('agentscope-ai/agentscope',fresh,'agentscope-ai/agentscope'),false);
 assert.equal(sourceSince(cutoff),beforeCut);
});
test('bounded scan keeps older open items, current open overlap and exact boundary; stops before older history',async()=>{
 const openOld=activity(1,'open','2025-12-01T00:00:00Z'),openRecent=activity(2),at=activity(3,'closed',cutoff),behind=activity(4,'closed',beforeCut);
 const later=Array.from({length:100},(_,i)=>activity(100+i,'closed','2026-12-28T07:00:00Z'));
 const history=Array.from({length:100},(_,i)=>activity(200+i,'closed','2025-12-01T00:00:00Z'));
 const fake=mockPages([[openOld,openRecent]],[later,[openRecent,at,behind]]);
 const actual=await collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:fake.readPage});
 assert.equal(actual.rows.length,103);assert.equal(actual.coverage.updatedStop,'terminal_page');
 assert.equal(actual.coverage.openCount,2);assert.equal(actual.coverage.updatedPages,2);assert.equal(fake.calls.length,3);
 assert.ok(actual.rows.some(x=>x.number===1));assert.ok(actual.rows.some(x=>x.number===3));assert.ok(!actual.rows.some(x=>x.number===4));assert.equal(new URL(fake.calls[1]).searchParams.get('since'),beforeCut);
});
test('pulls route uses updated-desc order but no unsupported since filter, and retains oldest open PR',async()=>{
 const a=activity(1,'open','2025-12-01T00:00:00Z',true),b=activity(2,'closed',cutoff,true),c=activity(3,'closed',beforeCut,true);
 for(const x of [a,b,c]){x.merged_at=x.pull_request.merged_at;delete x.pull_request;}
 const fake=mockPages([[a]],[[b,c]]);
 const actual=await collectBoundedActivity({...cohortFixture,endpoint:'pulls',readPage:fake.readPage});
 assert.deepEqual(actual.rows.map(x=>x.number),[1,2]);assert.ok(!new URL(fake.calls[1]).searchParams.has('since'));
 const refs=reference(actual.rows,[],windowFor('2027-01-04',Date.parse('2027-01-04T01:17:00Z')));
 assert.ok(refs.some(x=>x.kind==='open_pr'&&x.number===1));assert.ok(refs.some(x=>x.kind==='merged_pr'&&x.number===2));
});
test('mixed issues projection keeps PR identity while standalone issues stay separately countable',async()=>{
 const p=activity(4,'open',afterCut,true),i=activity(5,'open',afterCut),old=activity(6,'closed',beforeCut);
 const fake=mockPages([[p,i]],[[p,i,old]]);
 const got=await collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:fake.readPage});
 assert.deepEqual(got.rows.filter(x=>!!x.pull_request).map(x=>x.number),[4]);
 assert.deepEqual(got.rows.filter(x=>!x.pull_request).map(x=>x.number),[5]);
});
test('bounded coverage rejects duplicate numbers, ordering drift, overlapping state changes and missing overlap',async()=>{
 const a=activity(1),b=activity(2,'closed',cutoff),c=activity(3);
 const cases=[mockPages([[a]],[[a,a]]),mockPages([[a]],[[{...a,state:'closed',closed_at:afterCut}]]),mockPages([[a]],[[b]]),mockPages([[a]],[[a,c]])];
 for(const f of cases)await assert.rejects(collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:f.readPage}));
});
test('bounded coverage rejects altered pagination query, full terminal page, cap, page ceiling and API failure',async()=>{
 const rows=Array.from({length:100},(_,i)=>activity(i+1,'open',beforeCut));
 const fixtures=[
  [mockPages([rows,[]],[[]],(response,u)=>u.searchParams.get('state')==='open'?[response[0],response[1].replace('state=open','state=all')]:response),{}],
  [mockPages([rows],[[]]),{}],
  [mockPages([[activity(1)]],[[activity(1)]]),{cap:1}],
  [mockPages([rows,[]],[[]]),{maxPages:1}],
  [{readPage:async()=>{throw Error('GitHub HTTP 403');}},{}]
 ];
 for(const [f,opts] of fixtures)await assert.rejects(collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:f.readPage,...opts}));
});

test('large legacy history is never loaded; >1000 relevant items still have bounded proof',async()=>{
 const open=Array.from({length:995},(_,i)=>activity(i+1,'open',i<100?afterCut:beforeCut,i%2===0));
 const closed=Array.from({length:300},(_,i)=>activity(1000+i,'closed',afterCut,i%2===0));
 const history=Array.from({length:4000},(_,i)=>activity(2000+i,'closed',beforeCut));
 const chunks=rows=>Array.from({length:Math.ceil(rows.length/100)},(_,i)=>rows.slice(i*100,(i+1)*100));
 const updated=[...closed,...open.slice(0,100),history[0]];
 const fake=mockPages(chunks(open),chunks(updated));
 const actual=await collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:fake.readPage});
 assert.equal(actual.rows.length,1295);assert.equal(actual.coverage.openPages,10);
 assert.equal(actual.coverage.updatedPages,5);assert.equal(fake.calls.length,15);
 assert.equal(actual.coverage.updatedStop,'terminal_page');
 assert.equal(actual.rows.some(x=>x.number>=2000),false);
});

test('one PR creation-time difference mirrored in the open snapshot is one bounded identity discrepancy',()=>{
 const week=windowFor('2026-12-28',Date.parse('2026-12-28T09:24:17Z'));
 const left='2026-12-21 07:47:11',right='2026-12-21T07:47:10Z';
 const a=[row('opened_pr',42,left),row('open_pr',42,left)];
 const b=[row('opened_pr',42,right),row('open_pr',42,right)];
 const result=compare(a,b,week);
 assert.equal(result.status,'OPEN_TIME_DIFFERENCE');
 assert.deepEqual(result.cells.find(c=>c.kind==='opened_pr').timeMismatch,[42]);
 assert.deepEqual(result.cells.find(c=>c.kind==='open_pr').timeMismatch,[42]);
 assert.match(render({repo:'x/y',window:week,rows:a,audit:result,editorial:method,readEnd:'2026-12-28T09:24:15Z'}),/新开 1/);
 // Different snapshot identity or inconsistent within-source timestamp must not be hidden.
 assert.equal(compare(a,[b[0]],week).status,'WINDOW_MISMATCH');
 assert.equal(compare(a,[b[0],row('open_pr',43,right)],week).status,'WINDOW_MISMATCH');
 assert.equal(compare(a,[b[0],row('open_pr',42,'2026-12-21T07:47:12Z')],week).status,'WINDOW_MISMATCH');
 assert.equal(compare(a,[b[0],row('open_pr',42,left)],week).status,'WINDOW_MISMATCH');
 assert.equal(compare([...a,row('open_pr',50,left)],[...b,row('open_pr',50,right)],week).status,'WINDOW_MISMATCH');
 assert.equal(compare([...a,row('merged_pr',42,left)],[...b,row('merged_pr',42,right)],week).status,'WINDOW_MISMATCH');
});
test('an explicit repository override has bounded collection even for a closed historical week',()=>{
 const date=Date.parse('2026-12-28T09:24:17Z'),old=windowFor('',date),prev=windowFor(old.from,date);
 assert.equal(boundedSince(old,prev,true),null);
 assert.equal(boundedSince(old,prev,true,true),prev.fromUtc);
 assert.equal(boundedSince(old,prev,false,true),old.fromUtc);
});
test('a full terminal page without Link is accepted only after an explicit empty next-page witness',async()=>{
 const rows=Array.from({length:100},(_,i)=>activity(i+1,'open',beforeCut));
 const withoutLink=(response,u)=>u.searchParams.get('state')==='open'?[response[0],'']:response;
 const verified=mockPages([rows,[]],[[]],withoutLink);
 const actual=await collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:verified.readPage});
 assert.equal(actual.rows.length,100);
 assert.equal(actual.coverage.openPages,2);
 assert.equal(new URL(verified.calls[1]).searchParams.get('page'),'2');
 const inconsistent=mockPages([rows,[activity(101,'open',beforeCut)]],[[]],withoutLink);
 await assert.rejects(collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:inconsistent.readPage}));
});
test('manual AgentScope pre-admission run is a current-window diagnostic, not a prior cohort comparison',()=>{
 const date=Date.parse('2027-01-11T01:17:00Z');
 const w52=windowFor('2026-12-28',date),w53=windowFor('2027-01-04',date),w1=windowFor('2027-01-11',date);
 assert.equal(priorAllowed('agentscope-ai/agentscope',w52),false);
 assert.equal(priorAllowed('AgentScope-AI/AgentScope',w53),false);
 assert.equal(priorAllowed('agentscope-ai/agentscope',w1),true);
 assert.equal(priorAllowed('inclusionAI/ling-cookbook',w52),true);
});
test('Issues since-filtered scan retains order drift only after full verified pagination; Pulls still requires descending order',async()=>{
 const a=activity(1,'open',afterCut),b=activity(2,'closed',cutoff);
 const fixture=mockPages([[a]],[[b,a]]);
 const actual=await collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:fixture.readPage});
 assert.deepEqual(actual.rows.map(x=>x.number).sort((x,y)=>x-y),[1,2]);
 assert.equal(actual.coverage.updatedOrderDrift,1);
 assert.equal(actual.coverage.updatedStop,'terminal_page');
 const older=activity(3,'closed','2025-01-01T01:00:00Z');
 await assert.rejects(collectBoundedActivity({...cohortFixture,endpoint:'issues',readPage:mockPages([[a]],[[b,a,older]]).readPage}));
 for(const x of [a,b])x.html_url='https://github.com/x/y/pull/'+x.number;
 await assert.rejects(collectBoundedActivity({...cohortFixture,endpoint:'pulls',readPage:mockPages([[a]],[[b,a]]).readPage}),/更新时间未按降序返回/);
});
test('open queue with identical IDs and only old PR creation times differing by one second is qualified, not a queue membership mismatch',()=>{
 const week=windowFor('2026-12-28',Date.parse('2026-12-28T09:24:17Z'));
 const a=[row('open_pr',2330,'2026-08-16 16:16:45'),row('opened_pr',42,'2026-12-21 07:47:11'),row('open_pr',42,'2026-12-21 07:47:11')];
 const b=[row('open_pr',2330,'2026-08-16T16:16:44Z'),row('opened_pr',42,'2026-12-21T07:47:10Z'),row('open_pr',42,'2026-12-21T07:47:10Z')];
 assert.equal(compare([a[0]],[b[0]],week).status,'SNAPSHOT_TIME_DIFFERENCE');
 assert.equal(compare(a,b,week).status,'OPEN_TIME_DIFFERENCE');
 const snapshot=compare([a[0]],[b[0]],week);
 const brief=render({repo:'x/y',window:week,rows:[a[0]],audit:snapshot,editorial:method,readEnd:'2026-12-28'});
 assert.match(brief,/开放 PR 1/);assert.match(brief,/创建时间差异/);
 assert.equal(compare([a[0]],[row('open_pr',2330,'2026-08-16T16:16:43Z')],week).status,'SNAPSHOT_DIFFERENCE');
 assert.equal(compare([a[0]],[row('open_pr',2331,b[0].event_time)],week).status,'SNAPSHOT_DIFFERENCE');
 assert.equal(compare([row('open_pr',42,'2026-12-21T07:47:11Z')],[row('open_pr',42,'2026-12-21T07:47:10Z')],week).status,'SNAPSHOT_DIFFERENCE');
});


// Scale only the real AbortSignal deadline for a deterministic local transport test.
// The simulated body honors the signal, like fetch response consumption does.
test('heavy Pulls response body has a bounded longer deadline; no incomplete body is accepted',async(t)=>{
 const originalTimeout=AbortSignal.timeout.bind(AbortSignal),deadlines=[];
 t.mock.method(AbortSignal,'timeout',ms=>{deadlines.push(ms);return originalTimeout(ms/1000);});
 const headers=new Headers({'etag':'fixture'});
 const body=(wait,data,signal)=>new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{signal.removeEventListener('abort',abort);resolve(data);},wait);
  function abort(){clearTimeout(timer);reject(signal.reason);}
  if(signal.aborted)abort();else signal.addEventListener('abort',abort,{once:true});
 });
 const fetcher=wait=>async(_url,{signal})=>({ok:true,status:200,headers,json:()=>body(wait,[{number:1}],signal)});
 const trace=[];
 const url='https://api.github.com/repos/x/y/pulls?per_page=100&state=all&sort=updated&direction=desc';
 const [rows]=await report.readRestPage(url,trace,fetcher(35));
 assert.deepEqual(rows,[{number:1}]);
 assert.deepEqual(deadlines,[60000]);
 assert.equal(trace[0].timeoutMs,60000);assert.equal(trace[0].records,1);
 const stopped=[];
 await assert.rejects(report.readRestPage(url,stopped,fetcher(90)),{name:'TimeoutError'});
 assert.equal(stopped[0].http,200);assert.equal(stopped[0].timeoutMs,60000);
 assert.equal(stopped[0].records,undefined);assert.equal(stopped[0].failureStage,'body');
 assert.ok(stopped[0].endedAt);
 const other=[];
 await assert.rejects(report.readRestPage('https://api.github.com/repos/x/y/issues?state=all',other,fetcher(35)),{name:'TimeoutError'});
 assert.equal(other[0].timeoutMs,18000);assert.equal(other[0].records,undefined);
 const pagination=[];
 await report.readRestPage('https://api.github.com/repositories/1/pulls?page=2',pagination,fetcher(35));
 assert.equal(pagination[0].timeoutMs,60000);
 const denied=[];
 await assert.rejects(report.readRestPage(url,denied,async()=>({ok:false,status:403,headers})),/GitHub HTTP 403/);
 assert.equal(denied[0].http,403);assert.equal(denied[0].records,undefined);
 assert.deepEqual(deadlines,[60000,60000,18000,60000,60000]);
});
