# 开源仓库周报

给没空逐条翻 Issue 和 PR 的维护者，先看这周有什么变化，再看下一步最值得做什么，需要核对时，统计和判断都能顺着链接回到公开记录

从根目录的 [周报样例](../../WEEKLY.md) 开始，样例是一次本地实跑，不是 GitHub Actions 的远端回执

## 所属科研路线与样本边界

本工具服务于 A2｜仓外仓库观测，按研究问题比较一个或两个公开仓库的可见活动与状态，不自动产生 B 轨运行个案

W52 及之前默认组合为同维护方下的 Assets Knowhere 与外部仓库 Ling Cookbook，W52 统计窗为北京时间 2026-12-21 00:00 至 2026-12-28 00:00（不含结束）；W53 统计窗为 2026-12-28 00:00 至 2027-01-04 00:00（不含结束），起用 Assets Knowhere 与 AgentScope（`agentscope-ai/agentscope`），后者首次纳入不回算加入前上期；如显式手动选它读取 W52 或更早窗口，仅作当期诊断，不回算纳入前上期，也不改历史官方样本；此前窗口即使以后手动回放也仍默认原组合，既有历史周报与证据保留，选样不代表已完成原生运行

更换样本时，注明前一窗口、新仓库身份、新基线及适用的时间范围；新仓库有自己的统计序列，不能把不同仓库的数字直接拼接比较增长率；本次变更不调整周报计划、指标或历史归档，仅切换阶段性默认样本并增加有界采集方式

## 怎么跑

进入 `tools/repository-weekly`，使用 Node 24，运行 `npm ci --ignore-scripts`、`npm test`、`npm run report`

默认取北京时间最近一个已经结束的周一到周一，再按该窗口选择默认组合；用 `REPOSITORIES` 显式指定一个或两个公开仓库覆盖默认值，以逗号分隔；用 `WEEK_END` 指定周一截点，例如 `2026-12-07`，结束时间不计入统计

GitHub Actions 配置了北京时间每周一 09:17（01:17 UTC），也可以手动触发

本地运行后打开输出目录里的 `WEEKLY.md`，远端运行则下载 `orbis-weekly` 产物后打开 ZIP 根目录里的 `WEEKLY.md`，再查看同目录 `status.json` 的时间窗和各仓状态

运行不回写仓库，不发布网页，也不会替维护者发评论、指派或关闭任务

已有证据包的离线复算使用独立 [Evidence Replay Suite（L1）](../evidence-replay/README.md)，并不在本脚本中采集新数据或修改历史回执

## 怎么读运行结果

GitHub 的 Run 结论、产物是否上传、各仓对账结果是三件事；Run 失败时仍可能上传诊断产物，不能拿 ZIP 存在当作统计通过；先核对 GitHub 的触发方式、Run 和 Attempt，再读 `status.json` 和各仓的 `audit.json`；原始回执不可读时，保留已登记的历史结果，另记当前可见性

- 成功归档的例子：[12 月 10 日手动 Run 与首次归档](../../research/track-a/weekly-reports/2026-11-30/README.md)，对应的统计窗是 11 月 30 日至 12 月 7 日，不是运行所在周
- 失败及修正的例子：[A-003 的 12 月 14 日定时回执和后续纠正](../../research/track-a/observations/A-003.md)，原 Run 失败但上传了诊断产物；后来的同窗本地复测与修正合并都不是原 Run 转为成功

