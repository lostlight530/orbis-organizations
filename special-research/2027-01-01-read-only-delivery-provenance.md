# Verifying delivery provenance in delegated read-only research | 多智能体只读科研的交付溯源与证据一致性

## 2027-01-01 分受众入口 | Audience navigation

- 零基础：[从一句“已经查过”说起](2027-01-01-read-only-delivery-provenance-reader.md)
- 研究者：本文原有 Evidence relationship、Review procedure and result 及 Preservation and disclosure 三节承载材料关系和复核范围
- Agent：先阅读正文对来源与回执的对应规则，再使用 [JSONL合成样例](2027-01-01-delivery-rule-fixtures.jsonl) 中的 `fixture_id` 与 `expected` 理解判定条件
- 爬虫：[专题清单](audience-manifest.json) 区分真实事后研究与独立合成数据
- 脚本：[CSV](2027-01-01-delivery-rule-fixtures.csv) 和 JSONL 是同一8条规则样例，[JSON Schema](2027-01-01-delivery-rule-fixtures.schema.json) 用于逐条校验

Research review: 2027-01-01 (Asia/Shanghai) · Special research applying Track B methodology · Bounded retrospective case

## From a report to an attributable result | 从报告到可归属的结果

A coordinated research task can return a coherent summary even when its individual workers have acquired different evidence. The relevant engineering question is whether a particular assertion in the delivered report can be traced to the work that supports it. Parallelism, a completed task indicator and the quality of prose are not substitutes for that relationship.

This review uses the Orbis-local portion of a real delegated, read-only repository investigation. It examines the handoff between a worker's source acquisition, a worker report and a consolidated report using retained evidence, without repeating the original investigation. The review concerns our own method of accepting an evidence-linked delivery, not the comparative quality of an executing service.

多智能体能够将独立采集的材料汇入同一份报告，但报告写得完整并不能直接说明每项判断都有对应的阅读行为，科研验收需要认识任务、执行、原始对象、派生报告以及后续复核之间的关系

本专题取一次真实只读委托中的 Orbis 自身子任务，研究从来源采集到分工交付再到汇总核验的过程，不扩展为其他仓库的运行研究，不产生新的定期任务或主运行事件编号

## Evidence relationship | 证据关系

The case separates five objects rather than treating the final text as the execution record.

| Object | What it establishes | What it does not establish |
| --- | --- | --- |
| Bounded task | Intended subject and read-only authority | An action took place |
| Fixed source identity | Repository, immutable revision and file path | Source was actually retrieved |
| Acquisition receipt | Attributable request and returned content | Every statement about that content is correct |
| Worker and consolidated reports | What was delivered and how the source reference was carried forward | Coverage of every file or successful execution of referenced software |
| Separate review | Consistency of a specified evidence relationship | General correctness, independent scientific acceptance or new historical execution |

A source reference is accepted for the narrow acquisition claim only if its subject, revision and full path match an attributable retrieval with a nonempty successful outcome. A report containing a link without a matching receipt remains a report-level assertion. A changed revision is not interchangeable with an earlier one, even when the filename is unchanged.

The worker report and consolidated report are checked separately. A reference shared by both reports is one evidentiary relationship, not two independent observations. An archive manifest checks preservation of the retained bytes; it does not establish that every original response was complete or that a claim was scientifically validated.

## Review procedure and result | 复核方法与实际结果

The review was performed on the privately retained delivery and evidence inventory. The selected Orbis references in the consolidated report were compared with the worker report, then matched to successful, nonempty source-read receipts using the full source identity and the corresponding request/result association. All references in that selected set matched at both levels. Private archive integrity was checked separately. Neither the producing investigation nor the referenced software was rerun.

For the bounded relationship, let `R` be the distinct source references in the selected consolidated-report subsection and `W` those in the worker report. Let `A` contain only source identities with a matched, successful, nonempty acquisition receipt from the relevant worker. The acceptance set is `R ∩ W ∩ A`. The observed selected set met `R ⊆ W ∩ A`. This result concerns the selected references; it is not a denominator of every available file or all conclusions in the reports.

A compact implementation-independent decision rule is:

```text
if reference not in worker_report:
    return UNRESOLVED_REPORT_LINEAGE
if no attributable receipt with the same subject, revision and path:
    return UNRESOLVED_ACQUISITION
if receipt outcome is not successful or returned content is empty:
    return UNRESOLVED_ACQUISITION
return SUPPORTED_SOURCE_ACQUISITION
```

