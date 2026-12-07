# Project Observation Record

Use this record to observe the evolution of a software project or ecosystem over time. A project may span multiple repositories and organizations. Define the entities and relationships included in the observation; do not assume that one repository represents the whole project.

## Project identity and boundary

- Project name and canonical reference:
- Project owner, steward, or governance body:
- Organizational relationship, if established:
- Evidence for ownership or organizational relationship:
- Included repositories, packages, services, or components:
- Excluded entities and reasons:
- Unit of analysis: Project / Repository / Organization / Component / Other.
- Observation start and current cutoff:
- Timezone:

Record an organizational relationship as a source-backed relationship, not an inferred label. If ownership, sponsorship, governance, or control cannot be established, state Unknown.

## Entity and relationship register

| Entity ID | Entity type | Canonical identity | Relationship to project | Evidence |
|---|---|---|---|---|
| Stable local reference | Organization / Repository / Package / Service / Release / Other | Exact URI or identifier | Maintained by / governed by / included in / depends on / distributed through / other | Evidence record ID |

Use exact repository and package identities. Record the source for each material relationship.

## Observation design

- Research question or observation purpose:
- Included dimensions: Software change / Maintenance / Governance / Collaboration / Release and distribution / Dependency / Service operation / Adoption / Other.
- Sources and collection method:
- Inclusion and exclusion rules:
- Baseline snapshot and identity:
- Current observation window:
- Previous comparable window:
- Collection coverage and known gaps:
- Metric definitions and denominators, if used:

Select only dimensions supported by available sources. Do not turn the full list into mandatory fields.

## Longitudinal observation log

| Event time | Entity ID | Change or state transition | Source evidence ID | Collected at | State at cutoff |
|---|---|---|---|---|---|
| Source event time | Exact entity reference | Source-supported change | Evidence record ID | Collection timestamp | Verified current state or Unknown |

Keep event time, collection time, and state-at-cutoff distinct. Keep raw event counts, normalized observations, derived measures, and displayed summaries separate.

## Current observed state

Summarize only what the collected evidence supports:

- Development and release activity:
- Open work and maintenance state:
- Architecture, interface, and dependency changes:
- Governance and decision records:
- Collaboration and contribution processes:
- Distribution, service operation, or adoption evidence, if collected:
- Unknown or unobserved dimensions:

Do not infer project health from activity volume alone. CHAOSS metrics are context-dependent; repository roles, automation, release practices, and project purpose affect interpretation. Do not use this record to rank individual contributors or measure their productivity.

## Analysis and follow-up

- Changes that persist across observation periods:
- Temporary or isolated changes:
- Alternative explanations:
- Evidence needed to distinguish them:
- Questions for the next observation:
- Re-check or replication procedure:

## Optional relationship to AI runtime research

Complete only when an identifiable runtime event or artifact is traceable to this project.

- Runtime evidence ID:
- Runtime system/run/trace reference:
- Artifact identity:
- Repository/commit/PR/release reference:
- Evidence establishing the connection:
- Relationship status: Candidate / Evidence-linked / Unresolved / Rejected.

Do not include a default AI-participation field in software ecosystem observations. Do not infer AI use from repository activity, a PR description, or a project statement without supporting evidence.

## Reporting boundary

State which entities, relationships, sources, time periods, and dimensions this record covers. Do not generalize beyond the observed sample without a separate sampling and comparison design.
