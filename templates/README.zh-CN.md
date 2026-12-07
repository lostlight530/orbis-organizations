# 研究模板

Orbis Organizations 将软件生态演化与组织环境中的 AI 系统行为作为两条不同的研究主线。每条主线都必须能够独立形成有效研究发现。只有在可追溯证据建立了具体关系时，才将两条主线关联。

本目录提供一组精简、可复用的研究记录模板。它不是通用合规清单，也不要求每次研究都采集所有可能的字段。

## 研究主线

### 软件生态观测

通过公开或其他获准使用的证据，观察软件项目及其周边生态的演化。研究对象可以包括项目、仓库、组织、治理、贡献、维护、发布、依赖、分发和采用情况。

仓库事件可以证明某个事件发生过，但不能单独证明项目健康、开发者生产力、组织意图或 AI 参与。

### AI 系统运行研究

观察身份明确的 AI 系统在组织或实际运行环境中的真实执行行为。研究对象可以包括模型、Agent、应用、Harness、Context、Memory、工具、Runtime 状态、权限、人类决策、失败、恢复和生成产物。

模型响应或完成消息本身，不能证明某项动作实际执行，也不能证明任务满足验收条件。

### 两条主线之间的证据关联

这是一种可选关系，不是第三条研究主线。只有当一个可识别的执行过程、产物或状态变化能够在两侧持续追踪时，才建立关联。例如，一次 Runtime 运行生成了一个明确产物，该产物又能追踪到仓库 Commit 或 PR。

项目名称相同、时间接近或叙述性声明，都不足以证明关联。

## 模板目录

| 模板 | 所属范围 | 用途 |
|---|---|---|
| 证据记录 | 共享 | 登记来源或观测，并明确它具体支持什么 |
| 研究个案 | 共享 | 界定研究问题，并将主张关联到证据 |
| 仓库周期周报 | 软件生态 | 报告明确窗口内的仓库事件和某一时点的待办状态 |
| 项目纵向观测 | 软件生态 | 持续记录项目及其纳入观测的实体 |
| Runtime 运行事件 | AI 系统运行 | 记录一次真实执行、事件、控制、状态变化和经核验的结果 |
| 受控实验 | AI 系统运行 | 设计并报告受控比较，将每次运行关联到 Runtime 记录 |

英文文件使用相同文件名和 .en.md 后缀。中英文文档分别维护。

## 最小记录契约

每份报告或研究记录都应明确：

1. **对象**：正在观察什么系统、项目、仓库、运行或产物。
2. **问题或目的**：这份记录要回答或说明什么。
3. **范围**：纳入和排除什么，以及分析单位是什么。
4. **时间边界**：适用时分别记录事件/观测周期、时区、采集时间和数据截止时间。
5. **方法与来源**：证据来自哪里，以及如何采集。
6. **证据**：重要观测和主张对应的稳定来源引用。
7. **状态与完整性**：采集或执行是完整、部分、失败还是未知。
8. **局限**：现有证据不能证明什么。

只有研究问题确实需要时，才增加条件字段。例如指标分母、软件/模型/工具身份、Runtime 配置、审批记录、统计分析和产物封装。

高级 Instrumentation 和元数据格式属于可选扩展，不应让普通记录难以完成。

## 状态词汇

重要字段不要留下含义不明确的空白。应使用能够说明缺失原因的状态：

- **未知（Unknown）**：现有证据无法确认。
- **未观测（Not observed）**：已完成声明范围内的搜索或观测，但没有发现该事件或属性。
- **未采集（Not collected）**：该项不在采集方法或范围内。
- **不可获取（Unavailable）**：来源或数值可能存在，但当前无法访问。
- **受限（Restricted）**：信息存在，但不能在本记录中公开；适用时使用受访问控制的引用。
- **不适用（Not applicable）**：该字段与当前对象或问题无关。

只有在声明范围内的采集完整完成，且没有找到符合条件的记录时，数值零才有效。不能将缺失页面、请求失败、无法访问的仓库或不完整轨迹写成零。

## 证据与主张纪律

以下类别必须区分：

- **直接观测（Direct observation）**：来源或轨迹直接显示该事件或数值。
- **来源声明（Source-reported）**：来源作出了该陈述，但尚未独立核验。
- **派生结果（Derived）**：根据明确的观测计算所得；记录公式和分母。
- **解释（Interpretation）**：研究者对观测结果的解释。
- **假设（Hypothesis）**：仍需检验的命题。
- **尚未解决（Unresolved）**：现有证据不足以支持结论。