The selectors and associations were actually checked in the retained records. The following counterexamples are illustrative boundary conditions for reusing the rule, not additional observed incidents.

| Illustrative case | Expected narrow outcome |
| --- | --- |
| Same source identity, both reports, successful nonempty receipt | Supported source acquisition |
| Same filename, different revision | Unresolved acquisition |
| Present in consolidated report but absent from worker report | Unresolved report lineage |
| A matching request with no retained successful response | Unresolved acquisition |

这里的关键不是统计执行者做了多少事，而是确认交付中的指定来源能否向前追溯至分工报告与实际读取回执，复核结果支持所选来源的取得关系，不将来源取得扩大解释为全文审计、系统运行成功或科研结论成立

## Preservation and disclosure | 保管与公开边界

The public record preserves the question, the decision rule, the bounded finding and the distinctions necessary to interpret it. The original and derived evidence remain in private custody. Provider and model identities, account and session identifiers, private configuration, raw logs, exact workload fingerprints and detailed internal measurements are omitted. This record does not assert public replayability of the withheld acquisition receipts. A reviewer with separately authorized access could recompute the relationship from the retained evidence; a public reader can assess the method and reproduce the decision rule on their own evidence.

A retrospective review does not create a second original execution. It neither changes the repository observation sample nor registers the larger delegated workload as an Orbis runtime episode. The existing Track B identity and acceptance rules continue to apply.

本次仅公开科研方法、限定范围的实际复核结果与解释边界，原件及派生证据独立保管，不披露执行平台、模型、内部配置及日志，不建立可反向关联原运行的公开标识，也不将保管层校验冒充公开可复现性

## Research significance | 研究意义

Task coordination is useful when it preserves a verifiable route from a delegated action to a claim, not merely when it collects polished outputs. For future read-only investigations the same small acceptance rule can be applied at delivery time, with source acquisition, interpretation and later review kept separate. This case demonstrates feasibility for the selected evidence relationships only; it does not establish a general reliability rate or an evaluation of any product.

本专题确立的是一项有界的交付核验实践：先确认证据身份与取得关系，再判断文本主张及验收条件，避免把协作规模、产物数量或流程完成状态直接等同于科研质量

## Reusing the acceptance rule | 双受众与离线复用

Human readers can use the evidence relationship table when deciding whether to accept a delegated research delivery. Machine consumers can test the narrow rule's decision boundaries using a deliberately synthetic fixture set, without access to the private evidence of the real case.

- [JSONL illustrative fixtures](2027-01-01-delivery-rule-fixtures.jsonl) — eight artificial cases covering identity, lineage, missing, unsuccessful and empty responses
- [CSV decision table](2027-01-01-delivery-rule-fixtures.csv) — the same artificial cases for spreadsheet or query-based inspection; `null` means no returned-content observation in the missing-response example
- [JSON Schema](2027-01-01-delivery-rule-fixtures.schema.json) — structural contract for illustrative records, not a schema of any actual runtime trace

These data are **SYNTHETIC_ILLUSTRATION**, not redacted records of the original execution. Their outcome labels express the expected result of the rule; they expose neither actual source identifiers nor details of the original workload. In particular, a missing receipt and an unsuccessful receipt both remain unresolved for acquisition, but are different input states.

A reference implementation of the decision rule for these public fixtures is:

```python
def decision(row):
    if not row["in_worker_report"]:
        return "UNRESOLVED_REPORT_LINEAGE"
    identity = all(row[field] for field in (
        "attributable", "same_subject", "same_revision", "same_path"
    ))
    if not identity or row["receipt_state"] != "SUCCESS" or row["nonempty"] is not True:
        return "UNRESOLVED_ACQUISITION"
    return "SUPPORTED_SOURCE_ACQUISITION"
```

人类可以通过本文理解交付边界，程序可以使用明确标为合成的测试数据检验判定规则，两个表达不把私有案例重新发布，也不由合成数据产生新的实际运行发现

On January 1, both public fixture formats were actually evaluated with the same local SQL decision rule, and all eight artificial cases matched the expected outcome in both representations. Schema and field-by-field correspondence were also checked in Python. This verification tests the published illustrative rule, not any private executing system or its underlying evidence. No hosted inference was invoked.

本轮合成样例8/8符合预期，两种公开格式的规则输出一致，只验证本文公开判定方法，不回推任何私有运行结果
