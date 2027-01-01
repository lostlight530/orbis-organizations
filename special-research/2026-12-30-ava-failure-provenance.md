# AntV AVA 2026-12 月度观察与 SDK 边界实证专报

## 2027-01-01 分受众入口 | Audience navigation

- 零基础：[从一份统计周报看数据为什么需要核验](2026-12-30-ava-failure-provenance-reader.md)
- 研究者：本文第2节、第4至5节、第8节分别提供固定源码、实测、修正和复核范围
- Agent：[JSONL证据](2026-12-30-ava-evidence.jsonl) 结合 `report_section`、`status`、`qualification` 与正文阅读，`source_url` 定位公开依据
- 爬虫：[专题清单](audience-manifest.json) 按专题 ID 发现正文、读物及数据文件
- 脚本：[JSON Schema](2026-12-30-ava-evidence.schema.json) 校验8条证据；[CSV](2026-12-30-ava-metrics.csv) 31条数值按 `record_id` 对接 JSONL 的 `id`

**研究对象：** [antvis/AVA](https://github.com/antvis/AVA)（外部开源项目）　|　**科研路线：** Track A2（软件生态演化）　|　**类型：** 特殊研究

**观察区间：** 2026年12月1日至12月30日（北京时间）；生态观察集实际截止12月30日12:20，后续实验与运行回执分别注明实际发生时间，不表示12月自然月已经结算

**固定源码：** [AVA ai 1a7b925e](https://github.com/antvis/AVA/tree/1a7b925e636c8a08ea6a444792440b6966f9df2c) · [Orbis a988e81](https://github.com/lostlight530/orbis-organizations/tree/a988e81ac0531e5cb9a6ba2353177f17d3579f5a) · [Orbis 修正 #68](https://github.com/lostlight530/orbis-organizations/pull/68)

## 摘要

本报告研究 AVA 在真实数据分析工作流中的来源完整性、失败恢复及结果呈现边界，结合 12 月的公开演进记录、早期气旋资料分析实践，以及 Orbis 的真实 GitHub 数据源集成

主要发现如下：

- **认识演进：** 从真实数据分析工具的初印象，到以数据接入、确定性分析、可视化与报告、外部集成为四个能力区域的理解；优先强化已有能力与开箱体验，分析证据贯穿各区域
- **上游演进：** AVA 逐步引入查询证据标识、报告预检、确定性评分与盲评；部分加载成功是已实现且经过测试的设计语义
- **版本实验：** 4.0.6–4.0.9 在 Linux 与 Windows 隔离环境完成对照，937 个指定字段及记录一致；部分表失败、恢复过程和查询截断后进入图表产生的证据边界值得继续研究
- **真实集成：** Orbis 两轮 Windows 实网观察中，AVA 主轨成功，独立 REST 对账因 18 秒响应体截止而中断，均保留 PARTIAL；Orbis #68 修正后，GitHub 原生定点运行完成双路核对（MATCH）

本文分别采用公开源码及 PR/Issue、历史交付、实际隔离实验与原生运行回执四类依据；原始观测资料及实验结果的保管范围见文末

## 1. 研究动机与历史实践

长期科研软件工程中的问题往往不是能否生成一个看似合理的数字或图表，而是当数据缺失、选择粒度变化、来源版本不同或者执行被中断时，系统能否给出正确的边界，并允许后来者逐项核对

我近半年接触企业级数据计算与开发治理产品，参与不同阶段的产品测试和体验反馈，包括云原生大数据计算 [MaxCompute](https://help.aliyun.com/zh/maxcompute/user-guide/what-is-maxcompute)、数据开发治理平台 [DataWorks](https://help.aliyun.com/zh/dataworks/user-guide/functions-and-features) 与 [Data Agent](https://www.aliyun.com/product/dataworks/dataagent)

这些产品体验和我长期开展的科研软件工程实践共同构成了选择数据可靠性研究方向的背景

### 1.1 项目历史与初次接触时的印象

作为外部使用者，我认为 AVA 值得关注的一点，是它属于国内具有较长公开开发历史的可视分析项目；2020 年 1 月的 [AVA #6](https://github.com/antvis/AVA/issues/6) 已有框架接入交流，2020 年 5 月的 [AVA #64](https://github.com/antvis/AVA/issues/64) 则记录了自动图表推荐、数据集洞察识别等早期研究目标，至本次 2026 年 12 月观察，公开记录所跨越的时间已接近七年

这段历史使我更倾向于观察已有技术积累怎样在当前版本被延续、复用和完善，而不是只以最新的 AI 能力、仓库热度或宣传定位来评价项目；项目历史较长不意味着它在国内同类项目中最早、领先或已经解决了所有实际问题

12 月初，我首先把 AVA 理解为面向实际数据的分析工具，而不仅是自然语言生成图表的入口；当时真正吸引我的，是能否把已有数据放进一个可执行的分析过程，再回到原始资料验证计算结果

从 [#1132 的早期研究设想](https://github.com/antvis/AVA/issues/1132#issuecomment-7306554404) 到 [#1141 的实际数据交付](https://github.com/antvis/AVA/pull/1141)，最初的兴趣已经集中在数据分析与真实研究场景的结合：一个工具既可以服务于已有的知识数据，也可以服务于具有时间、地理位置与观测约束的资料；同一份分析应能容纳独立复算与证据核对

这里的初印象是根据早期公开讨论与使用记录回顾形成的，不是当时对整个 AVA 源码的完整架构判断

### 1.2 历史实践

在 AVA 生态内也有真实、不同阶段的使用经历：

| 时间与入口 | 实际研究内容 | 证据边界 |
| --- | --- | --- |
| 12月1日 [#1132 原始讨论](https://github.com/antvis/AVA/issues/1132#issuecomment-7306554404) | 提出以既有 SQLite 知识实体与关系研究 Agent 记忆衰减、检索及利用，关注数据分析与独立复算结合 | 研究设想与公开交流，不将邀请视为已实施 |
| 12月1日提交、17日合并 [#1141](https://github.com/antvis/AVA/pull/1141) | 以真实历史全球热带气旋预测资料进行数据整理、SQL 分析、位置误差及证据覆盖验证 | 合并分支为 oss-camp2026，不等于正式 ai 分支实施 |
| 12月10日 [#1131 交付](https://github.com/antvis/AVA/issues/1131#issuecomment-7584510915) | 两个公开仓库的真实 AVA 数据源、SQL、独立 GitHub REST 对账、自动报告及原始产物归档 | 运行、编辑判断、科研验收分别评价 |

[#1141](https://github.com/antvis/AVA/pull/1141) 的公开交付材料记录18天、182份来源归档、11张表、875条数据记录、7项SQL查询、98项独立球面距离计算核查及 AVA 4.0.5 Windows 运行时11项CLI检查

以上为既有公开交付记录，本专题引用其历史实践

这个历史案例体现了为什么关心来源和完整性：预测发布时间、有效时间、目标窗口以及同期验证依据是不同字段，缺失不能转成零，来源恢复与历史纠正必须分别保留；这类经验转化为软件仓库观测中的事件时间、窗口、成员身份及证据资格问题

12月10日 Orbis 的正式手动运行 [48529137320](https://github.com/lostlight530/orbis-organizations/actions/runs/48529137320) 以 Assets Knowhere 和 Ling Cookbook 为对象，[原始周报](https://github.com/lostlight530/orbis-organizations/blob/d8540d7dae355a3bb942f15883aeb85e7ffd3e60/research/track-a/weekly-reports/2026-11-30/WEEKLY.md) 与[归档说明](https://github.com/lostlight530/orbis-organizations/blob/d8540d7dae355a3bb942f15883aeb85e7ffd3e60/research/track-a/weekly-reports/2026-11-30/README.md) 保留两路对账结果

周报由 AVA 真实计算与独立 REST 复核组成，后续研究保留实际失败与边界纠正

**主问题：** 当 AVA 作为数据分析组件进入真实下游工作流，数据来源完整性、传输失败与恢复、查询截断、呈现和最终验收能否衔接？当其中一个阶段成功，后续调用方是否有充分证据判断完整性边界？

### 1.3 一个月后对 AVA 的理解

经过 12 月的实际使用、版本更替、源码观察与失败复现，我对 AVA 的认识不再局限于某个分析入口，而是逐渐落实到了数据接入、计算与分析、图表表达以及 Agent 如何消费这些能力的关系

早期的真实资料分析让我看到确定性计算的价值；12 月 10 日的仓库周报实践进一步确认 AVA 可以作为独立于模型的组件嵌入已有软件，而 12 月下旬的架构演进与跨环境测试让我看到，能够生成结果和能够给出可信、可解释的结果之间，还需要区分数据完整性与执行过程的证据

我对 Data Provenance、Failure Provenance、Data Integrity 和 End-to-End Verification 的兴趣，正是在这个过程中逐渐聚焦到一个具体问题：数据源、计算、呈现及 Agent 集成之间，如何保留真实的执行与来源边界

人工智能集成是有价值的扩展能力；数据接入与确定性计算应能够独立运行和核对，而可视化与报告可以选择确定性方式、AI 辅助方式或结合两者；最终目标是在已有能力上实现可靠、安全、易用及真正可迁移复用的开箱体验

## 2. AVA 的月度架构演进

### 2.1 原始观察范围

本专题的主体仅为 antvis/AVA，观察窗口为 12 月 1 日至 12 月 30 日；原始 AVA 观察资料包含 198 项 PR 和 38 项 Issue，部分早于 12 月的记录作为历史参照

以下分主题追溯 AVA 项目的公开源码、PR 与 Issue，不以该观察集推算全仓贡献量、合并率或采用效果

### 2.2 框架、数据上下文与确定性分析

[AVA #969](https://github.com/antvis/AVA/issues/969) 与 [#997](https://github.com/antvis/AVA/issues/997) 提供第四代框架定位及可信分析原语的设计背景

#997 的固定代码基线为03fb8278943c0b327396ee2c35a13bf4c0b9c26d，提出来源依据随结果返回、受约束指标计算、图表文字绑定同一结果、确定性执行与模型解耦、由宿主承担存储及发布责任

这是明确的设计提案，关闭状态不能证明全部能力已实施

12月 [#1139](https://github.com/antvis/AVA/issues/1139)、[#1140](https://github.com/antvis/AVA/issues/1140) 将问题扩展到企业数据发现、动态上下文与分析经验复用

[#1155](https://github.com/antvis/AVA/pull/1155) 于12月7日实际合入 ai 分支的 SeekDB 数据源，PR 自述以 SeekDB V1.4.1 实库核验读取、筛选、跨源连接及统计，同时保留连接及统计超时限制

本项交付范围为 SeekDB 连接器

AVA [#1212](https://github.com/antvis/AVA/pull/1212) 是七数据源整合方案，截止后回查仍为开放状态；[#1161](https://github.com/antvis/AVA/pull/1161) 是 Figma 连接器

### 2.3 分析知识、查询证据与报告构建

[#1146](https://github.com/antvis/AVA/issues/1146) 提出将分析方法组织为可执行、可组合、可评价的知识

[#1170](https://github.com/antvis/AVA/pull/1170) 于12月16日合并，PR描述6个 playbook、30个方法、SQL取证、统计对账和报告重建；同日后续 [#1171](https://github.com/antvis/AVA/pull/1171) 描述7个 playbook、37份方法指南

不同阶段的数量不能直接混称为当前固定能力

[固定 evidence.mjs](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/skills/ava/scripts/evidence.mjs#L18-L31) 的查询证据标识为 `q_<sha256>`，校验要求标识与序列化正文摘要一致；[写入及快照核对](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/skills/ava/scripts/evidence.mjs#L117-L197) 又记录来源标识、快照及混合快照约束；[报告预检](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/skills/ava/scripts/report/preflight.mjs#L99-L152) 核查证据主张是否出现在报告以及计数比例是否正确

这是实际证据闭环工程，不是单纯增加自然语言输出

哈希验证建立的是正文完整性，本身不能验证外部来源或科学结论

SQL运行成功、报告结构存在、依据满足合同是不同判断

### 2.4 确定性评分与盲评

[#1174](https://github.com/antvis/AVA/pull/1174) 于12月16日合并，提供6项数据分析任务、Harbor 与 Ant-Harbor 运行选择、多模态匿名盲评及 Rubric 1.0 评分框架

以下为公开 PR 与固定源码所记录的评测实现

- [common.py](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/evals/report-bench/scripts/common.py) 对文件求 SHA-256，以临时文件替换方式持久化结果
- [scoring.py](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/evals/report-bench/scripts/scoring.py#L35-L81) 使用原生 Python Fraction 计算权重和得分，区分裁判的等级判断与确定性分数计算
- [test_unknown_and_missing_are_different](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/evals/report-bench/tests/test_benchmark.py#L44-L54) 将 Unverifiable（等级为空）与 Missing（等级为0）分别评价
- [anonymize.py](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/evals/report-bench/scripts/anonymize.py#L42-L54) 对盲评目录报告摘要及文件指纹进行核对

这些机制与本研究关注的证据质量相关；无法核验和明确缺失有不同含义，不应把不可访问的证据自动当成缺失或者完整验收；盲评文件完整性也不能替代科学评价

### 2.5 图表与数据绑定的两种研发方向

[#1195](https://github.com/antvis/AVA/issues/1195) 讨论图表生成数据处理面临的规模与真实性问题

开放PR [#1200](https://github.com/antvis/AVA/pull/1200) 提议由模型生成图表声明、transform 和 encode，在本地执行数据转换；PR自述 GLM-5.1 的45题3轮对照由87/135到130/135，是作者特定实验结果，不是本次研究的测试

另一开放PR [#1219](https://github.com/antvis/AVA/pull/1219) 调整30种方法的原生图表配置、字段映射、数据粒度、分面边界和格式约束

两项均处于开放 PR 阶段

本专题不复测模型评分，而考察当源数据缺表或查询截断时，图表的可生成性是否被误当作数据完整

### 2.6 Windows、数据类型与接口错误治理

- [#1193](https://github.com/antvis/AVA/pull/1193) 支持明确指定 CLI 入口、处理 Windows 与中断恢复，PR自述的Windows路径及会话回收使用模拟验证，实机和送审包仍待核验
- [#1194](https://github.com/antvis/AVA/pull/1194) 将内联CSV交给DuckDB解析，回归验证 VARCHAR 标识001与1仍为不同编号，涉及键身份而不只是显示
- [#1204](https://github.com/antvis/AVA/pull/1204) 仅去除文件或标准输入JSON开头的单个 UTF-8 BOM，保留字符串内 U+FEFF，畸形输入仍报错，PR报告102项CLI测试通过

上述三个PR均已合并

[#1199](https://github.com/antvis/AVA/pull/1199) 另涉及工作流边界调整，公开可见代码是观测对象，不扩大到未验证的内部权限配置

### 2.7 我对 AVA 架构与产品方向的理解

结合一个月的观察和实际使用，我认为更值得优先考虑的是 AVA 项目已有能力的可靠、安全、易用和可复用，而不是过度框架化或将所有使用方式统一到某一种 Agent 实现

下面是我的个人理解与研究建议，依据实际观察区分四个能力区域，并非 AVA 官方架构图或新的开发框架

| 能力区域 | 已有能力与观察 | 我认为值得优先关注的方向 |
| --- | --- | --- |
| 数据接入与治理 | 连接器、GitHub 数据源、本地 CSV/JSON、表选择、类型与来源快照 | 既有数据入口的完整性、数据类型及连接失败语义，明确访问范围和权限，能够安全地用于真实数据 |
| 确定性处理与分析 | DuckDB、SQL、统计分析、方法指南、查询证据与报告预检 | 使分析流程可追溯、可控制、可迁移和可复用，能够在相同输入及合同下独立复算 |
| 可视化与报告 | visualize/viz、图表配置、查询记录、报告生成与评测 | 保留纯确定性、AI 辅助和二者协作的选择，使图表、文字和原始分析结果之间的关系可核对 |
| AI 与外部系统集成 | 自然语言分析、SDK、CLI、Skills 与已有连接器演进 | 优先复用现有能力，按实际需求考虑 MCP、Skills、插件及已有连接器的迁移适配，降低接入与使用成本 |

这四个区域不需要分别构建新框架，也不需要为了追求形式上的完整而增加不必要的依赖、服务或运行时

**可靠与安全首先服务于真实使用**

确定性分析的价值不只是获得一个相同数值，而是让数据从接入、查询、转换到分析结论形成可以追踪的过程；失败发生在哪一步、结果是否完整、恢复后是否仍然能够使用，以及结果所依据的来源范围，都应是实际流程中可以获得的信息

例如，HTTP 200 响应头到达而响应体尚未完整读取，与 SQL 已经完成但输出发生截断，是两个不同的状态；前者涉及源覆盖资格，后者涉及结果使用范围；当一次失败通过重试恢复时，最终计算仍可以有效，同时能够保留必要的过程证据

我不主张为此另建完整的审计平台，优先考虑在已有查询证据、快照、错误表达、返回合同及现有测试的基础上按需补齐，避免敏感数据、凭证及不必要的原始内容进入诊断结果

**可视化和报告应保留不同实现方式**

给定确定性分析结果，可以直接使用固定图表声明和报告结构，也可以让 AI 基于这些结果生成解释或图表配置，还可以将两者结合；这是面向不同任务和既有软件环境的选择关系，不是要求所有图表、报告必须使用或者必须排除 AI

无论采用哪一种方式，实际数据范围、计算依据和呈现内容之间的关系都应保持清晰；当模型参与时，它适合承担解释、配置建议和交互，不应以合理的语言或视觉表现替代未获得的证据

**外部集成与开箱即用**

AVA 已有 SDK、CLI 和 [Agent Skill](https://ava.antv.vision/zh/documentation/agent-skill/) 的使用入口，[官网](https://ava.antv.vision/zh/) 也展示了 AVA 相关 MCP 社区集成；我认为可优先围绕现有能力考虑 MCP、Skills、插件和连接器的迁移适配，而不要求 AVA 重新构建一套完整通用 Agent 框架

[官方快速开始](https://ava.antv.vision/zh/documentation/quickstart/) 和 Agent Skill 文档已提供入门路径；我认为更值得持续完善的是实践中的开箱即用体验：安装后能从已知输入完成基础分析、输出图表或报告，并理解实际结果与错误；需要接入外部数据源时，再按其真实认证与配置要求进行适配，需要使用 AI 时再选择相应的模型和运行环境

本次研究已有的本地 CSV/JSON 与 SQL 试验，以及 Orbis 使用 AVA 的工程案例，提供了无需模型调用的实际入口；这些能力既可以独立使用，也可以集成到已有软件及 Agent 工作流中

这里描述的是我希望继续观察的产品方向：强化已有组件、简化迁移复用过程；官方文档中已有的入口与未来适配建议应分别理解，开箱即用也不意味着所有远端数据源都无需配置或授权

## 3. 实际版本验证与插件集成

| 版本 | 验证关系 |
| --- | --- |
| 4.0.5 | 12月初 #1141 的真实气旋资料 Windows 案例，该项PR记录实际使用与验证 |
| 4.0.6 | 12月2日发布，本次隔离对照旧基线 |
| 4.0.7 | 12月8日发布，Orbis正式锁定依赖，周期报告及隔离验证 |
| 4.0.8 | 12月17日发布，参与12月30日四版本实测 |
| 4.0.9 | 12月22日发布，12月27日及30日隔离验证，用户 Windows 实网诊断 |

12月27日已有4.0.7/4.0.9的云端隔离比较，原21项测试各通过；4.0.9新增9组离线端到端均通过，分别验证正常对账、1秒时间差、2秒时间差、跨周窗口、编号不一致、开放队列差异、未建仓、403及缺页

真实网络尝试在Orbis仓库元数据阶段返回403，尚未进入AVA源加载，不能定性为4.0.9故障

同日使用真实4.0.9 SDK 测试本地CSV、内联CSV、JSON、schema/profile及SQL，三种输入聚合一致，A组25（2条）、B组7（1条），应用层禁网记录无JS网络请求尝试

显式图表配置可生成HTML，但默认引入外部CDN，未验证离线浏览器实际渲染；自然语言分析未调用模型

以上是保留的早期执行记录，不与12月30日矩阵混称

上游自己也做过真实GitHub源测试：[AVA #1157](https://github.com/antvis/AVA/pull/1157) 12月7日合并，明确显式选择表及部分端点成功语义，并报告958项本地测试、2项CLI端到端测试以及 AVA/G2 仓库实网读取核验；[#1158](https://github.com/antvis/AVA/pull/1158) 同日报告34项Loader测试，以及Node20/22部分加载验证

两项记录均早于 12 月 10 日的交付，部分加载语义已有上游测试覆盖

上述 AVA/G2 实网核验由上游报告；本项目的已核验实网目标与结果见第 5 节

Orbis 的[固定 runner](https://github.com/lostlight530/orbis-organizations/blob/a988e81ac0531e5cb9a6ba2353177f17d3579f5a/tools/repository-weekly/src/run.mjs) 采用 AVA 封装内存 DuckDB、GitHub Issues API 活动投影与固定 SQL，不调用 analyze、recommend 或模型图表生成；独立读取 Pulls 和 Issues 核对编号、事件时间、分页和采集边界

既有Python/SQLite原生科研软件不需要因此被替换

插件式集成的价值在于真实计算组件可复用，而不是要求下游采用上游整个AI系统

[Orbis #54](https://github.com/lostlight530/orbis-organizations/pull/54) 针对时间投影差异显式区分对账状态

真实空、覆盖缺口、源失败、同一窗口的一秒级创建时间差异及真正跨窗不一致须分别判断；开放队列是读取时快照，不是历史周末队列

## 4. 跨环境失败溯源实验（12 月 30 日）

固定源码 a988e81，正式依赖4.0.7不升级；4.0.6–4.0.9分别使用精确锁文件

[AVA 4.0.9分支源码](https://github.com/antvis/AVA/tree/1a7b925e636c8a08ea6a444792440b6966f9df2c) 与发布包分别固定

两轮云端 Node 24.24.0 / Linux x64 及一轮用户本地 Node 24.21.0 / Windows x64 矩阵使用真实SDK、DuckDB及受控HTTP响应

安装需要npm网络，运行阶段应用层拦截其他JS HTTP入口，不声称操作系统级网络隔离；不读取真实GitHub数据，不调用模型

| 每轮完整矩阵 | 数量 |
| --- | ---: |
| 已有34项原生比较器测试跨四版本执行 | 136 |
| SDK分组 | 71 |
| 独立本地补充 | 4 |
| 传输故障 | 12 |
| 原生生成器端到端 | 44 |

首次挂起请求夹具退出码13是测试过程缺少保活计时器，修正夹具后重新执行真实 AbortSignal 超时，不计为AVA缺陷

收到 Windows 原始结果后，本次研究重新解析固定云端基准并比较 937 个字段与记录，零差异：469项SDK字段、32项local、36项transport、176项生成器摘要字段、220项原始生成器字段、4份版本摘要对应记录

原比较器直接覆盖67组SDK源加载测试，另外四组综合SQL/图表操作有原始结果

重复执行非独立样本，零差异不表示所有日志逐字节相等，也不代表独立第三方科研验收

### 4.1 失败与成功语义的边界

| 条件 | 4.0.6 | 4.0.7–4.0.9 |
| --- | --- | --- |
| 活动端点持续403 | 源拒绝 | 单独活动选表均失败，源拒绝 |
| 活动403，元数据成功，混合选表 | 显式选表不兼容 | source成功，仅注册成功表，依赖缺失活动表的SQL失败 |
| 元数据403，活动成功，混合选表 | 显式选表不兼容 | 活动表可查询，整体请求范围并未查全 |
| 503或断流后恢复 | 成功事件不附原失败尝试 | 同左 |
| 本地CSV读取失败与重新加载 | 拒绝使用旧状态，重新加载恢复 | 同左 |
| 截断SQL结果送入独立图表配置 | HTML生成，未自动继承截断边界 | 同左 |
| Orbis当前原生生成器 | 11场景PARTIAL，tables选项不兼容 | 健康、双空、恢复MATCH；编号/覆盖不一致与端点失败PARTIAL；1秒、2秒差异分别判断 |

[GitHub loader](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/src/duckdb/loaders/github.ts#L145-L175) 明确允许注册成功端点的完整表；[其原生测试](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/__tests__/duckdb/loaders/github.test.ts#L504-L555) 指定后续分页失败时不注册不完整表，全部选择失败才整体报错

这是有意设计的部分成功语义

研究问题是成功事件是否足以提供请求范围、执行范围及未完成范围给下游，source resolve不能替代全部数据完整性验收

[GitHubClient](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/src/duckdb/loaders/github/client.ts#L122-L192) 有重试和截止处理，[错误序列化](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/src/util/error.ts#L1-L9) 与成功事件的诊断覆盖不同

恢复503时固定夹具HTTP轨迹8条、宿主audit.trace 5条，健康时7条对5条

这是两个轨迹的可见边界，不是实网调用次数

恢复成功和是否曾发生失败是两个问题

[查询结果](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/src/util/result.ts#L74-L80) 已能标记 truncated、truncatedBy及完整行数，[查询合同](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/src/contracts/query.ts) 约束其结构

实验并非证明SQL没有截断标识，而是证明截断结果的数据另行进入 [viz/visualize接口](https://github.com/antvis/AVA/blob/1a7b925e636c8a08ea6a444792440b6966f9df2c/src/ava.ts#L368-L387) 时，独立生成的HTML不自动继承该来源状态

图表生成成功不等于输入完整

### 4.2 宿主验收边界

对账不以总量相同为唯一条件，两侧必须覆盖且确认为空才是MATCH；一侧空而另一侧存在成员时保持PARTIAL，真实跨窗不一致阻断完整统计

相关固定实现与测试见 [report.mjs](https://github.com/lostlight530/orbis-organizations/blob/a988e81ac0531e5cb9a6ba2353177f17d3579f5a/tools/repository-weekly/src/report.mjs)、[report.test.mjs](https://github.com/lostlight530/orbis-organizations/blob/a988e81ac0531e5cb9a6ba2353177f17d3579f5a/tools/repository-weekly/test/report.test.mjs)

## 5. Windows 实网观察、实际修正与原生验证

选取 Orbis 仓库的 W52（北京时间2026-12-21 00:00至12-28 00:00，右端不含）作为宿主集成定点诊断，12月30日才实际采集，采用 AVA 4.0.9

不替代原有双仓周报，不修改正式A2样本

| 原始回执 | 场景 | 结果 |
| --- | --- | --- |
| weekly-mpQrYi / weekly-SD6JCI | 断网控制2轮 | 元数据fetch failed，PARTIAL |
| weekly-CFIdpF | 实网1 | AVA 主轨47个PR、45候选事件，Pulls HTTP 200响应头后18.004秒读取中断，PARTIAL |
| weekly-T1QYOi | 实网2 | 相同47个PR与45候选事件，18.011秒读取中断，PARTIAL |

两次实网候选事件数组一致：23新开、22合并，两路未完成对账；四次均拒绝发布完整周报

提供的单端点探针摘要报告1,266,997字节、45.471275秒、首字节1.870062秒；无单独原始终端探针回执，不据单一摘要外推所有网络必定超时

该实网问题属于Orbis独立REST复核轨，不是AVA主轨失败

[Orbis #68](https://github.com/lostlight530/orbis-organizations/pull/68) 将较重Pulls响应预算从18秒调至有界60秒，其他端点仍18秒，新增失败阶段与超时预算审计字段，保留分页、覆盖上限、双路对账门禁、4.0.7依赖和Workflow

使用实际正式依赖4.0.7通过35/35单测，11/11旧生成器工况状态、退出码、轨迹数量和计数一致

20.5秒真实计时受控响应体对照中，原版18.024秒 PARTIAL、退出1，候选20.505秒完成响应并核对 MATCH、退出0；超过新截止仍拒绝不完整结果

这是受控传输复现，而非实网网络吞吐测试

Orbis 仓库维护者随后合并至 [f9c083a](https://github.com/lostlight530/orbis-organizations/commit/f9c083aa30e1f90e9f24951923aea189f3750a0f)，手动触发 [原生Run 52694872152](https://github.com/lostlight530/orbis-organizations/actions/runs/52694872152)，明确 W52 窗口及 Orbis 仓库这一诊断对象

实际35项测试与10个可见步骤成功，本期、上期均MATCH

双路48个PR编号（#21–#68），本期45条事件一致（23新开、22合并），其他六类计数均0

上期13新开、13合并；#68的新增编号在W52窗口之外

Pulls实际取得68个原始对象，用时0.338秒，记录60秒预算

实际 [Artifact 18217865684](https://github.com/lostlight530/orbis-organizations/actions/runs/52694872152/artifacts/18217865684) 有4文件、6766字节，原始ZIP SHA-256 与GitHub上传回执一致：65005d66a465b13c52f5ce058285e3f57188d7102dc349f71dadf77fb5a7a22a，原始字节另行保管，原链接受平台保留期限制

合并后的独立云端复测在初始元数据阶段出现 fetch failed，后续匿名配额探针为 0；上述原生成功 Run 由 Orbis 仓库维护者触发

原生结果证明修改后的真实流水线在该次网络条件完成核对，不证明用户原Windows慢链路已经恢复，仍需以后按需实网复验

## 6. 轻训营及平台关联观察

12月30日12:20的活动任务截面记录12项带活动标签的Issue，其中7开放、5关闭；实际贡献PR（如上文 #1141、#1212）独立锚定对应的分支及状态，不将Issue或PR的数量直接等同于任务完成

轻训营的任务Issue和贡献PR都是观察对象，需分别保留其仓库、编号、类型、创建时间和真实分支

据本次平台观察，出现旧编号与活动关联的现象，涉及 antvis/AVA 以下三个公开对象：

| 目标 | GitHub原始身份 |
| --- | --- |
| [#1](https://github.com/antvis/AVA/pull/1) | 2020-01-02 创建的图像优化PR |
| [#11](https://github.com/antvis/AVA/pull/11) | 2020-02-18 创建的 markdownlint 文档PR |
| [#860](https://github.com/antvis/AVA/pull/860) | 2025-11-12 创建的评测 GitHub Actions PR，合入 v4 |

三个对象均为既有PR，而不是12月新增任务Issue或新贡献

这一现象记录为平台展示关联异常；后台映射原因未知，以上旧 PR 不计入 12 月新增指标

方法上参照 [Orbis A-009](../research/track-a/observations/A-009.md) 的元数据更新时间与生命周期活动区分

## 7. 研究依据与开放问题

| 研究维度 | 公开理论参照 | 实际观察关联 |
| --- | --- | --- |
| 来源与派生关系 | [Why and Where Data Provenance](https://www.research.ed.ac.uk/en/publications/why-and-where-a-characterization-of-data-provenance/) 、[Data Warehouse Lineage Tracing](https://www.vldb.org/conf/2001/P471.pdf) | 请求范围、加载范围、派生计算与结果记录不是同一证据对象 |
| 端到端可靠性 | [End-to-End Arguments in System Design](https://web.mit.edu/saltzer/www/publications/endtoend/endtoend.pdf) | 组件成功或HTTP200不能替代宿主最终的完整性、对账与交付判断 |
| 来源及失败过程 | [W3C PROV-DM](https://www.w3.org/TR/prov-dm/) 、[OpenTelemetry Error Conventions](https://opentelemetry.io/docs/specs/semconv/general/recording-errors/) | 失败后恢复成功仍应区分活动、状态和结果边界 |
| 数据与呈现 | [Munzner Nested Model](https://www.cs.ubc.ca/labs/imager/tr/2009/NestedModel/) | 截断数据用于图表仍有上游完整性限制，能绘制不等于数据完整 |

以上理论用于解释各层证据的差异与端到端可靠性

我感兴趣的是在已有能力上继续研究的开放问题：显式完整性策略如何与既有部分成功语义兼容，怎样保留结构化及字段白名单脱敏的重试诊断，如何使查询结果关联固定来源快照，以及如何让确定性截断与数据范围说明进入不同方式的可视化和报告

改变默认部分加载行为需要考虑兼容性；记录任意URL query不能被视为充分脱敏；后续重新加载的可变来源状态不能替代先前结果的来源身份

## 8. 公开复核与结论

在[已合并源码](https://github.com/lostlight530/orbis-organizations/tree/f9c083aa30e1f90e9f24951923aea189f3750a0f/tools/repository-weekly) 的独立目录中，执行 `npm ci --ignore-scripts --no-audit --no-fund` 及 `npm test` 可复核现有公开原生测试

新增慢响应测试使用缩放的真实 AbortSignal 计时器，区别于前述真实计时20.5秒的受控生成器实验

公开原生Run回执展示本次定点输入及实际生成产物；重新读取只形成新观察，不重建过去实时状态

四版本原始隔离复现、Windows原始回执、三包655项哈希清单及937项指定字段比较由本研究方分别保管，未在公开仓库披露受限原件

因此公众可以核对固定源码、上游测试、PR与原生回执，但不能把资料对账写成完整公开独立复现

本专题的核心结论是：数据源、查询和呈现各阶段的成功，应与完整性验收、失败历史及来源身份分别记录；插件集成可以复用 AVA 的分析能力，宿主仍需依据实际研究目标完成端到端核对

## 9. 双受众研究成果表达与离线实践

本节是我在实际研究过程中对成果表达和复用方式的理解；GitHub 只承担文件分发与版本记录，文件被获取后仍应能够在本地独立阅读、解析及分析

### 9.1 为什么采用两类受众表达

人类阅读研究材料，需要首先理解问题背景、研究动机、分析过程、结论、证据与局限；机器读取同一份材料，则需要明确的对象身份、字段类型、数据状态、来源关系和可验证的输入

这里的机器受众包括具有语言理解能力的 AI Agent、执行确定性检查的 Bot，以及提取公开文件与元数据的程序；三者不必使用同一读取方式，亦不需要为每一种程序另写一套研究事实

我认为可以保留自然的研究叙事，同时将其中适合计算、检索和独立对账的证据表达为结构化数据；人类阅读正文，机器也可以读取正文的上下文，而人类同样可以使用工具消费结构化数据

这不是要求所有研究产物同时提供多种格式，选择应由内容及使用目标决定；不同表达形式必须保持同一事实来源，结构化投影不应把作者观点变成实验结果，也不应将不可验证、未完成和数值为零混为一谈

### 9.2 本专题的文件选择

| 文件 | 面向的读取方式 | 范围 |
| --- | --- | --- |
| 本报告（Markdown） | 人类与 AI 阅读、研究背景和整体判断 | 研究叙事、事实来源、实验及个人观点 |
| [证据记录（JSONL）](2026-12-30-ava-evidence.jsonl) | Agent、Bot 及数据处理程序 | 8 条有界公开证据摘要，分别保存实际来源、状态及限制 |
| [指标表（CSV）](2026-12-30-ava-metrics.csv) | 表格工具、SQL、Python 与可视化程序 | 从上述记录提取的 31 条数值指标，可凭 record_id 回到证据条目 |
| [记录结构（JSON Schema）](2026-12-30-ava-evidence.schema.json) | 结构检查与数据交换 | 约束每条 JSONL 记录的字段和数据类型 |

Markdown 采用 [GitHub Flavored Markdown](https://github.github.com/gfm/) 的标题、表格与链接；[JSON Lines](https://jsonlines.org/) 采用 UTF-8、每行一个 JSON 对象；CSV 保留字段头及明确的数值单位，参考 [W3C CSV on the Web](https://www.w3.org/TR/tabular-data-model/) 的表格表达；记录结构采用 [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12)

JSONL 的 event_date 仅表达事件对应的日历日期，精度为日，本文观察日期采用北京时间；不补造具体时分秒；source_url 若为 null，表示该条目没有单独的公开原始回执链接，其正文第 report_section 节为公开摘要，不是原始文件

CSV 是量化投影而非完整证据正文，空 sdk_scope 单元格对应 JSONL 的 null，不等同于 0；每个 metric 的 unit 分别为 count、ms、byte 或 exit_code，不能对不同指标或不同试验状态直接求和

例如，本专题的 Windows 两轮实网候选计数与 GitHub 原生运行已验收计数分别保留状态，不因数值相近而合并为同一个事件；上游 PR 作者报告的测试量也不计入本研究实际执行量

### 9.3 获取文件之后的实际复用

下载或 clone 这组文件后，可直接使用 Python 标准库读取 JSONL 和 CSV，无需调用模型或者配置远端服务；已经安装相应版本 AVA 的环境，还可将同一份指标作为本地数据源执行确定性查询

例如，通过 AVA SDK 加载指标 CSV，查阅公开原生运行的三个同量纲字段：

```javascript
import { AVA } from '@antv/ava'

const ava = new AVA({})
try {
  await ava.source({
    type: 'csv-file',
    options: { path: '../../special-research/2026-12-30-ava-metrics.csv' }
  })
  const result = await ava.query(`
    SELECT metric, value
    FROM data
    WHERE record_id = 'ORBIS-W52-NATIVE-52694872152'
      AND metric IN ('opened_pr', 'merged_pr', 'matched_events')
    ORDER BY metric
  `)
  console.log(result.data)
} finally {
  await ava.dispose()
}
```

此示例从仓库根目录进入 `tools/repository-weekly` 后运行：`npm ci --ignore-scripts --no-audit --no-fund` 安装固定依赖，再以 `node --input-type=module` 执行上述代码（例如通过标准输入）；这样由该目录解析本地 AVA 4.0.7 包及相对 CSV 路径，无需另在根目录安装，也不要求模型凭证；运行时需要可写临时目录供 DuckDB 使用

12 月 30 日，我在 Node 24.24.0 / Linux x64 的隔离工作目录内实际安装固定锁文件版本 AVA 4.0.7，分别以 csv-file 加载 CSV、以 json-file 的 newline_delimited 选项加载 JSONL，再将嵌套 metrics 展开为记录

两路均得到 31 条指标，分别对照 record_id、status、metric、value、unit 五项字段，共 155 项字段完全一致，独立 Python 对照亦将 CSV 的 310 个字段与 JSONL 投影逐一核验；8 条 JSONL 记录通过结构校验

原生 Run 52694872152 中实际得到 opened_pr = 23、merged_pr = 22、matched_events = 45，23 + 22 = 45；该运算在两种输入方式下结果相同，另核对原生测试数为 35

安装阶段进行了依赖获取，实际读取及查询阶段拦截 JavaScript HTTP 入口，记录网络请求尝试为 0；未调用模型，未将数据提交到外部分析服务

本次是对已载于专题正文的少量证据摘要进行真实格式转换、解析与复算，不是重新运行原始实网实验，也不代表大规模文件性能比较

**归属：** 本专项属于问题驱动的 Track A2，不是常规周报或月报，不改变 Ling Cookbook 与 AgentScope 的历史样本分母，也不替代 Track B 对真实 Agent 运行的独立研究

## 2027-01-01 后续阅读入口｜Follow-up navigation

本篇仍是12月的月度观察、实证和真实运行专题，新增的 [AVA 2026 年度源码观察](2027-01-01-ava-2026-source-observation.md) 从整个2026年研究数据分析的实际功能、同期同类型开源项目与新质生产力研究问题，不替代本篇的固定实验与原始结构化证据

本篇保留第9节已验证的 Markdown、JSONL、CSV 和 JSON Schema 四类表达；使用者可根据问题选择自然语言叙事或结构化证据，而非将两个专题拼接成一项实验
