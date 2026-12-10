# Orbis Organizations Research Architecture

## Research identity

Two independent research tracks share a methodological foundation — cross-track linkage is an optional evidence-governed relationship, not a third track

GitHub is the first observation source — no additional platform access or organizational internal data is assumed

## A — Software Ecosystem Evolution

Study organizations, projects, repositories, packages, components, dependencies, governance, contributions, maintenance, releases, version identity, distribution, preservation, and evidenced adoption

The entity model is relational rather than a fixed hierarchy — one project may span multiple repositories and organizations, and one repository may participate in multiple projects

Repository events establish repository-level events only — they do not independently establish project health, contributor productivity, organizational intent, adoption, or impact

## B — Agent Execution Provenance & Runtime Verification

Study agents working in repository workflows, with Orbis itself as the initial research setting

- **AI Runtime Dynamics** — trace one identified attempt from its inputs and observable actions to state change, human intervention and a bounded outcome
- **AI in Software Ecosystem Evolution** — follow attributed artifacts through review, revision, adoption, withdrawal or maintenance, and assess whether evidenced changes to the work environment were encountered in a later run

Keep agent claims, requests, observed execution, effects, agent-led checks and independent acceptance separate; a later action is not evidence of causation by itself

## Shared research method

Research question → Protocol → Source collection → Raw observation → Normalized or derived observation → Analysis → Interpretation → Verification → Conclusion

Keep source evidence, raw observations, normalized observations, derived results, analysis, interpretation, hypotheses, and conclusions distinct

A source citation establishes provenance, not truth — successful retrieval does not establish complete coverage — successful execution does not establish scientific validity

## Time, state, and linkage

Record event, publication or effective, observation, retrieval, collection, state-transition, execution, cutoff, and correction times when relevant

Retain original timestamps and explicit timezones — later retrieval must not be written back as historical state at an earlier cutoff

UNKNOWN, NOT OBSERVED, NOT COLLECTED, UNAVAILABLE, RESTRICTED, PARTIAL, BLOCKED, NOT EXECUTED, and NO CONCLUSION are valid states when accurately described

Missing pages, failed requests, rate limits, inaccessible sources, and incomplete traces must not become numeric zero or negative findings

Link subjects only when both have stable identities and evidence supports the relationship type and temporal scope — shared names, nearby timestamps, organizational proximity, or narrative statements are insufficient

## Maintaining records

Keep the original record and link dated corrections to the affected entry

## Public methodological references

- [W3C PROV-DM](https://www.w3.org/TR/prov-dm/) — distinguish the artifact, the activity and the responsible actor; a provenance link is not evidence that every claim about the artifact is true
- [AgentLogs v2](https://arxiv.org/abs/2608.29204v2) and [GH-AWTrace](https://arxiv.org/abs/2611.06866v1) — distinguish tasks, attempts, logs and outcomes; keep failed attempts and gaps visible
- [Retrospective harness adaptation](https://arxiv.org/abs/2610.34938v1) — separate natural before-and-after observation from controlled comparison, and test whether a change actually reaches a later run

References for the template fields and research design

### Public evidence and record state

Separate the requested historical cutoff, actual read time and correction time. Cite exact artifact versions for replay, and label live snapshots with what was actually observed. Link key claims to their evidence

Publish only reviewable material that is safe to share. Restricted evidence does not substitute for public evidence. Omit credentials, specific privilege levels, private messages and internal configuration

Delivery and independent acceptance have separate states. Add dated readbacks or corrections without overwriting the original observation
