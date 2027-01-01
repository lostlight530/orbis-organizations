# Special Research | 特殊研究

本区域用于固定周期报告之外，由实际问题驱动的有界专题，记录原始观察、固定版本、实际执行、证据边界及研究结论，分别注明所属科研路线，不构成第三条主线

A、B 两轨研究随实际事件与研究问题按需开展；特殊研究不替代 [A 轨](../research/track-a/) 或 [B 轨](../research/track-b/) 的独立记录，也不修改既有周期、样本序列或历史原件

2027 年专题继续采用实际观察日期命名的独立文件（`YYYY-MM-DD-<subject>.md`），按需要关联结构化证据；2026 年专题与原有路径不迁移，后续补充声明实际复核日期，避免将后续读取回填为先前原始观察

## Research navigation | 研究入口

| 专题 / Study | 所属路线 | 内容与证据范围 |
| --- | --- | --- |
| [AntV AVA 2026 年度源码观察｜AI 数据分析实践与新质生产力](2027-01-01-ava-2026-source-observation.md) | A2 | 以 AVA 为主的全年实际源码演进，国内外同期参照，不作排名或产业效益推断 |
| [AntV AVA 2026-12 月度观察与 SDK 边界实证专报](2026-12-30-ava-failure-provenance.md) | A2 | AVA 月度观察、版本实验与 Orbis 实际集成验证 |
| [StepCode 桌面版 × Step-5-Preview：Agent 集群随机实战｜十四仓只读观察](2026-12-31-stepcode-external-observation.md) | A（非周期固定截面） | 外部 Agent 的十四仓观察原报告，保留其时间、来源和证据限制 |
| [Verifying delivery provenance in delegated read-only research｜多智能体只读科研的交付溯源与证据一致性](2027-01-01-read-only-delivery-provenance.md) | B 方法专题 | Orbis 自身子任务的固定来源取得关系与有界交付复核，不新增运行事件编号 |

## Multi-audience reading and reuse | 双受众阅读与复用

面向人类与 AI 的自然阅读保留 Markdown 叙事、研究问题、证据与作者观点；面向 Agent、Bot、程序、离线 SQL 或表格的结构化投影选用 JSONL、CSV 和 JSON Schema，不要求所有研究采用同一种报告结构

| 专题 | JSONL | CSV | JSON Schema | 数据性质 |
| --- | --- | --- | --- | --- |
| AVA 年度 | [Records](2027-01-01-ava-2026-source-records.jsonl) | [Source table](2027-01-01-ava-2026-source-records.csv) | [Schema](2027-01-01-ava-2026-source-records.schema.json) | 有界固定源码身份与观察 |
| AVA 月度 | [Evidence](2026-12-30-ava-evidence.jsonl) | [Metrics](2026-12-30-ava-metrics.csv) | [Schema](2026-12-30-ava-evidence.schema.json) | 原专题公开实验与证据摘要，见正文第9节 |
| 十四仓截面 | [Records](2026-12-31-repository-snapshot.jsonl) | [Inventory](2026-12-31-repository-snapshot.csv) | [Schema](2026-12-31-repository-snapshot.schema.json) | 原报告公开表格的历史投影，不新增采集 |
| 匿名交付方法 | [Fixtures](2027-01-01-delivery-rule-fixtures.jsonl) | [Decision table](2027-01-01-delivery-rule-fixtures.csv) | [Schema](2027-01-01-delivery-rule-fixtures.schema.json) | 合成规则样例，不含真实运行记录 |

These representations have distinct purposes and evidence boundaries. They are not independent observations merely because data are encoded in multiple formats. An illustrative fixture is never counted as an observed event, an existing historical projection is not a new acquisition, and private source artifacts remain outside the public repository.
