# Special Research | 特殊研究

本区域用于固定周期报告之外，由实际问题驱动的有界专题，记录原始观察、固定版本、实际执行、证据边界及研究结论，分别注明所属科研路线，不构成第三条主线

A、B 两轨研究随实际事件与研究问题按需开展；特殊研究不替代 [A 轨](../research/track-a/) 或 [B 轨](../research/track-b/) 的独立记录，也不修改既有周期、样本序列或历史原件

2027 年专题继续采用实际观察日期命名的独立文件（`YYYY-MM-DD-<subject>.md`），按需要关联结构化证据；2026 年专题与原有路径不迁移，后续补充声明实际复核日期，避免将后续读取回填为先前原始观察

## 按受众进入｜Choose your reading route

四篇专题仍使用原有研究对象、固定证据与归档身份，第一人称导读与研究正文分开，机器可读文件通过统一清单发现

| 专题 | 初次阅读 · 第一人称 | 研究者 · 原正文 |
| --- | --- | --- |
| AVA 年度源码观察 · A2 | [从一份真实数据开始](2027-01-01-ava-2026-source-observation-reader.md) | [年度源码、方法与同期比较](2027-01-01-ava-2026-source-observation.md) |
| AVA 月度及 SDK 边界 · A2 | [从一份统计周报看数据为什么需要核验](2026-12-30-ava-failure-provenance-reader.md) | [月度观察、版本实验与原生运行](2026-12-30-ava-failure-provenance.md) |
| StepCode 十四仓实战 · A | [让另一套 Agent 重新看一遍我的十四个仓库](2026-12-31-stepcode-external-observation-reader.md) | [固定源码截面与外部观察报告](2026-12-31-stepcode-external-observation.md) |
| 多智能体只读交付溯源 · B 方法 | [从一句“已经查过”说起](2027-01-01-read-only-delivery-provenance-reader.md) | [证据关系、核验方法与实际结果](2027-01-01-read-only-delivery-provenance.md) |

## Agent、爬虫与脚本｜Machine discovery and reuse

[统一机器可读专题清单 `audience-manifest.json`](audience-manifest.json) 提供每个专题的稳定 ID、原始研究日期与基线、五类入口、结构化文件角色、行数、关联键和现有 Git blob 标识

- **Agent**：读取对应研究正文与 JSONL，在其语境下理解来源字段、证据角色与适用范围
- **爬虫**：从清单的 `studies` 与 `audience_entrypoints` 发现页面和数据，所有相对路径从本目录解析
- **脚本**：读取 `files` 的 format、rows、record_key 与 schema_path；CSV 与 JSONL 若是同源投影可逐条对账，AVA 月度指标表展开 JSONL 内嵌 metrics，空 sdk_scope 用空字段表达；交付规则 CSV 的 nonempty 空值采用字面 null，布尔值为 true/false

| 专题 | JSONL | CSV | JSON Schema | 记录单位 |
| --- | --- | --- | --- | --- |
| AVA 年度 | [20条记录](2027-01-01-ava-2026-source-records.jsonl) | [20行](2027-01-01-ava-2026-source-records.csv) | [Schema](2027-01-01-ava-2026-source-records.schema.json) | 固定源码观察 |
| AVA 月度 | [8条证据](2026-12-30-ava-evidence.jsonl) | [31行指标](2026-12-30-ava-metrics.csv) | [Schema](2026-12-30-ava-evidence.schema.json) | 证据摘要及其数值投影 |
| 十四仓截面 | [14条记录](2026-12-31-repository-snapshot.jsonl) | [14行](2026-12-31-repository-snapshot.csv) | [Schema](2026-12-31-repository-snapshot.schema.json) | 外部报告的固定历史截面 |
| 只读交付溯源 | [8条样例](2027-01-01-delivery-rule-fixtures.jsonl) | [8行](2027-01-01-delivery-rule-fixtures.csv) | [Schema](2027-01-01-delivery-rule-fixtures.schema.json) | 人工构造的规则样例 |

原有 CSV、JSONL 和 Schema 均保留原件，2027-01-01 此次分层属于阅读与复用组织，结构化统计按各自记录单位解释

The manifest provides stable discovery and data references for the four existing special studies. Each reader entry is separate from the research report; machine consumers can locate the original record roles, data projections and per-record schemas without deriving the scope from prose.
