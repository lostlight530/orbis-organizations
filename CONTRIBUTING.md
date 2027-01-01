# Contributing | 贡献指南

## Scope | 范围

- A studies observable public software repository evolution on GitHub: A1 Orbis self-repository and A2 cross-repository observation
- B studies Agent execution provenance and runtime verification within Orbis itself; identify the particular attempt, actor evidence and readback scope
- Neither track depends on the other; Link them only where evidence supports the specific relationship

- A 研究 GitHub 公开软件仓库可观测演化，下设 A1 自身仓库观测与 A2 仓外仓库观测
- B 研究 Orbis 自身仓库内的 Agent 执行溯源与运行时验证，注明具体尝试、主体证据及核验范围
- 两条主线独立，只有具体关系有证据支持时才关联

## Contributions | 如何贡献

- Use the matching issue template for an evidence correction, verification gap or scoped proposal
- Keep pull requests narrow and identify the track or mark the change as shared; for Track A identify the observation route, repository and window
- For research changes, cite the source and revision, observation window and cutoff where relevant, the claim supported, and what remains unknown
- Separate source statements, observations and interpretations; Separate Agent self-report, observed execution, resulting state and independent acceptance
- For a correction, identify the earlier record and proposed replacement without silently rewriting the historical evidence
- Report checks actually performed and their results; label skipped or unavailable verification explicitly

- 证据纠正、核验缺口或范围明确的提案，请选择对应的 Issue 模板
- PR 保持范围明确，标注所属主线或共享部分；A 轨注明观测路线、仓库及窗口
- 科研变更注明来源与版本、适用的观测窗口和截止点、证据支持的主张及仍未知的内容
- 区分来源声明、观察与解释；区分 Agent 自述、实际执行、结果状态和独立验收
- 纠正时标出原记录和拟替代内容，不静默改写历史证据
- 只报告实际完成的检查与结果，未查或无法核验应明示

## Publication sources | 公开材料

Use sources available for public citation and state which findings can be checked from them

采用可公开引用的来源，说明读者可用它核对哪些发现

See [Security policy](SECURITY.md), [Code of conduct](CODE_OF_CONDUCT.md) and [License](LICENSE)

另见[安全政策](SECURITY.md)、[社区行为准则](CODE_OF_CONDUCT.md)和[许可证](LICENSE)

Before opening a PR, link the smallest relevant public evidence unit and state what was actually checked. Distinguish the requested cutoff, observed interval and dated correction

提交前链接最小的公开证据单位，写明实际做过的检查，区分目标截点、实际观测区间与纠正日期

Use the [repository snapshot template](templates/software-ecosystem/repository-snapshot.en.md) for a one-time public inventory; use the weekly template only for a defined reporting period. A maintainer may merge a bounded record without independently reproducing the behavior it describes

单次公开仓库截面用[对应模板](templates/software-ecosystem/repository-snapshot.zh-CN.md)，有明确周窗口才用周报模板；维护方合并一份有界记录，不代表已独立复现该记录描述的行为

## Repository infrastructure

See the [GitHub contribution and automation index](.github/INDEX.md) for the local template, workflow and maintenance boundaries. The repository-root README remains the public project entry point.
