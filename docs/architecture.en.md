# Orbis Organizations Research Architecture

## Research identity

Two independent research tracks share a methodological foundation — cross-track linkage is an optional evidence-governed relationship, not a third track

## A — Software Ecosystem Evolution

Study organizations, projects, repositories, packages, components, dependencies, governance, contributions, maintenance, releases, version identity, distribution, preservation, and evidenced adoption

The entity model is relational rather than a fixed hierarchy — one project may span multiple repositories and organizations, and one repository may participate in multiple projects

Repository events establish repository-level events only — they do not independently establish project health, contributor productivity, organizational intent, adoption, or impact

## B — AI Systems in Organizational Environments

Study identified AI systems as deployed and operated within organizational or operational contexts

Observe organizational purpose and accountability, system and deployment identity, workflows, model and agent identity, harness and context assembly, memory and tools, permissions and approval, runtime events and state continuity, durable effects and recovery, human collaboration, maintenance, and lifecycle change

A model response is not an executed action — a tool response is not proof of a durable external effect — a completion message is not independent acceptance evidence

### Agent Asset / Personalization Plane

Rules and documents; identity and memory; tasks and sessions; sandbox and execution environment; capabilities and connections; data and artifacts; operations and maintenance

### Security / Trust & Control Plane

INSPECT → TRACE → INSTRUMENT; ALLOW / DENY / MODIFY; PASS / RETRY / DEGRADE; Collector / Fuser / Verifier; permissions, approvals, decision records, revocation, rollback, provenance, and verifier independence

These are analytical lenses, not mandatory fields for every case and not a claim that Orbis implements an Agent runtime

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

## Governance and implementation boundary

Prefer append-only history — correct errors through explicit correction, reconciliation, amendment, or deviation records

Keep planned work separate from completed work — preserve failed, blocked, partial, and inconclusive outcomes

This repository defines research scope and reusable records — it does not claim to operate a collection service, AI runtime, instrumentation pipeline, database, automated verifier, or scheduled workflow
