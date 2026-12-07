# Controlled AI Systems Experiment

Use this template to specify a comparison before execution and report results after evidence has been collected. Keep the experiment protocol separate from the detailed runtime trace; link each run to its Runtime Episode Record.

## Study definition

- Study ID:
- Research question:
- Falsifiable hypothesis and expected counter-result:
- Target AI system and organizational context:
- Responsible researcher/team:
- Independent reviewer, if applicable:
- Study status: Designed / Approved / Running / Completed / Inconclusive / Stopped.
- Protocol or preregistration reference, if any:
- Planned observation period:

## Experimental design

- Design type: Controlled comparison / Repeated measures / Observational comparison / Other.
- Unit of analysis:
- Control condition:
- Treatment condition(s):
- Independent variable(s): State exactly what changes.
- Fixed factors: Model/deployment, agent/framework, harness, context, memory, tools, permissions, task, environment, and other factors intended to remain constant.
- Potential confounders:
- Assignment and run order:
- Randomization method, if used:
- Planned repetitions/sample size and rationale:
- Stopping rule:
- Inclusion and exclusion rules defined before execution:

If multiple factors change together, do not attribute the observed difference to one factor without a design that isolates it.

## Task and system specification

- Task or benchmark definition:
- Input fixture/dataset identity and access:
- Required output or artifact:
- Acceptance criteria defined before execution:
- Prohibited actions and permission profile:
- Human approval or intervention rule:
- Valid terminal-state definition:
- Failure, timeout, and incomplete-run definitions:
- System/model/tool/configuration identities needed for reproduction:

Record exact subject versions or deployment identities when they affect the result. Do not include sensitive prompts, personal data, or credentials in public materials.

## Measures and analysis plan

Define measures before looking at results. Do not use the examples below as a mandatory metric set.

| Measure ID | Operational definition and formula | Unit and denominator | Source/evidence | Missing-data rule | Planned analysis |
|---|---|---|---|---|---|
| Stable ID | What is measured and how it is calculated | Unit, cohort, denominator | Runtime episodes or other sources | Exclude / retain / classify as missing, with rationale | Summary, comparison, uncertainty, or other method |

Also record, when applicable:

- Primary and secondary outcomes:
- Aggregation method:
- Statistical method and uncertainty interval:
- Multiple-comparison handling:
- Qualitative coding method:
- Analysis decisions made after seeing the data:

If an analysis decision is made after observing results, mark it as post hoc.

## Execution register

Record every planned run, including failures and deviations.

| Run ID | Condition | Runtime Episode ID | Start/end time | Status | Protocol deviation |
|---|---|---|---|---|---|
| Exact run reference | Control/treatment | Link to the runtime episode | Timestamp and timezone | Completed / Partial / Failed / Blocked / Cancelled / Timed out | Record deviation or None observed |

## Results

- Planned runs:
- Attempted runs:
- Completed runs:
- Valid runs under the predefined rules:
- Failed, blocked, cancelled, or timed-out runs:
- Excluded runs and predefined reasons:
- Missing or incomplete observations:
- Results by condition, with denominator:
- Variation and uncertainty:
- Protocol deviations:
- Verification result:

Do not silently discard failed runs or change the denominator after seeing the results.

## Interpretation and validity

- Result relative to the hypothesis:
- Difference observed between conditions:
- Alternative explanations:
- Confounders and design limitations:
- Whether the independent variable was isolated:
- Whether causal interpretation is supported:
- Results that did not reproduce:
- Limits on generalization to other systems, tasks, organizations, or environments:

A difference between conditions does not establish causality when other factors differ or the collection is incomplete.

## Artifact and result validation

Keep these statuses separate; do not collapse them into one "reproducible" label.

- Artifact availability: Public / Restricted reviewer access / Unavailable / Not applicable.
- Artifact identity and persistent location:
- Artifact evaluation: Not evaluated / Evaluated functional / Evaluated reusable / Other, with reviewer and evidence.
- Result validation: Not independently checked / Reproduced using supplied artifacts / Replicated independently / Inconclusive.
- Reproduction procedure and environment:
- Differences from the original run and their impact:

Use these labels descriptively. Do not claim an ACM badge or formal external review unless that review was actually awarded.

## Privacy, limitations, and conclusion

- Data access, privacy, and retention restrictions:
- Measurement and instrumentation limitations:
- Model/service changes during the study:
- Unresolved questions:
- Conclusion supported by the design:
- Follow-up experiment or independent replication:

Distinguish observed results, supported interpretations, and unresolved hypotheses. Do not generalize beyond the tested system, task set, sample, environment, and conditions.