**到点但找不到 Run**：先看[定时事件列表](https://api.github.com/repos/lostlight530/orbis-organizations/actions/runs?event=schedule&per_page=100)，再按触发方式、实际运行时间和报告窗口核对；截止时未见对应回执，记 `NOT OBSERVED`，不记为运行失败，也不能断言从未触发；若后来出现回执，另记读取时间、Run 与 Attempt，保留原截点

[W51 公开记录对账](../../research/track-a/weekly-reports/2026-12-14/README.md) 是晚于名义时点的两路 GitHub 数据核对，可复算周内事件；该原始对账本身不是定时产物；[12 月 22 日后续回读](../../research/track-a/weekly-reports/2026-12-14/README.md#dated-follow-up--2026-12-22-asiashanghai--后续回读) 已单独核验原生定时 Run 50750062676 及原始 ZIP；两次观察独立保留，不把手动 Run 或有界对账补作定时回执

## 2026-12-28 周报失败与修正

本次四次异常按北京时间及证据等级区分，早期回执不可见时不重造 Run 或推断根因；以下历史链接记录原先核验的身份，不保证这些 Run 仍可访问

| 时间 | Run / 观测身份 | 实际结果与原因 | 处置 |
| --- | --- | --- | --- |
| 16:45 前后 | 维护者报告误触发，原 Run ID 未取得 | 原始触发类型、结论与根因未知 | 保留 UNKNOWN，不补造回执 |
| 17:15 | [52264160466](https://github.com/lostlight530/orbis-organizations/actions/runs/52264160466) | 手动填入尚未结束的 2027-01-04 周一截点，窗口校验拒绝，未生成周报产物 | 日期保护正常生效，不放宽未来窗口 |
| 17:19 | [52264685461](https://github.com/lostlight530/orbis-organizations/actions/runs/52264685461) | 日期留空但显式选 AgentScope，使用历史全量读取路径；活动表未加载，后续查询缺表，AgentScope 为 PARTIAL | 显式选样使用有界读取并限制所需活动表；最初底层错误原因仍未知 |
| 17:23 | [52265489709](https://github.com/lostlight530/orbis-organizations/actions/runs/52265489709) | 默认 W52 的 Ling Cookbook 同一 PR #42 创建时间相差 1 秒，在周内新开与开放快照中重复出现，误判为 WINDOW_MISMATCH | 严格限定同一创建时间差异并保留两路读数，不当作 MATCH |

[#59 修正](https://github.com/lostlight530/orbis-organizations/pull/59) 同时通过真实数据回放与受控测试补齐显式选样、分页终点及创建时间差异的边界；对于真的编号差异、跨窗、时间边界不明或覆盖不足，仍保留 PARTIAL / WINDOW_MISMATCH 等原有阻断，不制造完整结果

**修正后真实回执**：2026-12-28 19:06 手动触发 [Run 52281901067](https://github.com/lostlight530/orbis-organizations/actions/runs/52281901067)，主干 `6353f68eba7d68ec319297a825da2158f646e8ac`，Attempt 1，34/34 测试通过，Assets Knowhere 为 MATCH，Ling Cookbook 为 OPEN_TIME_DIFFERENCE，Artifact 18043383004 上传成功；这是已经结束的 W52 窗口的实际运行，不改变早先失败的历史结果，也不替代 09:17 定时回执；W53 尚未结束，不能声称已实际验收新样本

## 数字怎么核对

AVA 读取公开仓库，SQL 统计新开、合并和记录关闭，再用 GitHub REST 逐项核对编号与事件时间；两条读取路径都来自 GitHub，不是独立提供方，缺数据时不报完整周，当前开放队列也不当作历史周末的队列

W53 起的默认样本及任意已结束周窗的显式手动选样采用有界来源读取：AVA v4.0.7 只加载 `issues` 与 `pull_requests`，从本期（或适用上期）最早 UTC 截点提前 1 秒读取更新对象，同时保留全量当前开放对象；独立 REST 请求 Pulls 与 Issues，分别读完整开放队列及按更新时间降序的有界更新列表，Pulls 严格验证降序后到早于截点才停止；Issues 依赖服务端 `since`，完整扫描到末页并拒绝早于筛选边界的响应，对返回次序漂移留痕而不提前截断；重叠按编号去重并核验状态与字段，核对活动源编号、分类、分母及八类结果；仅在尚未达到已核验的 Pulls 更新时间边界、恰为满页且无下一页链接时，须额外验证下一页确为空，否则保持 PARTIAL；开放队列与 Issues 更新扫描均须核验末页；每端点每扫描最多 20 页（含终点核验），每路及两表合计达到 2000 即阻断；历史默认全量路径对应 AVA 记录上限为 1000，同样达到即阻断；达到上限、分页或时间边界不明、同源读取变化和其他无法核对情况保持 PARTIAL，对账状态不当作第三方独立验收；上限是在缩减历史扫描范围后设定，不代表大仓全史覆盖，原八类统计、半开窗口和历史默认组合的回放保持不变

周报里带来源的跟进建议是编辑判断，不是维护者已经作出的决定，换仓或换周期时不会带走旧点评，人工编辑和自动统计分开，参照 [Orbis Track A 周报模板](https://github.com/lostlight530/orbis-organizations/blob/e2b572e3f8efe09075cd962a23abb152923e5c7b/templates/software-ecosystem/repository-weekly-report.zh-CN.md)

## 复用边界

换一个或两个公开 GitHub 仓库，只改仓库参数，不改查询

默认沿用北京时间周一到周一的统计口径；开放队列是读取时的快照，不能拿来还原历史周末

范围只含当前可读的 Issue 和 PR，不承诺覆盖私有仓、全部历史状态变化或组织内部活动

换仓或换周不会复用旧点评；没有当期可核验材料时，只给数据和已知缺口

## AI 使用策略

项目架构、范围和交付要求由维护者确定，AI 用于实现工具、补充测试和核对样例

运行时不调用模型：AVA 按固定 SQL 统计，核对脚本另读 GitHub REST 的编号和事件时间

周报中的建议与统计分开，逐条回链公开来源；独立复现和正式验收不由 AI 自行认定

两路结果都必须属于既定的八类事件或快照行；未知类别或无效行不能被静默丢弃后判为 MATCH，而应交由现有采集错误处理标记 PARTIAL，保留已取得的数据，不发布完整周统计；这是覆盖完整性约束，不增加新的事件类型，也不意味着已经观察到真实的 reopen 事件

AVA 4.0.7 的 GitHub 源从 Issues 列表投影出 PR，对账路径读取 Pulls 列表；若周内事件与当前快照的编号均一致，唯一区别是新开 PR 的创建时间差 1 秒（同一字段可同时出现在该 PR 的开放快照中，但各来源内部时间必须一致），且两边时间都在同一半开周窗内，则标记 `OPEN_TIME_DIFFERENCE`，周计数可用，秒级时间仍有分歧；产物保留两份原始读数和差异编号，不把它标记为 `MATCH`，也不让有冲突的时间支持编辑判断；编号、跨窗、合并时间或混合差异仍按原规则阻断；若两路周内事件一致、当前开放 PR 编号一致，仅窗外已开放 PR 的创建时间相差 1 秒，则标记 `SNAPSHOT_TIME_DIFFERENCE`，保留队列计数和时间差异，不解释为队列成员变化；若同一差异在窗内则必须与该周新开 PR 证据完全对应；手动输入未来周一仍拒绝，不提前生成未结束周报；上期使用各自周窗的同一例外，仅保留通过对账的周计数；上期原始两路投影和对账状态保存在 `evidence.json` 的 `priorEvidence`，`status.json` 记录 `priorStatus`，周报明确标示上期存在的 1 秒差异；旧归档可能没有新增字段，不能由后来读取补作原始证据

## Package directory map

The package source folder contains [run entrypoint](src/run.mjs), [reporting implementation](src/report.mjs), [fixed query](src/weekly.sql) and [editorial configuration](src/editorial.json). [Tests](test/report.test.mjs) verify bounded behavior, not live source coverage; package metadata and lockfile control version identity. These are active implementation paths and remain free of generated reports or archive documentation. Use `npm test` for offline checks and the explicit run contract for actual acquisition.
