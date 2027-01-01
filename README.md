# Orbis Organizations

**Software Ecosystem Evolution | Agent Execution Provenance & Runtime Verification**

Orbis Organizations studies software ecosystem evolution and how agents trace and verify their own actions and outcomes in repository workflows as distinct research tracks and links them only when verifiable evidence supports the connection

Orbis Organizations 独立研究软件生态演化，以及 Agent 如何在仓库工作流中追溯并核验自身行动与结果，仅在可核验证据支持时连接两条主线

![Independent Track A software evolution and Track B agent execution provenance, with optional evidence-governed cross-track linkage](docs/overview.svg)

**Choose a research track / 选择研究入口**

- [Track A / 软件生态演化](research/track-a/README.md) — A1 self-repository and A2 cross-repository observations · [Weekly brief / 周报](WEEKLY.md)
- [Track B / Agent 执行溯源](research/track-b/README.md) — identified runtime episodes and cases in Orbis · [Evidence replay / 离线复算](tools/evidence-replay/README.md)
- [Special research / 独立专题](special-research/README.md) — question-led studies outside periodic reporting

The dotted paths denote an optional evidence gate, not an observed relationship or a data flow between the tracks. [Architecture — English](docs/architecture.en.md) · [研究架构 — 简体中文](docs/architecture.zh-CN.md)

虚线只表示满足具体对象、关系、时间范围与可核验证据时的可选关联条件，不表示已观察到跨轨关系或两轨互为依赖

## Start with your task | 按任务开始

| If you want to… / 如果你想… | Start here / 从这里开始 |
| --- | --- |
| See what needs a maintainer’s attention / 维护者想快速了解仓库动态和跟进事项 | [Weekly brief example / 周报样例](WEEKLY.md) · [Report from an archived run / 已归档运行周报](research/track-a/weekly-reports/2026-11-30/WEEKLY.md) · [Run for another repository / 换仓复用](tools/repository-weekly/README.md) |
| Study software evolution or agent behavior / 科研读者想研究软件演化或 Agent 行为 | [Track A repository snapshot / A 轨仓库截面](research/track-a/observations/A-001.md) · [Track B runtime episode / B 轨运行记录](research/track-b/runtime-episodes/B-001.md) |
| Check a claim or submit a record / 复核者或贡献者想核对主张或提交记录 | [Fixed-evidence review case / 固定证据复核个案](research/track-b/cases/C-003.md) · [Archive and checksums / 归档与校验值](research/track-a/weekly-reports/2026-11-30/README.md) · [Contribution guide / 贡献指南](CONTRIBUTING.md) |

## Research tracks | 研究主线

**A — Software Ecosystem Evolution | 软件生态演化**

Public software repository evolution through two observation routes: Orbis itself (A1), and scoped comparisons of other public repositories (A2). Study source identities, changes, contribution delivery, recorded activity and repository state over time

公开软件仓库的可观测演化，包括自身仓库（A1）与仓外仓库对照（A2），研究来源身份、变更、贡献交付、可见活动及长期状态变化

Both routes share the same evidence method, remain within Track A, and stand independently of Track B

两类观测路线均属于 A 轨，共享证据方法，独立于 B 轨

**B — Agent Execution Provenance & Runtime Verification | Agent 执行溯源与运行时验证**

Agent actions, state transitions, self-checks and independently verifiable effects in Orbis Organizations itself. Observe identified Agents actually operating in or reviewing this repository, and distinguish single attempts from cross-attempt evolution

当前仅以 Orbis 自身仓库作为 B 轨研究场域，观察实际在本仓行动或复核的 Agent，区分单次运行、跨次演化、状态变化、自我核验及可独立查证的结果

