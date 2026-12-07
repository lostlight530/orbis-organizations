# AI 系统信任与控制观测

当研究问题涉及权限、约束、监督、可审计性或恢复时使用 — 本记录补充而不替代组织 AI 系统观测与 Runtime Episode

- Observation ID、AI 系统与部署身份
- 组织、工作流程、Research Case、Protocol、观测周期、截止时间与控制边界
- 来源与 Instrumentation 覆盖
- 能力、主体、已授予权限、范围、目标、过期与撤销
- 决策：ALLOW / DENY / MODIFY / Escalate / Unknown
- 决策者或策略及准确权限
- INSPECT、TRACE 与 INSTRUMENTATION 覆盖
- 缺失事件、观测盲区与时钟依据
- 人工审批节点、展示信息、决策与时间戳
- 交接接收者及责任已被接受的证据
- 撤销、回滚、遏制、Checkpoint 与恢复
- 历史效果是否发生及是否获得授权
- 目标身份、证据有效性、核验者身份与独立性
- 保证结果：PASS / RETRY / DEGRADE / BLOCKED / UNKNOWN
- 未解决风险、其他可能解释与后续工作

区分能力可用性与使用权限 — 区分一般权限与针对具体动作的审批 — 将控制决策与实际观测到的下游效果分别记录

对于外部效果未知且不可幂等的操作，在核对历史效果之前不得盲目重试
