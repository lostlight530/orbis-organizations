# 开源仓库周报

给没空逐条翻 Issue 和 PR 的维护者，先看这周有什么变化，再看下一步最值得做什么，需要核对时，统计和判断都能顺着链接回到公开记录

从根目录的 [周报样例](../../WEEKLY.md) 开始，样例是一次本地实跑，不是 GitHub Actions 的远端回执

## 所属科研路线与样本边界

本工具服务于 A2｜仓外仓库观测，按研究问题比较一个或两个公开仓库的可见活动与状态，不自动产生 B 轨运行个案

截至 2026-12-26，当前组合为同维护方下的 Assets Knowhere 与外部仓库 Ling Cookbook，W52 统计窗为北京时间 2026-12-21 00:00 至 2026-12-28 00:00（不含结束），继续按原组合完成该窗口及回执核验；Ling Cookbook 当前观测序列计划在该窗口收尾，下一周期样本再按科研问题确定，既有样本的历史周报与证据继续保留

更换样本时，注明前一窗口、新仓库身份、新基线及适用的时间范围；新仓库有自己的统计序列，不能把不同仓库的数字直接拼接比较增长率；本次架构调整不改变现有默认仓库、周报计划、查询、生成器或历史归档

## 怎么跑

进入 `tools/repository-weekly`，使用 Node 24，运行 `npm ci --ignore-scripts`、`npm test`、`npm run report`

默认取北京时间最近一个已经结束的周一到周一，用 `REPOSITORIES` 指定一个或两个公开仓库，以逗号分隔；用 `WEEK_END` 指定周一截点，例如 `2026-12-07`，结束时间不计入统计

GitHub Actions 配置了北京时间每周一 09:17（01:17 UTC），也可以手动触发

本地运行后打开输出目录里的 `WEEKLY.md`，远端运行则下载 `orbis-weekly` 产物后打开 ZIP 根目录里的 `WEEKLY.md`，再查看同目录 `status.json` 的时间窗和各仓状态

运行不回写仓库，不发布网页，也不会替维护者发评论、指派或关闭任务

## 怎么读运行结果

GitHub 的 Run 结论、产物是否上传、各仓对账结果是三件事；Run 失败时仍可能上传诊断产物，不能拿 ZIP 存在当作统计通过；先核对 GitHub 的触发方式、Run 和 Attempt，再读 `status.json` 和各仓的 `audit.json`；原始回执不可读时，保留已登记的历史结果，另记当前可见性

- 成功归档的例子：[12 月 10 日手动 Run 与首次归档](../../research/track-a/weekly-reports/2026-11-30/README.md)，对应的统计窗是 11 月 30 日至 12 月 7 日，不是运行所在周
- 失败及修正的例子：[A-003 的 12 月 14 日定时回执和后续纠正](../../research/track-a/observations/A-003.md)，原 Run 失败但上传了诊断产物；后来的同窗本地复测与修正合并都不是原 Run 转为成功

**到点但找不到 Run**：先看[定时事件列表](https://api.github.com/repos/lostlight530/orbis-organizations/actions/runs?event=schedule&per_page=100)，再按触发方式、实际运行时间和报告窗口核对；截止时未见对应回执，记 `NOT OBSERVED`，不记为运行失败，也不能断言从未触发；若后来出现回执，另记读取时间、Run 与 Attempt，保留原截点

[W51 公开记录对账](../../research/track-a/weekly-reports/2026-12-14/README.md) 是晚于名义时点的两路 GitHub 数据核对，可复算周内事件；该原始对账本身不是定时产物；[12 月 22 日后续回读](../../research/track-a/weekly-reports/2026-12-14/README.md#dated-follow-up--2026-12-22-asiashanghai--后续回读) 已单独核验原生定时 Run 50750062676 及原始 ZIP；两次观察独立保留，不把手动 Run 或有界对账补作定时回执

## 数字怎么核对

AVA 读取公开仓库，SQL 统计新开、合并和记录关闭，再用 GitHub REST 逐项核对编号与事件时间；两条读取路径都来自 GitHub，缺数据时不报完整周，当前开放队列也不当作历史周末的队列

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

AVA 4.0.7 的 GitHub 源从 Issues 列表投影出 PR，对账路径读取 Pulls 列表；若周内事件与当前快照的编号均一致，唯一区别是新开 PR 的创建时间差 1 秒，且两边时间都在同一半开周窗内，则标记 `OPEN_TIME_DIFFERENCE`，周计数可用，秒级时间仍有分歧；产物保留两份原始读数和差异编号，不把它标记为 `MATCH`，也不让有冲突的时间支持编辑判断；编号、跨窗、合并时间或混合差异仍按原规则阻断；上期使用各自周窗的同一例外，仅保留通过对账的周计数；上期原始两路投影和对账状态保存在 `evidence.json` 的 `priorEvidence`，`status.json` 记录 `priorStatus`，周报明确标示上期存在的 1 秒差异；旧归档可能没有新增字段，不能由后来读取补作原始证据

## 离线复算 | Offline replay

在已有周报证据包的条件下，使用 Python 3.10+ 标准库复算已保管的两路派生记录

```sh
python tools/repository-weekly/src/replay.py INPUT_DIRECTORY --week-end YYYY-MM-DD --repository OWNER/REPO
python -m unittest discover -s tools/repository-weekly/test -p 'test_replay.py'
```

双仓证据包重复传入 `--repository`，明确选择与原证据包相同的观察窗口与仓库

输出独立 JSON 回执，包含原始观测与本次复算时间、输入摘要、逐类对账结果及上期可复算状态，不修改输入，不调用外部服务，不把既有派生记录当作未保留的原始采集材料；缺失或不一致保留阻断状态，旧归档未保存的上期明细不补写

Replay uses retained derived rows only, preserves original observation identity and coverage qualifications, and emits a separate read-only receipt to stdout. A successful row comparison does not establish new observation, collection completeness, or independent scientific acceptance.