For the January 1 documentation handoff, the [A-track record inventory and weekly archive boundaries](research/track-a/README.md#2027-record-continuity--2027-年目录接续) and [B-track owning directory map](research/track-b/README.md#research-field-and-record-roles--研究场域与记录职责) distinguish current operational paths from dated examples and historical evidence. See the retained A-011 and A-014 source readbacks and B-021 episode for the actual prior handoff; navigation does not create a new observation or episode.

## Architecture | 研究架构

- [Architecture — English](docs/architecture.en.md)
- [研究架构 — 简体中文](docs/architecture.zh-CN.md)
- [Scope — English](docs/research-scope.en.md)
- [研究范围 — 简体中文](docs/research-scope.zh-CN.md)

- [Research templates](templates/README.en.md)
- [研究模板](templates/README.zh-CN.md)

## Shared methodology | 共享研究方法

Explicit protocols, source-linked evidence, timestamped observations, bounded analysis, verification where applicable, and conclusions limited to the evidence

明确的研究方案、来源关联证据、带时间边界的观测、有边界的分析、适用时的核验，以及不超出证据范围的结论

Cross-track linkage is optional — identify both subjects, the relationship, its temporal scope, and the evidence that establishes it

跨主线关联是可选机制 — 明确双方对象、关系类型、时间范围，以及能够建立该关系的证据

## Repository weekly | 仓库周报

- [Weekly brief example | 周报样例](WEEKLY.md)
- [Run instructions, reuse boundaries and AI use | 运行说明、复用边界与 AI 使用策略](tools/repository-weekly/README.md)

The same read-only workflow can report on one or two public GitHub repositories. AI helped implement and verify the tool; no model is used to compute or render a report

同一套只读工作流可复用于一至两个公开 GitHub 仓库，AI 辅助实现与核对，周报运行不调用模型

## Evidence replay | 离线证据复算

- [Evidence replay suite | 离线证据复算](tools/evidence-replay/README.md) — Offline replay of retained evidence; optional explicit acquisition is a separate entry point / 对已保管证据离线复算，可选实采另有显式入口

## Archived research identity | 科研归档身份

- [Founding research snapshot | 创始科研截面](https://github.com/lostlight530/orbis-organizations/releases/tag/research-snapshot-2026-12-10) · [Citation | 引用](CITATION.cff)
- Archived version DOI: [10.5281/zenodo.25039850](https://doi.org/10.5281/zenodo.25039850); concept DOI: [10.5281/zenodo.25039849](https://doi.org/10.5281/zenodo.25039849)

- [December 31 research snapshot | 年末科研归档](https://github.com/lostlight530/orbis-organizations/releases/tag/research-snapshot-2026-12-31) · version DOI [10.5281/zenodo.25827839](https://doi.org/10.5281/zenodo.25827839) · fixed commit [`c48b4fb`](https://github.com/lostlight530/orbis-organizations/commit/c48b4fbf9bf9976295fbea0c0fda7237c5076665)

The [DataCite version record](https://api.datacite.org/dois/10.5281/zenodo.25827839), checked on Shanghai January 1, reports the exact December 31 version and its relation to the same concept DOI; its deposited title still describes the founding snapshot. The founding CFF remains a citation for that original version. Neither version identifies the moving main, and no archive-byte verification or new release is claimed / 两次归档分别保留各自标识，创始 CFF 不追改，版本字段与已登记标题分别如实记录，均不代表实时主干

## Research records | 研究记录

- [Special research | 特殊研究](special-research/README.md) — Question-led studies outside periodic reporting / 固定周期之外按研究问题开展的独立专题

### Track A | 软件生态演化

[Observation routes, sample and evidence navigation | 观测路线、样本与证据导航](research/track-a/README.md)

**A1 — Self-repository Observation | 自身仓库观测**

- [A-001 — First repository snapshot | 首份仓库截面](research/track-a/observations/A-001.md) · [A-002 — First follow-up | 首次增量核对](research/track-a/observations/A-002.md)
- [A-003 — Publication and schedule visibility | 公开产物与调度可见性](research/track-a/observations/A-003.md)
- [A-004 — Founding release coverage | 创始发布覆盖核对](research/track-a/observations/A-004.md)
- [A-005 — Merged PR heads, branch retention and main ancestry | 已合并 PR 的分支保留与主线可达性](research/track-a/observations/A-005.md)
- [A-006 — Path-level preservation in unequal merge trees | 合并全树不同时的路径保留](research/track-a/observations/A-006.md)
- [A-011 — Delivery lineage and repository state | 交付谱系与仓库状态](research/track-a/observations/A-011.md)
**A2 — Cross-repository Observation | 仓外仓库观测**

- [A-007 — Open-queue membership readback | 开放队列成员复核](research/track-a/observations/A-007.md)
- [A-008 — Zero net backlog is not zero activity | 队列净变化与区间活动分离](research/track-a/observations/A-008.md)
- [A-009 — Metadata recency is not lifecycle activity | 元数据更新时间不等于生命周期活动](research/track-a/observations/A-009.md)
- [A-010 — Queue growth and lifecycle transitions | 队列增长与生命周期变化](research/track-a/observations/A-010.md)
- [A-012 — First AgentScope fixed-source comparison | AgentScope 首次固定源码截面比较](research/track-a/observations/A-012.md)
- [A-013 — Rename-aware AgentScope fixed-source follow-up | AgentScope 重命名感知固定源码追加截面](research/track-a/observations/A-013.md)
- [A-014 — W53 bounded paired fixed-source readback | W53 双仓固定源码有界续查](research/track-a/observations/A-014.md)
- [First archived weekly run | 首次周报运行与归档](research/track-a/weekly-reports/2026-11-30/README.md)
- [W51 bounded public comparison | W51 公开记录对账](research/track-a/weekly-reports/2026-12-14/README.md)
- [W52 native weekly delivery | W52 原生周报交付](research/track-a/weekly-reports/2026-12-21/README.md) · [Original report | 原始产物](research/track-a/weekly-reports/2026-12-21/WEEKLY.md)

The initial A2 weekly cohort comprises [Assets Knowhere](https://github.com/lostlight530/assets-knowwhere), a separate repository under the same maintainer, and [Ling Cookbook](https://github.com/inclusionAI/ling-cookbook), an external repository, through W52 (2026-12-21 to 2026-12-28 exclusive, Asia/Shanghai). Starting with W53 (2026-12-28 to 2027-01-04 exclusive), retain Assets Knowhere and replace Ling Cookbook with [AgentScope](https://github.com/agentscope-ai/agentscope) as a new independent repository series. Earlier windows retain their original sample; this prospective cohort choice is not an observation or scheduled-run acceptance

A2 初始周报样本为 Assets Knowhere（同维护方下的独立仓库）与 Ling Cookbook（外部仓库），沿用至 W52（北京时间 2026-12-21 至 2026-12-28，不含结束）；W53（2026-12-28 至 2027-01-04，不含结束）起保留 Assets Knowhere，外部样本切换为 AgentScope，建立独立序列；之前窗口保留原样本，此次选样不代表已经观测或完成定时周报验收

The snapshots compare repository states at fixed revisions. The archived weekly report counts events over a stated period and shows the open queue as a separate snapshot at collection time

仓库截面对比固定版本的状态；归档周报统计明确窗口内的事件，开放队列另列为采集时的快照

### Track B | Agent 执行溯源与运行时验证

[Daily provenance and six record roles | 日度溯源与六类记录职责](research/track-b/README.md)

- [B-001 — Agent runtime episode | Agent 运行记录](research/track-b/runtime-episodes/B-001.md)
- [B-002 — First public-surface registration | 首次公开面登记](research/track-b/runtime-episodes/B-002.md) · [B-003 — Second registration and fixed-source recheck | 第二次登记与固定证据复核](research/track-b/runtime-episodes/B-003.md)
- [B-004 — Bounded review of C-001 and C-002 | C-001 与 C-002 固定证据复核](research/track-b/runtime-episodes/B-004.md)
- [B-005 — Draft delivery and later readback | 草稿交付与合并后回读](research/track-b/runtime-episodes/B-005.md)
- [B-006 — Merged correction and evidence readback | 证据纠正合并与自验](research/track-b/runtime-episodes/B-006.md)
- [B-007 — Bounded maintenance and self-verification | 有界维护与自验](research/track-b/runtime-episodes/B-007.md)
- [B-008 — Distinguishing a local correction from remote delivery | 本地修正与远端交付区分](research/track-b/runtime-episodes/B-008.md)
- [B-009 — Second-reader verification of a persisted draft | 草稿写入的第二执行者核验](research/track-b/runtime-episodes/B-009.md)
- [B-010 — Signed delivery, exact tree and execution attribution | 签名交付、整树身份与执行归属](research/track-b/runtime-episodes/B-010.md)
- [B-011 — Replaying preserved evidence without rerunning its producer | 保管证据重放与原生产执行分离](research/track-b/runtime-episodes/B-011.md)
- [B-012 — Review-to-maintenance handoff and a false-positive verification guard | 复核交接与验证假阳性约束](research/track-b/runtime-episodes/B-012.md)
- [B-013 — Internal snapshot invariants | 内部快照语义](research/track-b/runtime-episodes/B-013.md)
- [B-014 — Previous-window caller | 上期对账调用窗口](research/track-b/runtime-episodes/B-014.md)
- [B-015 — Mutually exclusive PR lifecycle classes in reconciliation | 对账中的互斥 PR 生命周期分类](research/track-b/runtime-episodes/B-015.md)
- [B-016 — Scope-preserving documentation delivery | 范围约束与文档交付自验](research/track-b/runtime-episodes/B-016.md)
- [B-017 — Candidate verification and durable delivery | 候选核验与持久化交付](research/track-b/runtime-episodes/B-017.md)
- [B-018 — Bounded response recovery and separate native readback | 有界响应恢复与原生回读](research/track-b/runtime-episodes/B-018.md)
- [B-019 — Structured evidence projection and persisted handoff | 结构化证据投影与持久交付](research/track-b/runtime-episodes/B-019.md)
- [B-020 — Dated self-audit and environment-scoped verification | 日期化自审与隔离环境核验](research/track-b/runtime-episodes/B-020.md)
- [B-021 — Calendar handoff and durable delivery | 跨年目录接续与持久交付](research/track-b/runtime-episodes/B-021.md)
- [C-001 — First public-surface registration | 第一次公开面登记](research/track-b/cases/C-001.md)
- [C-002 — Second registration and fixed-source recheck | 第二次登记与固定证据复核](research/track-b/cases/C-002.md)
- [C-003 — Separate reviewer and fixed-evidence reconciliation | 第二执行者对固定证据的复核](research/track-b/cases/C-003.md)

These records cover Orbis itself. A draft, its later merge and independent acceptance are separate states. Later readback does not reconstruct earlier live branch states or establish a relationship with Track A

这些记录以 Orbis 自身为观测对象，草稿交付、后续合并和独立验收是不同状态；后续回读不能重建先前的实时分支状态，也不建立与 A 轨的关联
- [Contribution guide | 贡献指南](CONTRIBUTING.md)

Dated research records retain their own evidence and observation window. Publication, merge and independent acceptance are separate states

科研档案保留各自的证据与观测窗口，公开、合并与独立验收分别判断
