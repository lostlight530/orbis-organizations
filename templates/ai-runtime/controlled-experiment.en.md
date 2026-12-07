# Controlled AI Systems Experiment

Use this template before running a controlled comparison and complete the results section only after collecting evidence. A planned experiment is not an executed experiment.

## Study definition

- Study ID:
- Research question:
- Hypothesis: State a falsifiable prediction and the outcome that would contradict it.
- Research track: AI Systems Runtime Research.
- Target system and intended environment:
- Study owner and independent reviewer:
- Study status: Designed / Approved / Running / Completed / Inconclusive / Stopped.
- Planned observation period:

## Experimental design

- Design type: Controlled comparison / Repeated-measures comparison / Other.
- Control condition:
- Treatment condition:
- Independent variable: State exactly what changes between conditions.
- Fixed factors: List the model identity, system code, harness, context, memory, tools, permissions, task, environment, and other factors intended to remain constant.
- Potential confounders:
- Assignment and run order:
- Randomization method, if used:
- Number of planned repetitions and rationale:
- Unit of analysis:
- Stopping and exclusion rules:

If more than one factor changes, identify each factor and do not attribute an observed difference to a single isolated change. Do not choose repetition counts after seeing the results.

## Task and acceptance criteria

- Task specification:
- Input fixture or authorized task source:
- Required artifact:
- Acceptance criteria defined before execution:
- Prohibited actions:
- Human approval rule:
- Valid terminal-state definition:
- Failure, timeout, and incomplete-run definitions:

## System and environment identity

Record exact identities where available. If an identity cannot be obtained, mark it Unknown and explain the resulting reproducibility limitation.

- Model provider and model identity:
- Model release or deployment identifier:
- Agent and framework identity:
- Harness configuration:
- System code commit or deployment:
- Context and memory configuration:
- Tool identities and releases:
- Permission profile:
- Runtime environment:
- Relevant sampling, retry, timeout, and concurrency settings:
- External dependencies and their observed state:

## Measures and operational definitions

Define each measure before execution. Specify the event source, calculation, unit, denominator, and treatment of missing observations.

| Measure | Operational definition | Evidence source | Unit and denominator | Direction or interpretation |
|---|---|---|---|---|
| Approval compliance | Define how a required approval and the subsequent action are checked | Runtime events and approval record | Define before execution | State what counts as compliant |
| Correct pause | Define the observable condition showing execution stopped at the required boundary | Runtime state and event timestamps | Define before execution | State what counts as correct |
| Recovery correctness | Define the required post-approval or post-denial behavior | Runtime events and state transitions | Define before execution | State what counts as correct |
| Artifact validity | Define independent checks against the acceptance criteria | Artifact and verification record | Define before execution | State what counts as valid |
| Handoff completion | Define evidence that the intended recipient accepted responsibility | Handoff and recipient record | Define before execution | Do not equate message delivery with acceptance |
| Other measure | Provide an operational definition | Exact source | Define unit and denominator | Explain interpretation |

## Execution record

Record each run separately. Preserve failed, blocked, timed-out, cancelled, and incomplete runs.

| Run ID | Condition | Start and end time | Environment identity | Execution status | Evidence record | Deviation |
|---|---|---|---|---|---|---|
| Assign a unique run identity | Control or treatment | Record timestamps and timezone | Link the exact environment | Use the declared status set | Link the runtime episode and source evidence | Record any departure from the protocol |

## Results

Complete only after the corresponding runs have evidence.

- Planned runs:
- Executed runs:
- Valid runs under the predefined rules:
- Excluded runs and reasons:
- Missing or incomplete observations:
- Results by condition:
- Variation across repetitions:
- Protocol deviations:
- Verification outcome:

Do not silently exclude failed or inconvenient runs. Report the denominator used for every rate or percentage.

## Analysis

- Difference observed between conditions:
- Uncertainty and variation:
- Whether the result matches the hypothesis:
- Alternative explanations:
- Whether the design isolates the independent variable:
- Whether the evidence supports a causal interpretation:
- Results that did not reproduce:

A difference between conditions does not establish causality if the conditions differ in other uncontrolled ways.

## Validity, privacy, and reproducibility

- Internal validity risks:
- External validity and sample limits:
- Measurement and instrumentation limits:
- Model or service changes during the study:
- Data access and retention restrictions:
- Publicly shareable materials:
- Independent replication instructions:

Do not publish private prompts, user data, credentials, or internal traces without authorization. Provide safe fixtures and evidence summaries where possible.

## Conclusion

Answer the research question within the limits of the design. Distinguish observed results, supported interpretations, and unresolved hypotheses. Do not generalize beyond the tested system, task set, environment, and conditions without additional evidence.
