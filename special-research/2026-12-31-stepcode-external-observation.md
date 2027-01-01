# StepCode 桌面版 × Step-5-Preview：Agent 集群随机实战｜十四仓只读观察 | 2026-12-31

## 2027-01-01 分受众入口 | Audience navigation

- 零基础：[让另一套 Agent 重新看一遍我的十四个仓库](2026-12-31-stepcode-external-observation-reader.md)
- 研究者：本文固定源码链接、十四仓基准、整体关系及覆盖范围构成原始观察入口
- Agent：[JSONL](2026-12-31-repository-snapshot.jsonl) 按 `record_id`、`revision`、`source_url` 与原观察者正文保持对应
- 爬虫：[专题清单](audience-manifest.json) 定位各形式、文件身份与历史投影性质
- 脚本：[CSV](2026-12-31-repository-snapshot.csv) 与 JSONL 为同一十四仓截面，[JSON Schema](2026-12-31-repository-snapshot.schema.json) 约束记录字段

- 专题类型：A 轨固定版本截面，含 Orbis 自身与其他十三仓，非周期样本，不新增常规 A1/A2 编号或 B 轨运行记录
- 观察者：StepCode 桌面版（模型 `step-5-preview`），1 个主 Agent 与 14 个分仓子 Agent；独立于日常仓库维护任务
- 随机实战：指临时发起的实际只读任务，不是随机对照实验、模型评测或预先设计的压力测试
- 实际任务窗口：2026-12-31 22:36:09–23:15:51 Asia/Shanghai
- 公开材料：使用者提供的 StepCode 最终观察报告，以下保留原文及固定版本链接；记录其观察者声明，不替代维护方自述或独立科研验收
- 交付证据：使用者提供的归档中可对应 1 份主会话、14 份分仓会话、14 份分仓报告及最终总报告；原始记录中的任务窗口与最终交付一致，归档清单已逐项校验；这些材料仅用于确认观察主体、过程与产物关系，不作为全部仓库主张的独立复现证据
- 边界：只收录本次外部观察报告，不公开会话、运行日志、工具配置或内部运行机制研究；原文所述读取、覆盖和未核验项仍属该观察者的报告口径，未重新执行十四仓任务


## 固定源码链接与交付证据对账

从用户提供的原始会话归档重新建立分仓任务、命令回执与总报告之间的关联，不重新执行观察任务，也不将内部运行日志公开

| 对账对象 | 实际核验 |
| --- | ---: |
| 分仓会话与仓库身份 | 14/14 |
| 分仓报告与总报告中的固定 revision | 14/14 一致 |
| 总报告引用的代表性固定源码路径 | 71/71 对应本仓分仓会话实际读取回执 |
| REST 文件路径与固定版本关联 | 66/71 |
| GraphQL 固定版本文本查询关联 | 5/71 |

匹配单位为 `仓库 + 固定 revision + 文件路径`，核对同一分仓会话中的读取命令、退出状态及非空返回，代表文件不以报告中出现链接即视为已读取

| 仓库 | 固定路径回执 / 报告引用 | 读取路径 |
| --- | ---: | --- |
| welcome-to-github | 5/5 | REST |
| zero-entropy-lab | 5/5 | GraphQL |
| Axiom-0 | 5/5 | REST |
| reflective-continuum | 5/5 | REST |
| agent-foundations | 5/5 | REST |
| auto-doc-engine | 5/5 | REST |
| epistemic-pipeline | 5/5 | REST |
| sci-render-kit | 5/5 | REST |
| china-agentic-observatory | 5/5 | REST |
| agentic-frontier-observatory | 5/5 | REST |
| research-software-identity-audit | 5/5 | REST |
| life-science-ecosystem-lab | 5/5 | REST |
| assets-knowwhere | 5/5 | REST |
| orbis-organizations | 6/6 | REST |

例如 Zero 的 Cortex、状态转换合同、生命周期守卫与 Ballast 方法均对应同一固定 revision 的 GraphQL 文本查询回执；Orbis 的研究范围、A/B 导航、周报运行器、证据重放及周报 workflow 对应六个固定文件读取回执，说明报告并非只依据仓库首页生成

对原报告十四行的库存数字复算为 17,250 个树条目、15,054 个 Blob 路径与 128 个 Release；这些是固定截点的库存量，不能据此认定全文逐字审查、历史事件完整采集或测试已运行

本次证据对账确立了报告代表性来源与分仓执行之间的关系，不替代对每项技术判断的独立复现或科研验收；原始会话、ZIP、工具配置及运行统计全部留在私有证据层


---

## 读取口径

