# AntV AVA 2026｜AI 数据分析实践与新质生产力：国内外开源源码观察

**Research focus:** [AntV AVA](https://github.com/antvis/AVA) · Track A2 · 2026-01-01 to 2027-01-01 (exclusive, Asia/Shanghai) · retrospective source inspection on 2027-01-01

本专题以 AVA 为主要研究对象，以国内外同期具备数据分析执行能力的少量开源软件为背景参照，观察 AI 如何参与数据获取、计算、分析及成果交付，不对项目进行竞争排名，不将软件架构设计或宣传功能当作已落地的实现

## 摘要｜给研究者与实际使用者

AVA 在 2026 年的变化并非单纯增加一次模型调用，而是将自然语言参与的分析逐步转化为可执行查询、多来源数据处理、可复用的分析方法和带来源的报告交付

本研究从实际 Git 固定截面读取代码、源码中的 SQL 模板、执行入口及测试定义，不以下载量、模型参数、宣传内容或架构复杂度推断生产力

**English abstract:** This retrospective follows AVA's implemented data-analysis work throughout 2026: source access, executable queries, semantic descriptions, reusable statistical methods, chart generation and evidence-linked report delivery. DB-GPT, Vanna and PandasAI provide bounded contemporaneous context, not a competitive benchmark. The new-quality productive-forces lens is operationalized through observable data-work capability, potential reduction of repeated analytical labor, and the quality of evidence available for decision-making. Source capabilities are not measurements of economic productivity, deployment or adoption.

## 一、年度起点：2025 年末已有能力，不虚构 2025 年新增

本轮隔离克隆读取的 AVA 可达 Git 历史中，2025 年内未找到提交；以 [2024-08-13 的主线源码](https://github.com/antvis/AVA/tree/41a168b8fbfa1544177d6bdc24be786b00a0d6f0) 作为进入 2026 年的既有基线，另保留 [3.5.0-alpha.9 预览截面](https://github.com/antvis/AVA/tree/8607a45ac6dadbeb2402d11fb0b1e5e3a6f467e0)

3.4.1 中已经能够根据数据与规则推荐图表、检查图表表达，以及识别趋势、相关、异常和变化点；叙事文本也可由数据变量和格式化规则生成

- [Advisor.advise / lint](https://github.com/antvis/AVA/blob/41a168b8fbfa1544177d6bdc24be786b00a0d6f0/packages/ava/src/advisor/advisor.ts)
- [Insight 执行源码](https://github.com/antvis/AVA/tree/41a168b8fbfa1544177d6bdc24be786b00a0d6f0/packages/ava/src/insight)
- [叙事文本生成](https://github.com/antvis/AVA/blob/41a168b8fbfa1544177d6bdc24be786b00a0d6f0/packages/ava/src/ntv/generate/generateTextSpec.ts)

这些是已有技术积累，不计为 2026 年的新代码变化；公开 Git 历史也不能证明不存在任何未公开的 2025 年工作

## 二、2026 年 AVA 的实际任务变化

| 时间节点（北京时间） | 源码所支持的具体工作 | 固定证据 |
| --- | --- | --- |
| 01-29 | CSV 载入、按数据体量在 JavaScript 与 SQLite 之间选择、自然语言生成查询或代码、执行后总结 | [4.0 初始实现](https://github.com/antvis/AVA/blob/ca57028519886571ec6b5e86c85179f0c9c71fe4/packages/ava/src/ava.ts) |
| 06-09 | 4.0 alpha.1 固定截面，早期模型参与的数据分析与可视化实践 | [alpha.1 源码](https://github.com/antvis/AVA/tree/628949da883bef5b857d35cb604e2e2c249c31b0) |
| 09-18 / 09-28 | DuckDB 数据分析、一次或持续会话中的查询执行，CLI 可保留数据集供后续分析 | [DuckDB](https://github.com/antvis/AVA/commit/7b03427bc514b170398dcb44b74a34d5769cfd31) · [会话 CLI](https://github.com/antvis/AVA/commit/8d57aa27414f0481403a9829515ecfd1dd3bb7b9) |
| 10-09 / 10-22 | pandas Python 分析与语义元数据的实际引入，给数据计算提供额外的语义约束 | [Python](https://github.com/antvis/AVA/commit/49a22cd0c9f2ce548d5abee59e078d600ac5e499) · [语义](https://github.com/antvis/AVA/commit/94cac69d43358e26da5a2e3ce38102382189833d) |
| 11-12 | GitHub 数据获取及具有名称的多数据来源联合分析 | [数据来源](https://github.com/antvis/AVA/commit/c736b36a73056d9bf87fbfa1296979dfae326641) · [多源分析](https://github.com/antvis/AVA/commit/2b7fa652e51940ddd4b890a0acc3fa3109c584b4) |
| 12-04 | 六类分析指引与30份 DuckDB SQL 模板作为可复用的分析操作 | [方法新增提交](https://github.com/antvis/AVA/commit/ba816974d4269490729c38229e25faa60f7f76af) |
| 12-16 | 新增报告评测脚本、评分规则和六个数据任务目录，用于独立研究报告产物 | [评测源码](https://github.com/antvis/AVA/tree/a1e869c11feaad5642ce5c3ebb5ccea70e616e05/evals/report-bench) |
| 12-21 | 增加 Langfuse Cloud 来源，并提供分析脚本与 fixture | [来源及实现提交](https://github.com/antvis/AVA/commit/dfd681ca00e249460fd531a3c2754cd9c679e3a9) |
| 12-22 | 4.0.9 固定版本包含21种来源配置、37个方法 Markdown 条目和7份分析指引 | [固定版本](https://github.com/antvis/AVA/tree/38adb4e31a60069c1a1f6d501742c5b22735187f) |
| 12-31 | 末端主干新增等长随访窗口的队列结果分析方法，方法 Markdown 条目为38；该提交晚于4.0.9固定版本 | [末端主干](https://github.com/antvis/AVA/commit/01b29fec18088d3774f644b009300bffbbf2cd1f) |

计数来源是隔离克隆中实际源码、Git 记录及文件名：ai 主线2026年第一父提交206个，4.0.0 至4.0.9共10个正式版本 Tag；Tag 所指提交时间不冒充包发布时间，方法 Markdown 条目不直接等同于独立算法、测试或已发生的分析任务

### 例一：经营分析不是生成一个看起来正确的数字

[投入产出效率 SQL](https://github.com/antvis/AVA/blob/v4.0.9/skills/ava/references/methods/opportunity/input-output-efficiency.md) 对同一货币与归因周期下的分组数据计算回报，共有收入、支出及其他成本；其他成本未知时仍可在条件满足时保留 ROAS，但将利润及 ROI 留空

[变化贡献 SQL](https://github.com/antvis/AVA/blob/v4.0.9/skills/ava/references/methods/contribution/change-contribution.md) 对两个不重叠时间段的可加总量分组求差，并通过总量对账约束解释，净变化为零时不能随意计算贡献份额

这两个具体实现对应经营复盘、预算利用和数据分析的实际工作，但源代码存在不代表某个企业已经采用或者实现了确定的成本节约

### 例二：业务数据与科研数据进入同一可计算工作

[来源配置](https://github.com/antvis/AVA/blob/v4.0.9/src/contracts/source/index.ts) 的21种配置包含本地 CSV、JSON、Excel、Parquet、企业数据库、在线协作数据及公开软件开发活动等类型，类型定义与实际加载器必须对应检查，不将其当作21个已验证生产环境

[AVA 查询入口](https://github.com/antvis/AVA/blob/v4.0.9/src/ava.ts) 将自然语言翻译、确定性查询和图表输出分别提供为可调用操作，因此科研使用者也可以选择自己编写 SQL，而不依赖模型来决定每一个数值

### 例三：分析结果需要交付证据，而非只有一个图表

[报告证据脚本](https://github.com/antvis/AVA/blob/v4.0.9/skills/ava/scripts/evidence.mjs) 保存 SQL、数据集标识、可选来源及快照标识、结果与查询时间，并建立内容关联的查询 ID；后续依据查询记录解析报告主张及截断等状态

末端新增的 [队列随访测试定义](https://github.com/antvis/AVA/blob/01b29fec18088d3774f644b009300bffbbf2cd1f/__tests__/skill-outcomes.test.ts) 明确区分完整随访、零结果及未完成随访，不将缺乏完整观察期的结果强行计算为零；测试源码说明设计了哪些可检验条件，本轮没有重新执行这些上游测试

## 三、国内外同期同类实践：不做竞争比较

按数据获取、计算及交付这几类具体任务选择参照，不比较模型得分、商业能力、软件规模或价值高低

| 项目 | 可见的实际源码工作 | 时间身份及边界 |
| --- | --- | --- |
| AVA（主要对象） | 数据来源、固定 SQL、分析方法及查询证据与报告绑定 | 2026全年主线观察与12月固定版 |
| [DB-GPT](https://github.com/eosphoros-ai/DB-GPT)（国内开源社区） | [Excel SQL 与展示](https://github.com/eosphoros-ai/DB-GPT/blob/4f9e9602ab00f1551fcdac23c56abb7146d81ff1/packages/dbgpt-app/src/dbgpt_app/scene/chat_data/chat_excel/excel_analyze/chat.py)、[报告证据清单](https://github.com/eosphoros-ai/DB-GPT/blob/4f9e9602ab00f1551fcdac23c56abb7146d81ff1/packages/dbgpt-app/src/dbgpt_app/openapi/api_v1/tools/report_evidence.py)、[看板查询校验](https://github.com/eosphoros-ai/DB-GPT/blob/4f9e9602ab00f1551fcdac23c56abb7146d81ff1/packages/dbgpt-app/src/dbgpt_app/openapi/api_v1/dashboard/query_executor.py) | [10月20日结构化报告增量](https://github.com/eosphoros-ai/DB-GPT/commit/50bb99970d4d910c11aefdccbaaddadc6796849f)；末端源码2026-12-31，只按所选代码判断 |
| [Vanna](https://github.com/vanna-ai/vanna)（国际开源项目） | [SQL 执行与 DataFrame / CSV](https://github.com/vanna-ai/vanna/blob/365d0617c1a4567ffee1b19b40c27feb4206bfcf/src/vanna/tools/run_sql.py)、[Plotly 可视化](https://github.com/vanna-ai/vanna/blob/365d0617c1a4567ffee1b19b40c27feb4206bfcf/src/vanna/tools/visualize_data.py) | 2026-02-02固定截面；2025-11-20至该截面所选两工具文件无变化，不写为当年新增 |
| [PandasAI](https://github.com/sinaptik-ai/pandas-ai)（国际开源项目） | [生成并执行分析代码、SQL调用](https://github.com/sinaptik-ai/pandas-ai/blob/bbbb771d31062d81f6fa19bafb40620d5cbe48f4/pandasai/agent/base.py)、[图表结果保存](https://github.com/sinaptik-ai/pandas-ai/blob/bbbb771d31062d81f6fa19bafb40620d5cbe48f4/pandasai/core/response/chart.py) | 2025-10-28已有能力，克隆时所读主线无2026新增提交，仅作同期既存技术背景 |

这些项目各自服务不同任务，对照的意义是观察数据分析工作中已出现的共同可执行实践，而不是把不同范围的软件排列成竞争榜单

## 四、AI 与新质生产力：从源码到可检验的研究问题

| 研究维度 | 实际软件能力如何支持 | 后续应取得什么证据 |
| --- | --- | --- |
| 数据要素利用 | 多来源接入、语义及字段类型、跨表查询 | 可用数据比例、接入耗时、失败及空值、同一口径的覆盖 |
| 分析劳动复用 | 统计 SQL 模板、可反复执行的查询、分析脚本 | 对同一任务的人工工作量、完成时间和重复执行成本 |
| 决策质量与成果交付 | 结果计算、图表、证据绑定、复核与未完成状态 | 正确性、可追溯覆盖、不完整结论、复核时间 |

面向新质生产力的研究不应将 AI 的存在直接写成劳动生产率提升，真正值得进一步研究的是数据获取、分析计算及科研交付能否在保持正确性与完整性的条件下减少重复劳动、扩大可用数据范围并形成可复核成果

本专题只建立源码能够支持的能力观察和未来测量问题，不产生企业应用、宏观经济效益、实际劳动替代率或因果结论

## 五、双受众与离线复用｜Human and machine audiences

自然语言研究叙事面向人类研究者、数据工作者和使用自然语言的 AI，机器不必从每段叙述猜测时间和证据身份

- [源码观察记录 JSONL](2027-01-01-ava-2026-source-records.jsonl)：固定项目、时间、源码链接、研究角色及实际观察和限制
- [源码时间与证据投影 CSV](2027-01-01-ava-2026-source-records.csv)：同一批记录的平面表格，可按阶段与项目查询
- [记录结构 JSON Schema](2027-01-01-ava-2026-source-records.schema.json)：字段与类别约束，不评价主张真值

CSV 与 JSONL 共同来自本文观察，不是不同运行证据或新的实验样本，日期标签指源提交日或研究窗口边界，版本归属与发布日期分别处理；使用者可用 Python、SQL、表格工具或 AVA 处理公开结构化材料；来源链接是观察依据，未独立重复运行上游产品，也不要求模型或外部服务凭据才能阅读记录

2027-01-01 实际离线复用：在仓库固定 AVA 4.0.7 依赖下分别加载 CSV 和 JSONL，用相同 SQL 按 project、role 汇总，两个结果完全相同，共20条记录，其中 AVA 16条（包括1条窗口前基线），国内外背景参照4条；Python 对每条记录与 CSV 字段逐项核对并通过 JSON Schema 校验；本轮查询阶段拦截 HTTP 入口，网络请求尝试为0，不调用模型；这是公开材料的格式复用验证，不是对任何上游产品的新运行实验

本轮是公开固定源码的只读回顾，不是 2026 年 12 月具体 SDK 失败溯源实验的重跑或替代；原有 [12月实证专报](2026-12-30-ava-failure-provenance.md) 保留自身时间、实验对象及验收口径

**归属：** Track A2 的独立问题驱动专题，不改变 Orbis 定期样本、研究轨道或任务数量
