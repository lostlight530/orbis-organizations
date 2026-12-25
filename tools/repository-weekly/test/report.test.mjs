import {test} from 'node:test';
import assert from 'node:assert/strict';
import {windowFor,compare,comparePrior,reference,render} from '../src/report.mjs';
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
