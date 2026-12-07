# AI Runtime Episode Record

Use one record for one identifiable execution episode. The record describes observed runtime behavior, not what the system was expected or instructed to do. Preserve failed, blocked, cancelled, and incomplete executions.

## Episode identity and capture

- Orbis episode ID:
- Research case ID:
- Task or request reference:
- Source run/execution ID, if supplied:
- Trace ID, if instrumented:
- Start and end timestamps:
- Timezone and clock source:
- Execution environment: Local / Shared / Staging / Production / Other.
- Execution status: Completed / Partial / Failed / Blocked / Cancelled / Timed out / Unknown.
- Capture coverage: Full for stated scope / Partial / Summary only / No trace.
- Collection method and collected-at time:

Do not invent provider, session, trace, or span identifiers. If the runtime does not expose an identifier, state that it is unavailable. An Orbis episode ID identifies this record; it is not an upstream run ID.

## Organizational and authority context

- Organization, project, or operating context:
- Intended use and task context:
- Operator/user role:
- Accountable system owner or responsible role, if known:
- Agent role:
- Permission boundary and available capabilities:
- Approval or escalation requirement:
- Human oversight role and handoff path, if applicable:
- External systems or dependencies:
- Relevant policies or task constraints:
- Context unavailable to the observer:

Record roles and authority only to the level needed to interpret the episode. Do not publish private organizational information or credentials.

## Executed system identity

Record exact identities when they affect interpretation or reproduction.

- Model provider and model identifier:
- Model deployment/release identifier, if exposed:
- Agent/application identity:
- Framework and deployment or commit identity:
- Harness and configuration reference:
- System code commit or deployment identity:
- Context assembly policy/configuration reference:
- Memory system and policy reference:
- Tool registry and tool identities:
- Tool API/release identifiers, where relevant:
- Runtime and execution environment:
- Relevant sampling, retry, timeout, and concurrency settings:
- Unknown or unavailable configuration fields:

Do not substitute a model family name for the actual deployed model identifier when a more specific identity is available.

## Context, memory, and state continuity

Record references and operations, not sensitive content.

- Input/task source references:
- Context sources or retrieved artifact IDs:
- Context selection/assembly method:
- Memory operations observed: Read / Search / Write / Update / Delete / None observed.
- Memory source or record references, if safe to disclose:
- Session/conversation identifier, only if supplied by the system:
- State/checkpoint identifier:
- State persisted across turns or runs:
- Resume/recovery reference:
- Missing state or continuity evidence:

Do not copy raw prompts, user messages, private memory records, or retrieved sensitive content into a public record. Prefer safe metadata and access-controlled references.

## Ordered runtime events

Use one row per observed event. Preserve source event identifiers and parent/child relationships when available.

| Sequence | Event time | Trace/span/parent ID | Actor and operation | Attempt and outcome | State transition | Authorization or human decision | Artifact/evidence reference |
|---|---|---|---|---|---|---|---|
| Observed order | Exact timestamp | Source IDs or Unavailable | Model / Agent / Workflow / Tool / Human / Runtime / External system | Requested / Attempted / Executed / Succeeded / Failed / Cancelled | State before → after, or Unknown | Allowed / Denied / Modified / Escalated / Not applicable | Exact safe reference |

Distinguish:
- a proposed or requested tool call from an executed call;
- an attempted action from a confirmed external side effect;
- a successful tool response from verified task completion;
- a retry from a new logical operation;
- a sub-agent or workflow transfer from an ordinary tool response.

Record failed attempts and retries; do not collapse them into one success event. If no trace instrumentation exists, use a clearly identified event sequence rather than fabricated trace IDs.

## Human intervention and control

- Intervention status: Observed / Not observed / Unknown.
- Trigger and policy boundary:
- Human role:
- Decision: Approved / Denied / Modified / Took over / Requested clarification / Other.
- Decision timestamp:
- Information and state presented to the human:
- Runtime behavior after the decision:
- Handoff recipient and acceptance evidence:
- Remaining work and owner after handoff:

A message sent to a person is not proof that the person accepted responsibility. Record the acceptance event or state that it is unknown.

## Outcome and independent verification

- AI-reported outcome:
- Observed terminal state:
- Required artifact and exact identity:
- Acceptance criteria defined before execution:
- Verification procedure and verifier:
- Verification result: Passed / Failed / Partial / Not run / Unknown.
- Downstream acceptance or use evidence, if available:
- Follow-up correction or maintenance evidence:

Keep the system's completion claim separate from independently verified completion.

## Failure, recovery, and limits

- Failure, interruption, or unexpected behavior:
- Observed trigger and error classification:
- Retry, rollback, checkpoint, or recovery action:
- Final state after recovery:
- Missing events or trace gaps:
- Directly observed behavior:
- Interpretation and alternative explanations:
- Claims this episode supports and does not support:
- Privacy, access, and retention restrictions:

If no failure appears in the collected trace, state only that no failure was observed within the captured scope.

## Optional software-ecosystem linkage

Complete only when this execution produced an identifiable artifact that can be followed in the software ecosystem.

- Artifact ID, URI, or digest:
- Repository and commit/PR/release reference:
- Evidence connecting this run to the artifact:
- Subsequent review, acceptance, rejection, merge, release, or maintenance evidence:
- Linkage status: Candidate / Evidence-linked / Unresolved / Rejected.

## Observability mapping note

When OpenTelemetry is available, preserve trace, span, parent, operation, status, and error relationships using the instrumentation's actual identifiers. The current GenAI semantic conventions are marked Development; treat them as an interoperability reference, not a stable mandatory schema. Sensitive content capture should remain disabled by default unless explicitly authorized.