- 接入方式：`gh CLI 2.106.1`，已授权账号 `lostlight530`，仅使用 GitHub REST/GraphQL GET
- 分析方式：14 个只读子任务并行逐仓阅读，主线程再做跨仓交叉核对
- 固定证据：所有文件链接均固定到实际读取的 Git revision，不使用 `main` 作为证据链接
- 覆盖范围：十四仓均为公开、非 fork、未归档、默认分支 `main`，最终复查 HEAD 均未变化
- 树覆盖：完整取得十四仓递归树结构，合计 17,250 个树条目、15,054 个 blob 路径
- 发布覆盖：Releases 与 Tags 全部读取，所有 Release 均无上传资产
- 内容深度：核心源码、架构、研究合同、README、工作流、当前科研记录、历史索引与代表性档案深读，未逐字读取全部 blob
- 本轮未使用浏览器、未 clone、未运行测试或工作流、未修改远程状态、未创建 Issue/PR/分支/提交、未读取私人仓库或凭据、未保留本地持久化文件

## 十四仓基准

| 仓库 | 固定 revision | 树条目 / Blob | Release |
|---|---|---:|---:|
| welcome-to-github | `751fb88fd418fd4b0d86c43ecc8a031090dee71d` | 2174 / 1837 | 11 |
| zero-entropy-lab | `ac4d1501f665a5e850e65635d6a402b55ecb23e3` | 3107 / 2692 | 11 |
| Axiom-0 | `c66b123b831528d85a2eef2be2d46683beabf926` | 705 / 667 | 11 |
| reflective-continuum | `e9259170795f9fbd6c95e59c179fda92c5c7d4c9` | 830 / 800 | 11 |
| agent-foundations | `37cfd58b8d080e55dea56c0e7259fb5874f81192` | 275 / 254 | 11 |
| auto-doc-engine | `f54627d6cc371bef39e614ec3907dae2becef102` | 514 / 473 | 11 |
| epistemic-pipeline | `ab7352ec185a8e7f5d768add351f762891ca6526` | 517 / 476 | 11 |
| sci-render-kit | `ab61442ea5d290c66a5e7ec01e6a03ac775cab93` | 528 / 485 | 11 |
| china-agentic-observatory | `711968cf3beacb9413572c9071838e40f07075a3` | 1960 / 1774 | 11 |
| agentic-frontier-observatory | `46dfdee4a013dc77c62f6850bcd298a2a76cc304` | 1834 / 1647 | 11 |
| research-software-identity-audit | `a52564359d00e53391762829937df19b056fe8ca` | 3217 / 2511 | 9 |
| life-science-ecosystem-lab | `cf0e5ada0719f169b3c118e5483b5328eee82db8` | 572 / 506 | 5 |
| assets-knowwhere | `de8d11fa69b4bb7408f8cbe15e8bf9e060001b4c` | 848 / 799 | 2 |
| orbis-organizations | `c48b4fbf9bf9976295fbea0c0fda7237c5076665` | 169 / 133 | 2 |

## 01 welcome-to-github