使用稳定标识和规范来源位置。来源存在时，优先使用不可变引用，例如 Commit SHA、Release 标识、Run ID、Trace/Span ID 或归档快照。不要编造上游标识。如果分配内部记录 ID，应明确它是 Orbis 自身的记录标识。

使用带明确时区的 ISO 8601 时间戳。进行规范化比较时，保留来源时间戳并记录对应 UTC 时间。除非研究另有定义，统计窗口采用起始时间包含、结束时间不包含的规则。

## 隐私、伦理与组织责任

只收集回答研究问题所需的最少敏感数据。不要公开凭据、私有 Prompt、原始 Memory 内容、个人数据、私有工具参数或不受限制的执行轨迹。优先使用安全摘要和受访问控制证据的引用。

开源活动指标应用于描述项目和社区过程，不应被转化为个人生产力评分或排名。处理贡献者级数据时，应考虑隐私、同意、访问、保留和潜在滥用。

对于 AI 系统，当组织角色、权限边界、人类监督和升级路径影响被观察行为时，应予以记录。但不要把完整 AI 治理框架转化为每次运行都必须填写的字段。

## 使用与比较规则

- 将事件数量与某一时点的状态快照分开。
- 将原始来源记录、规范化观测、派生指标和展示摘要分开。
- 当 Bot/自动化处理影响指标含义时，记录具体处理规则。
- 只有研究范围、定义、采集覆盖和时间边界具有可比性时，才比较项目或周期。
- 不能仅凭 PR 合并、工具调用成功或活动数量推断采用、接受、因果关系、项目健康或组织影响。
- 保留失败和不完整运行，不能悄悄排除不符合预期的结果。
- 当软件、模型、工具和 Runtime 版本影响对象身份或复现时，记录其版本。模板自身不设置版本字段。

## 设计参考

以下来源为记录原则提供依据，不意味着必须实现每一个框架或数据格式。

| 实践领域 | 一手参考 | 对模板的启发 |
|---|---|---|
| 开源项目指标与数据伦理 | [CHAOSS Starter Project Health](https://www.chaoss.community/kb/metrics-model-starter-project-health/)、[Issue Response Time](https://www.chaoss.community/kb/metric-issue-response-time/)、[Data Use Awareness Recommendations](https://github.com/chaoss/community/blob/main/data-use-statement.md) | 按项目选择指标、区分人工响应、保护隐私并防止指标滥用 |
| 开发者度量 | [The SPACE of Developer Productivity](https://doi.org/10.1145/3454122.3454124) | 避免用单一活动指标代表复杂工作 |
| GitHub 数据采集 | [REST API 最佳实践](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api)、[分页说明](https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api) | 稳定采集、分页覆盖、条件请求和显式错误处理 |
| AI Runtime 可观测性 | [OpenTelemetry GenAI Agent 约定](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md)、[Tool Execution 约定](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md) | Trace 关系、Agent/Tool 操作、重试、错误和内容最小化；目前 GenAI 约定仍标记为 Development |
| 来源追溯 | [W3C PROV-DM](https://www.w3.org/TR/prov-dm/)、[PROV-O](https://www.w3.org/TR/prov-o/) | 实体、活动、责任主体与生成产物之间的轻量关系 |
| 组织 AI 环境 | [NIST AI RMF Playbook](https://airc.nist.gov/airmf-resources/playbook/) | 环境文档、角色、人类监督、监测和事件复盘；Playbook 属于自愿指导，不是强制检查清单 |
| 科研软件身份与复用 | [FORCE11 Software Citation Principles](https://www.force11.org/software-citation-principles)、[FAIR4RS Principles](https://doi.org/10.15497/RDA00068)、[Citation File Format](https://citation-file-format.github.io/)、[CodeMeta](https://codemeta.github.io/user-guide/) | 贡献归属、按版本区分的持久标识、机器可读元数据和来源追溯；CFF 与 CodeMeta 是可选元数据实践，不是每份记录的必填字段 |
| 科研产物封装 | [RO-Crate 规范](https://w3id.org/ro/crate/1.3) | 可选地结构化封装数据集、软件、人员、工作流和来源 |
| 研究产物评估 | [ACM Artifact Review and Badging](https://www.acm.org/publications/policies/artifact-review-and-badging-current/) | 将产物可用性、功能评估和结果验证分别记录 |

第一批实现刻意保持轻量。机器可读导出、自动化 Instrumentation、正式指标注册表和更丰富的来源图谱，可以在真实研究需要时再增加。
