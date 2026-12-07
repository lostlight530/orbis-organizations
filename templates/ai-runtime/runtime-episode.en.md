# AI Runtime Episode Record

Use one record for one identifiable execution episode. An episode may contain multiple model turns, tool calls, retries, human interventions, and state transitions. Do not reconstruct missing events as if they were observed.

## Episode identity and execution boundary

- Episode ID:
- Research case ID:
- Task or request identity:
- Execution start and end:
- Timestamp timezone and clock source:
- Execution environment: Local sandbox / Shared environment / Staging / Production / Other.
- Environment ownership and access class:
- Execution status: Completed / Partially completed / Failed / Blocked / Cancelled / Timed out / Unknown.
- Collection coverage: Full trace for stated scope / Partial trace / Summary only / No trace.

## Organizational context

- Organization or project context:
- User or operator role:
- Agent role:
- Relevant authority and permission boundary:
- Approval requirements:
- Human handoff or escalation path:
- External dependencies:
- Applicable policies or task constraints:
- Context not available to the observer:

Do not include private organizational data or credentials. Use stable references to access-controlled records.

## AI system identity

Record enough configuration to distinguish the system that actually ran from another system with the same display name.

- Model provider and model identity:
- Model release or deployment identifier, if exposed:
- Agent or application identity:
- Agent framework and release or commit:
- Harness configuration identity:
- System code commit or deployment identity:
- Context and memory configuration reference:
- Tool registry and tool identities:
- Tool release or API version where relevant:
- Runtime and execution environment:
- Relevant sampling, retry, timeout, and concurrency settings:
- Configuration fields that were unavailable:

Do not copy full private prompts, memory contents, credentials, or sensitive tool arguments into a public record. Record safe configuration identifiers and restricted evidence references instead.

## Task and acceptance conditions

- Task objective:
- Input source references:
- Required output or artifact:
- Acceptance criteria defined before execution:
- Prohibited actions or constraints:
- Expected human approval points:
- Definition of a valid terminal state:

## Ordered runtime events

Record events in observed order. Use one row per event and preserve the original event identity where available.

| Sequence | Event time | Actor | Event or action | Input reference | Output or artifact reference | State before and after | Authorization or human decision | Evidence ID |
|---|---|---|---|---|---|---|---|---|
| Record observed sequence | Exact timestamp | Model / Agent / Tool / Human / Runtime / External system | Describe the observed event | Safe source reference | Safe result reference | Record the observed transition or Unknown | Record approval, denial, modification, or Not applicable | Link evidence |

Distinguish a requested tool call from an executed tool call, and an attempted action from a confirmed side effect. Record retries and duplicate attempts separately.

## Human intervention and handoff

- Intervention occurred: Yes / No / Unknown.
- Intervention trigger:
- Human role:
- Decision: Approved / Denied / Modified / Took over / Requested clarification / Other.
- Decision time:
- State presented to the human:
- State after the decision:
- Handoff recipient and acceptance evidence:
- Work remaining after handoff:

A handoff is not complete merely because a message was sent. Record acceptance or continued ownership only when there is evidence.

## Outcome and verification

- Reported outcome by the AI system:
- Observed terminal state:
- Artifact identity and location:
- Verification procedure:
- Verification result: Passed / Failed / Partial / Not run / Unknown.
- Independent reviewer or verifier:
- Downstream acceptance or use evidence:
- Follow-up maintenance or correction evidence:

Keep the AI's completion statement separate from independently verified completion. A successful tool response does not by itself prove that the task's acceptance criteria were met.

## Failure, retry, and recovery

Record each failure or interruption, its observed trigger, recovery action, and final state. If no failure was observed, state that the collected trace contains no observed failure; do not claim that the system is failure-free.

## Analysis and limits

- Directly observed behavior:
- Interpretation:
- Alternative explanations:
- Missing events or trace gaps:
- Claims this episode supports:
- Claims this episode does not support:
- Privacy and retention constraints:

## Optional software-ecosystem linkage

Complete only if the episode produced an identifiable artifact that can be followed in the software ecosystem.

- Artifact identity:
- Repository, Issue, PR, Commit, or Release reference:
- Evidence connecting this episode to the artifact:
- Subsequent review, revision, acceptance, rejection, merge, release, or maintenance evidence:
- Linkage status: Candidate / Evidence-linked / Unresolved / Rejected.

Do not infer a repository contribution from a runtime trace without an artifact link, and do not infer a runtime episode from a PR without execution evidence.