- 职责：公开研究入口、静态门户、NEXUS 知识生命周期宿主、Horizon 与 Parallax 研究层、数字考古档案
- 真实能力：Vite 静态门户、Python 标准库外部文档摄取、固定 Commit/Tree/Blob 身份、JSONL 账本、SQLite/FTS5 索引、AST 结构抽取、图结构启发式、生命周期 manifest 与写入守卫
- 研究对象：外部技术信号、证据身份、来源权威、发布者身份、执行身份、时间边界、判断稳定性与仓库自身开发史
- 当前状态：W53 与 2026-12 仍为 OPEN，Horizon 保留 184 个 H1/H2、27 个 H3/H4、6 个 H5/H6，Parallax 保留 164 个 Daily 文件与 35 个 Special
- 证据边界：哈希证明字节身份，不证明内容真实，checker 通过不等于科学成立，`AGI/workflows/**` 是历史备份而非当前 Actions，当前核心没有模型调用、训练或推理服务
- 代表文件：[README](https://github.com/lostlight530/welcome-to-github/blob/751fb88fd418fd4b0d86c43ecc8a031090dee71d/README.md)、[Brain 架构](https://github.com/lostlight530/welcome-to-github/blob/751fb88fd418fd4b0d86c43ecc8a031090dee71d/docs/brain/README.md)、[Harvester](https://github.com/lostlight530/welcome-to-github/blob/751fb88fd418fd4b0d86c43ecc8a031090dee71d/docs/brain/harvester.py)、[生命周期守卫](https://github.com/lostlight530/welcome-to-github/blob/751fb88fd418fd4b0d86c43ecc8a031090dee71d/docs/brain/lifecycle_guard.py)、[NEXUS 工作流](https://github.com/lostlight530/welcome-to-github/blob/751fb88fd418fd4b0d86c43ecc8a031090dee71d/.github/workflows/nexus-life-cycle.yml)

## 02 zero-entropy-lab

- 职责：Agent 可靠性、行动完整性、恢复、授权新鲜度、效果身份与有效完成证据研究，同时提供本地状态与协议运行时
- 真实能力：SQLite/FTS5、JSONL 哈希链与 HMAC、本地 HTTP API、自定义 MCP 风格协议、外部文档摄取、生命周期守卫、Aegis 与 Ballast 研究工具
- 研究对象：interruption、retry、ownership handoff、approval drift、target drift、revocation、receipt delay、idempotency retention 与时间不确定性
- 当前状态：十二月仍 OPEN，Ballast 有 31 个日期产物，其中 25 个 original、2 个 reconstruction、4 个 SUBSTITUTE，最新 release 声称 119 项测试通过
- 证据边界：不是热力学或安全产品，Ballast 多为有界合成模型，真实云服务与外部 effect sink 通常未执行，SQLite 与 JSONL 不是跨存储原子事务，部分 worker 异常与回滚边界存在静态风险
- 代表文件：[README](https://github.com/lostlight530/zero-entropy-lab/blob/ac4d1501f665a5e850e65635d6a402b55ecb23e3/README.md)、[Cortex](https://github.com/lostlight530/zero-entropy-lab/blob/ac4d1501f665a5e850e65635d6a402b55ecb23e3/src/kernel/memory/cortex.py)、[Transition contract](https://github.com/lostlight530/zero-entropy-lab/blob/ac4d1501f665a5e850e65635d6a402b55ecb23e3/src/kernel/protocol/transition_contract.py)、[生命周期守卫](https://github.com/lostlight530/zero-entropy-lab/blob/ac4d1501f665a5e850e65635d6a402b55ecb23e3/src/kernel/orchestration/lifecycle_guard.py)、[Ballast 方法](https://github.com/lostlight530/zero-entropy-lab/blob/ac4d1501f665a5e850e65635d6a402b55ecb23e3/ballast/METHOD.md)

## 03 Axiom-0

- 职责：无第三方运行时依赖的 Python 参考库，研究显式数据契约、规范化字节、概率分布、KL 散度、状态转换与时间证据
- 真实能力：canonical JSON、SHA-256 内容身份、分布归一化、KL 数值计算、`asyncio.Lock` 状态转换、T-01 至 T-10 单进程流水线、文档与源码窄范围检查器
- 研究对象：原始输入身份、归一化投影、运行事件身份、数值支持集、浮点边界、回调副作用、失败历史与补偿
- 当前状态：当前源码已支持显式三项权重在 T-09 前归一化，早期“只走默认恒等样例”属于修复前历史，W53 与十二月仍开放，最新 release 声称 40 项测试通过
- 证据边界：Binary64 数值实现不是任意精度，不支持分布式 DAG、恰好一次外部效果或整体事务回滚，固定 SHA 没有当前 Python 测试工作流运行
- 代表文件：[ contracts.py](https://github.com/lostlight530/Axiom-0/blob/c66b123b831528d85a2eef2be2d46683beabf926/CODE/contracts.py)、[liquid_morphing.py](https://github.com/lostlight530/Axiom-0/blob/c66b123b831528d85a2eef2be2d46683beabf926/CODE/liquid_morphing.py)、[nexus_core.py](https://github.com/lostlight530/Axiom-0/blob/c66b123b831528d85a2eef2be2d46683beabf926/CODE/nexus_core.py)、[SPECIFICATION](https://github.com/lostlight530/Axiom-0/blob/c66b123b831528d85a2eef2be2d46683beabf926/SPECIFICATION.md)、[2026-12-31 Daily](https://github.com/lostlight530/Axiom-0/blob/c66b123b831528d85a2eef2be2d46683beabf926/RESEARCH/daily/2026-12-31-pipeline-manifest.md)

## 04 reflective-continuum

- 职责：版本化 SQLite 图存储、FTS5 词法检索、有界图分析、事务式摄入与证据连续性参考实现
- 真实能力：版本化节点与边、FTS5 触发器、保存点、词法短语搜索、PageRank、Shannon 熵、结构漂移与反射钩子
- 研究对象：图版本、store 身份、fixture、Git revision、执行结果、FTS5 语料、观察者控制流与持久化边界
- 当前状态：固定 SHA 只合并研究文档，未新增 runtime 能力，当前源码可数出 34 个测试方法，W53 与十二月仍开放
- 证据边界：FTS5 是词法检索而非语义嵌入，版本过滤不隔离共享 BM25 统计，默认 `:memory:` 不能证明跨日连续性，SQLite 回滚不恢复观察者对象字段，当前没有 Python 测试工作流
- 代表文件：[continuum_db.py](https://github.com/lostlight530/reflective-continuum/blob/e9259170795f9fbd6c95e59c179fda92c5c7d4c9/CODE/continuum_db.py)、[cortex_observer.py](https://github.com/lostlight530/reflective-continuum/blob/e9259170795f9fbd6c95e59c179fda92c5c7d4c9/CODE/cortex_observer.py)、[drift_detector.py](https://github.com/lostlight530/reflective-continuum/blob/e9259170795f9fbd6c95e59c179fda92c5c7d4c9/CODE/drift_detector.py)、[SPECIFICATION](https://github.com/lostlight530/reflective-continuum/blob/e9259170795f9fbd6c95e59c179fda92c5c7d4c9/SPECIFICATION.md)、[Pages 工作流](https://github.com/lostlight530/reflective-continuum/blob/e9259170795f9fbd6c95e59c179fda92c5c7d4c9/.github/workflows/pages.yml)

## 05 agent-foundations

- 职责：Agent 系统双语理论、证据契约、来源登记、溯源与架构决策基础库
- 真实能力：23 条规范 Claim、67 个来源标识、五轴证据模型、Markdown/Schema 结构校验、arXiv 版本与日期探针、静态双语页面
- 研究对象：Architecture、Memory、Tools、Collaboration 四领域的系统配置、生命周期、权限副作用、协作拓扑与证据边界
- 当前状态：14 条 Claim 为 `NOT_IMPLEMENTED`、8 条 `REFERENCE_ONLY`、1 条 `PARTIAL_PROTOTYPE`、0 条 `IMPLEMENTED`，十二月与 W53 仍开放
- 证据边界：不是自治 Agent Runtime，来源登记不等于 Claim 获支持，结构校验不等于语义真值，当前没有 `REPRODUCED` 级外部实验复现，Pages 成功不等于合同测试成功
- 代表文件：[FOUNDATION/INDEX](https://github.com/lostlight530/agent-foundations/blob/37cfd58b8d080e55dea56c0e7259fb5874f81192/FOUNDATION/INDEX.md)、[EVIDENCE](https://github.com/lostlight530/agent-foundations/blob/37cfd58b8d080e55dea56c0e7259fb5874f81192/FOUNDATION/EVIDENCE.md)、[ARCHITECTURE](https://github.com/lostlight530/agent-foundations/blob/37cfd58b8d080e55dea56c0e7259fb5874f81192/FOUNDATION/ARCHITECTURE.md)、[validate.py](https://github.com/lostlight530/agent-foundations/blob/37cfd58b8d080e55dea56c0e7259fb5874f81192/FOUNDATION/validate.py)、[claim.schema.json](https://github.com/lostlight530/agent-foundations/blob/37cfd58b8d080e55dea56c0e7259fb5874f81192/FOUNDATION/claim.schema.json)

## 06 auto-doc-engine

- 职责：科研文档编译、产物身份、血缘、诊断、SARIF、RO-Crate 与维护扫描基础设施
- 真实能力：Jinja2 渲染、Mistune typed AST、结构增量比较、本地文档引用图、Doctor、artifact record、caller-declared lineage、RO-Crate 1.3 导出、本地 Tool/CLI/Agent 适配层
- 研究对象：结构化数据与 Markdown、派生产物、文档拓扑、来源与过程披露、断言依据、覆盖维度、科研对象身份
- 当前状态：Stage L / 2026-Q4 仍开放，12 月与自然年未最终结算，最新 release 声称 123 项单测与 7 项 core checks 通过
- 证据边界：不做科学真值、同行评审或 AI 检测，lineage 由调用方声明，R3 只是声明字段，RO-Crate 导出不是外部认证，实验模块未接入 canonical pipeline
- 代表文件：[ARCHITECTURE](https://github.com/lostlight530/auto-doc-engine/blob/f54627d6cc371bef39e614ec3907dae2becef102/docs/01-source-and-explanation/ARCHITECTURE.md)、[RESEARCH_CONTRACT](https://github.com/lostlight530/auto-doc-engine/blob/f54627d6cc371bef39e614ec3907dae2becef102/docs/02-examples-and-contracts/RESEARCH_CONTRACT.md)、[artifact_record.py](https://github.com/lostlight530/auto-doc-engine/blob/f54627d6cc371bef39e614ec3907dae2becef102/core/artifact_record.py)、[artifact_lineage.py](https://github.com/lostlight530/auto-doc-engine/blob/f54627d6cc371bef39e614ec3907dae2becef102/core/artifact_lineage.py)、[ro_crate.py](https://github.com/lostlight530/auto-doc-engine/blob/f54627d6cc371bef39e614ec3907dae2becef102/core/ro_crate.py)

## 07 epistemic-pipeline

- 职责：带证据边界的研究工作流状态机、claim/evidence 记账、运行时策略、checkpoint、provenance 与交接系统
- 真实能力：DAG 校验与并行层执行、MockProvider、机器可读 runtime policy、有限重试、启发式分数传播、JSONL trace、checkpoint、claim audit、claim transfer、evidence envelope、run bundle
- 研究对象：图结构、状态输出、运行身份、恢复身份、claim 来源与冲突、证据引用、分数语义、跨仓 handoff
- 当前状态：Stage L、W53 与十二月仍开放，固定 SHA 没有直接 Actions run，最近成功 smoke 在代码相同的祖先提交上，release 声称 54 个 unit tests 与 17 个 core checks 通过
- 证据边界：没有内置真实 LLM provider，run success 不等于科学有效，分数不是校准概率，trace 哈希链没有外部可信末端，checkpoint 不复现 provider 或外部效果，实验模块未接入主链
- 代表文件：[engine.py](https://github.com/lostlight530/epistemic-pipeline/blob/ab7352ec185a8e7f5d768add351f762891ca6526/core/engine.py)、[claim_audit.py](https://github.com/lostlight530/epistemic-pipeline/blob/ab7352ec185a8e7f5d768add351f762891ca6526/core/claim_audit.py)、[claim_transfer.py](https://github.com/lostlight530/epistemic-pipeline/blob/ab7352ec185a8e7f5d768add351f762891ca6526/core/claim_transfer.py)、[evidence_envelope.py](https://github.com/lostlight530/epistemic-pipeline/blob/ab7352ec185a8e7f5d768add351f762891ca6526/core/evidence_envelope.py)、[互操作验证合同](https://github.com/lostlight530/epistemic-pipeline/blob/ab7352ec185a8e7f5d768add351f762891ca6526/docs/02-examples-and-contracts/INTEROPERABILITY_VERIFICATION.md)

## 08 sci-render-kit

- 职责：声明式科研图件编译器、科学传播证据层、可访问性意图与 publisher-target 边界
- 真实能力：recipe schema、P0–P3 规则、Matplotlib/ggplot2/Observable 三后端、manifest/provenance/a11y sidecar、figure-evidence、communication-transfer、本地 Tool CLI/Agent plan、离线 UI
- 研究对象：图件 recipe、数据、后端、输出字节、claim binding、uncertainty、process disclosure、communication coverage 与下游传递
- 当前状态：Stage L / 2026-Q4 仍开放，固定 SHA 没有 Actions run，release 声称 76 个 Python 检查与 13 个 Node 检查通过
- 证据边界：render success 不等于科学正确，claim binding 不等于 entailment，uncertainty 元数据不等于统计有效，可访问性支持不等于 WCAG 认证，figure-evidence 固定为 R1 而非 R3
- 代表文件：[sci_render.py](https://github.com/lostlight530/sci-render-kit/blob/ab61442ea5d290c66a5e7ec01e6a03ac775cab93/sci_render.py)、[claim_binding_audit.py](https://github.com/lostlight530/sci-render-kit/blob/ab61442ea5d290c66a5e7ec01e6a03ac775cab93/core/claim_binding_audit.py)、[figure_evidence.py](https://github.com/lostlight530/sci-render-kit/blob/ab61442ea5d290c66a5e7ec01e6a03ac775cab93/core/figure_evidence.py)、[communication_transfer.py](https://github.com/lostlight530/sci-render-kit/blob/ab61442ea5d290c66a5e7ec01e6a03ac775cab93/core/communication_transfer.py)、[RESEARCH_CONTRACT](https://github.com/lostlight530/sci-render-kit/blob/ab61442ea5d290c66a5e7ec01e6a03ac775cab93/docs/02-examples-and-contracts/RESEARCH_CONTRACT.md)

## 09 china-agentic-observatory

- 职责：中国 AI 与智能体体系的双语、公开信源驱动纵向观察站
- 真实能力：Markdown 研究语料、Source Registry、Watchlist、事件账本、静态 Pages 投影、Node 解析器测试
- 研究对象：政策、法规、标准、科研、模型、开源、算力、数据、产业、应用、安全治理与中国全球关系
- 当前状态：W53、十二月与 H50-1 至 H50-4 均为 OPEN，固定 SHA 的 Pages run 成功，release 声称 29 个测试通过
- 证据边界：不是自主 Agent、爬虫、benchmark 或认证机构，政策目标不等于实现，标准发布不等于采用，文件数不等于独立实验，Pages 成功不等于科研执行
- 代表文件：[METHODOLOGY](https://github.com/lostlight530/china-agentic-observatory/blob/711968cf3beacb9413572c9071838e40f07075a3/METHODOLOGY.md)、[SOURCE_REGISTRY](https://github.com/lostlight530/china-agentic-observatory/blob/711968cf3beacb9413572c9071838e40f07075a3/SOURCE_REGISTRY.md)、[docs/app.js](https://github.com/lostlight530/china-agentic-observatory/blob/711968cf3beacb9413572c9071838e40f07075a3/docs/app.js)、[2026-12-31 Daily](https://github.com/lostlight530/china-agentic-observatory/blob/711968cf3beacb9413572c9071838e40f07075a3/reports/daily/2026/12/2026-12-31.md)、[十仓定位](https://github.com/lostlight530/china-agentic-observatory/blob/711968cf3beacb9413572c9071838e40f07075a3/governance/TEN_REPOSITORY_CONTEXT.md)

## 10 agentic-frontier-observatory

- 职责：全球 AI 从思想与计算基础到智能体前沿的双语纵向观察站，与中国观察站构成孪生投影
- 真实能力：147 个集成 Daily、1022 个 F1–F7 分面、22 个 Weekly、5 个 Monthly、40 个 Special、85 行 Source Registry、76 个 Watchlist 编号、77 条事件账本与静态 Pages
- 研究对象：历史与理论、模型与算法、算力与基础设施、Agent/runtime/harness/工具/记忆/协议、评测与安全治理、开源产业与社会影响
- 当前状态：W53、十二月与 H50-1 至 H50-4 均为 OPEN，固定 SHA 的 Pages run 成功，release 声称 29 个测试通过
- 证据边界：不是 Agent runtime 或 benchmark，信源权威性只适用于具体命题、版本与日期，私有 ChatGPT Tasks 调度未核验，事件账本不是全部 Daily/Special 的完整镜像
- 代表文件：[METHODOLOGY](https://github.com/lostlight530/agentic-frontier-observatory/blob/46dfdee4a013dc77c62f6850bcd298a2a76cc304/METHODOLOGY.md)、[docs/app.js](https://github.com/lostlight530/agentic-frontier-observatory/blob/46dfdee4a013dc77c62f6850bcd298a2a76cc304/docs/app.js)、[2026-12-31 Daily](https://github.com/lostlight530/agentic-frontier-observatory/blob/46dfdee4a013dc77c62f6850bcd298a2a76cc304/reports/daily/2026/12/2026-12-31.md)、[十仓定位](https://github.com/lostlight530/agentic-frontier-observatory/blob/46dfdee4a013dc77c62f6850bcd298a2a76cc304/governance/TEN_REPOSITORY_CONTEXT.md)、[历史审计索引](https://github.com/lostlight530/agentic-frontier-observatory/blob/46dfdee4a013dc77c62f6850bcd298a2a76cc304/historical-audits/INDEX.md)

## 11 research-software-identity-audit

- 职责：两项 OSF 纵向研究的共享 CONTROL 基础设施，不是 RS11 也不是第三个研究样本
- 真实能力：合同映射、schema、日包校验、来源保管、provenance、公共源诊断采集、探索性 Zenodo cohort 分析
- 研究对象：Study 1 的 RS01–RS10 软件家族身份传播，Study 2 的 WorkflowHub Project 490 与两条嵌套工作流谱系
- 当前状态：Study 1 前瞻 raw/derived 数据仍为空，Day 38 新增前瞻单元格为 0，Study 2 保留 38 个 Cycle summary 与 836 条主要端点记录，Day 38 未启动 Cycle 39
- 证据边界：校验器验证结构、身份锚点与内部一致性，不证明外部平台当前状态，Validate CI 日志合计 119 个测试而 release 声称 134 个，CFF 与 CodeMeta 仍停留在 `v2026.12.20`
- 代表文件：[预注册合同](https://github.com/lostlight530/research-software-identity-audit/blob/a52564359d00e53391762829937df19b056fe8ca/contract/preregistration.md)、[固定语料清单](https://github.com/lostlight530/research-software-identity-audit/blob/a52564359d00e53391762829937df19b056fe8ca/corpus/object-manifest.csv)、[Study 2 端点 manifest](https://github.com/lostlight530/research-software-identity-audit/blob/a52564359d00e53391762829937df19b056fe8ca/studies/osf-vshwk/contract/endpoints-v1.json)、[check.py](https://github.com/lostlight530/research-software-identity-audit/blob/a52564359d00e53391762829937df19b056fe8ca/tools/check.py)、[Validate 工作流](https://github.com/lostlight530/research-software-identity-audit/blob/a52564359d00e53391762829937df19b056fe8ca/.github/workflows/validate.yml)

## 12 life-science-ecosystem-lab

- 职责：研究软件工程、证据治理、可复性与科研工作流互操作的 demonstrator，同时包含蛋白与脂质有限领域案例
- 真实能力：Knowledge Workflow、Evidence Tool、Bio Tool、实验性 RSE Framework、Research Workflows、来源固定、图谱投影、状态门禁、蛋白文件审计、脂质注释审计
- 研究对象：Git 来源身份、内容摘要、执行身份、接受状态、蛋白 FASTA/PDB、脂质 FA/TG、软件合同与跨版本重放
- 当前状态：`V1.1` 是仓库归档里程碑，根 Python 包仍为 `0.4.0`，固定 SHA 有 5 个 Run 与 10 个 Check Run 成功，release 声称 431 个本地测试通过
- 证据边界：不是生物推断服务、临床系统或 Agent runtime，只有原生 Knowledge 受门禁路径可持久化 `data/`，合成 fixture 不是科学 ground truth，外部注册与监控未实时重验证
- 代表文件：[ARCHITECTURE](https://github.com/lostlight530/life-science-ecosystem-lab/blob/cf0e5ada0719f169b3c118e5483b5328eee82db8/docs/ARCHITECTURE.md)、[RESEARCH_METHODOLOGY](https://github.com/lostlight530/life-science-ecosystem-lab/blob/cf0e5ada0719f169b3c118e5483b5328eee82db8/docs/RESEARCH_METHODOLOGY.md)、[状态应用核心](https://github.com/lostlight530/life-science-ecosystem-lab/blob/cf0e5ada0719f169b3c118e5483b5328eee82db8/.github/runtime/life_science_ecosystem_lab/lifecycle/orchestrator.py)、[evidence/cli.py](https://github.com/lostlight530/life-science-ecosystem-lab/blob/cf0e5ada0719f169b3c118e5483b5328eee82db8/evidence/cli.py)、[bio_tool/lipid.py](https://github.com/lostlight530/life-science-ecosystem-lab/blob/cf0e5ada0719f169b3c118e5483b5328eee82db8/bio_tool/lipid.py)

## 13 assets-knowwhere

- 职责：本地知识资产基础设施、Model Atlas 适配、Knowhere 显式互操作、GEO 与产品情报研究
- 真实能力：SQLite 不可变修订、CAS 激活、历史读取、词法检索、审计、双 CSV 适配、本地 replay、Knowhere 显式查询边界、静态站点与机器发现制品
- 研究对象：知识身份与生命周期、数据适配、Knowhere 接口与部署边界、生成式引擎优化、受众与竞争情报
- 当前状态：固定 SHA 有 3 个 Actions run 成功，Python 3.11 日志记录 75 tests 通过，真实 Knowhere 服务与真实 GEO 观测均未执行，当前有两个 release
- 证据边界：不是语义或向量检索，不提供多租户 ACL，不自动上传或发现文档 ID，remote binding 是操作者断言，GEO 提及率、引用率、排名与采用率未知而非零
- 代表文件：[knowledge_assets/assets.py](https://github.com/lostlight530/assets-knowwhere/blob/de8d11fa69b4bb7408f8cbe15e8bf9e060001b4c/knowledge_assets/assets.py)、[bridge.py](https://github.com/lostlight530/assets-knowwhere/blob/de8d11fa69b4bb7408f8cbe15e8bf9e060001b4c/knowledge_assets/bridge.py)、[sdk.py](https://github.com/lostlight530/assets-knowwhere/blob/de8d11fa69b4bb7408f8cbe15e8bf9e060001b4c/knowledge_assets/sdk.py)、[composition.py](https://github.com/lostlight530/assets-knowwhere/blob/de8d11fa69b4bb7408f8cbe15e8bf9e060001b4c/knowledge_assets/composition.py)、[五区架构](https://github.com/lostlight530/assets-knowwhere/blob/de8d11fa69b4bb7408f8cbe15e8bf9e060001b4c/research/architecture.md)

## 14 orbis-organizations

- 职责：以公开 GitHub 仓库为观测面的软件生态演化研究，以及 Orbis 自身 Agent 执行溯源与运行时验证研究
- 真实能力：AVA 固定 SQL 周报统计、GitHub REST 对账、L1 已保管证据回放、L2 显式实采后离线回放、A/B 研究记录治理
- 研究对象：Orbis 自身仓库、其他公开仓库的 Issues/PR 生命周期、Agent 单次运行与跨次产物连续性、AVA 专题失败与恢复
- 当前状态：固定 SHA 可见 4 个成功 Run，W53 尚未完成，当前有两个科研快照 release，release 声称 57 项测试通过
- 证据边界：没有 Agent runtime、组织内部数据或 L3 断网恢复，AVA 与 REST 同属 GitHub 而非独立来源，PR 合并不证明 Agent 身份或独立科研验收，历史失败 Run 已不在当前列表
- 代表文件：[研究范围](https://github.com/lostlight530/orbis-organizations/blob/c48b4fbf9bf9976295fbea0c0fda7237c5076665/docs/research-scope.en.md)、[Track A](https://github.com/lostlight530/orbis-organizations/blob/c48b4fbf9bf9976295fbea0c0fda7237c5076665/research/track-a/README.md)、[Track B](https://github.com/lostlight530/orbis-organizations/blob/c48b4fbf9bf9976295fbea0c0fda7237c5076665/research/track-b/README.md)、[周报运行器](https://github.com/lostlight530/orbis-organizations/blob/c48b4fbf9bf9976295fbea0c0fda7237c5076665/tools/repository-weekly/src/run.mjs)、[证据回放](https://github.com/lostlight530/orbis-organizations/blob/c48b4fbf9bf9976295fbea0c0fda7237c5076665/tools/evidence-replay/src/replay.py)、[周报工作流](https://github.com/lostlight530/orbis-organizations/blob/c48b4fbf9bf9976295fbea0c0fda7237c5076665/.github/workflows/weekly.yml)

## 整体关系解读

### 1. 原始十仓是分层研究软件组合，不是单一运行时

- 内向核心：`welcome-to-github`、`zero-entropy-lab`、`Axiom-0`、`reflective-continuum`、`agent-foundations`
- 研究基础设施链：`auto-doc-engine` → `epistemic-pipeline` → `sci-render-kit`
- 外向观察：`agentic-frontier-observatory` 与 `china-agentic-observatory`
- 前十仓共享证据纪律与独立发布身份，但没有共同持久运行时或中央权威

### 2. 三仓基础设施链是 handoff 关系，不是直接代码耦合

- `auto-doc-engine` 产出 `artifact-record` 与 `artifact-lineage`
- `epistemic-pipeline` 产出 `claim-verification`、`claim-transfer` 与 `evidence-envelope`
- `sci-render-kit` 消费或引用 `figure-evidence` 与 `communication-transfer`
- 三仓保持独立运行，引用不继承 scientific validity、reproducibility 或 source credibility
- 跨仓测试使用临时 fixture，不是三仓安装后的端到端共同运行时

### 3. Axiom-0 与 Reflective 是概念配对，不是已集成系统

- Axiom 研究声明式契约、规范化与受控状态转换
- Reflective 研究版本化图、FTS5、漂移、PageRank 熵与保存点观察
- Reflective 页面明确说明不调用 Axiom runtime，也不宣称跨仓集成
- 真正集成仍需共享事件 schema、适配层、持久化与回滚语义以及集成测试

### 4. 双观察站是孪生研究投影，不是互相验证器

- Global 观察 F1–F7 全球前沿
- China 观察政策、标准、产业、基础设施与治理
- 两仓静态页面会在运行时分别读取对方 `main` HEAD 与 raw Markdown
- 两仓不继承彼此的证据等级、成熟度或结论，比较必须保持同层对象

### 5. 四个旁系项目不进入原始十仓统计分母

- `research-software-identity-audit`：RS01–RS10 的 CONTROL 研究基础设施，不是 RS11
- `life-science-ecosystem-lab`：独立 RSE 与蛋白/脂质领域 pilot
- `assets-knowwhere`：知识资产与 Knowhere/GEO 专项
- `orbis-organizations`：软件生态演化与 Agent 执行溯源的元观察仓
- 这一分工在 `welcome-to-github` README 与 identity audit 的固定 corpus manifest 中都有直接证据

### 6. 最强可核验跨仓关系

- identity audit 固定观察原始十仓，并直接复用 `welcome-to-github` 与 `zero-entropy-lab` 的工作流谱系
- `auto-doc-engine`、`epistemic-pipeline`、`sci-render-kit` 存在明确 profile 与 handoff 合同
- `orbis-organizations` 将 `assets-knowwhere` 作为 A2 延续样本
- 双观察站存在运行时互相读取
- `life-science-ecosystem-lab` 引用 `welcome-to-github` 的历史 PR 作为前身证据，但没有共同 Git 祖先或字节继承证明

### 7. 当前共同阶段

- 多仓在 2026-12-31 发布年末 evidence snapshot
- 但 W53、十二月与自然年在截点仍多为 OPEN 或 PARTIAL
- Release 是时间点快照，不是自然周期最终关闭、语义版本升级或科学验收
- 当前真正可核验的执行主要是既有 Pages、CI 与维护 workflow 元数据，大量测试数量仍是 PR/Release 声明

## 覆盖与未核验项

- 完整树结构覆盖十四仓，`zero-entropy-lab` 的 REST recursive tree 返回 404，改用 GraphQL Tree.entries 逐层穷尽，因此不能伪报 REST `truncated=false`
- 文件正文为关键路径深读，不是 15,054 个 blob 全文审查
- 未执行任何测试、构建、scanner、渲染、MCP、浏览器或 GitHub Actions
- 未实时访问 OSF、Zenodo、DataCite、WorkflowHub、LifeMonitor、bio.tools、OpenEBench、Knowhere 或 GEO 引擎
- 未核验私有 scheduler、Agent Session、Trace、模型版本、内部记忆与未公开执行回执
- 未做安全审计、秘密扫描、依赖漏洞扫描、许可证兼容审计或 WCAG 认证
- 未逐条审计全部提交、PR、Issue 与历史 Actions 日志
- GitHub code search 曾返回 `incomplete_results=true` 或零结果，未把搜索空结果当作引用不存在的证据
- 最终 API 读数：core `3285/5000`、GraphQL `4975/5000`、search `30/30`，未触及限额
- 临时工具输出已清理，当前工位仍只有原有 `AGENTS.md`，本轮未修改任何文件

## 2027-01-01 双受众阅读与固定截面复用｜Audience and snapshot reuse

面向人类读者，阅读本文前部的范围及固定源码对账，再进入各仓职责和整体关系解读；表中库存量用于理解原报告的固定截面，不用于评价产品或研究规模

For research tools and data programs, the same already published repository rows are available as structured projections. Neither the observation nor the original evidence was re-acquired on January 1.

| 形式 / Format | 内容与适用读取方式 |
| --- | --- |
| 本文 Markdown | 原观察报告、固定源码及证据边界 |
| [JSONL 固定截面](2026-12-31-repository-snapshot.jsonl) | 14条仓库对象，包含固定版本、库存与原报告所选来源核验计数 |
| [CSV 库存与覆盖](2026-12-31-repository-snapshot.csv) | 适合离线表格、SQL 和程序复算 |
| [JSON Schema](2026-12-31-repository-snapshot.schema.json) | 每条结构化记录的字段约束 |

可复算的公开不变量为14个仓库、17250个树条目、15054个 Blob 路径、128个报告所列 Release 和71/71个所选来源关系；66个报告所列 REST 来源与5个 GraphQL 来源分别保留，不将读取方式、库存量或来源匹配量当作运行测试或独立科研验收

新增的结构化表达仅由上方已公开的两张表构成，evidence_status 为 HISTORICAL_PUBLIC_PROJECTION，不是原始运行日志或新采集证据，不新增任何未公开的产品信息、用量、配置、内部记录或会话内容

2027-01-01 公开投影复算：分别以仓库固定 AVA 4.0.7 的 CSV 与 JSONL 本地读取方式执行同一条汇总 SQL，均得到14、17250、15054、128、71五个对应计数；独立 Python 核对14条记录字段及 Schema 一致；本轮分析阶段无模型调用，拦截的网络请求尝试为0，仅对上文已公开数字进行离线复算
