# Research Templates

Orbis Organizations studies software ecosystem evolution and AI system behavior in organizational settings as two distinct research tracks. Each track must be able to produce valid findings independently. Link them only when traceable evidence establishes a specific relationship.

This directory provides a small set of reusable records for that work. It is not a universal compliance checklist or a requirement to collect every possible field.

## Research tracks

### Software Ecosystem Observation

Observe the evolution of software projects and their surrounding ecosystems through public or otherwise authorized evidence. Relevant subjects may include projects, repositories, organizations, governance, contributions, maintenance, releases, dependencies, distribution, and adoption.

A repository event can establish that an event occurred. It does not, by itself, establish project health, developer productivity, organizational intent, or AI participation.

### AI Systems Runtime Research

Observe the behavior of an identified AI system during actual execution in an organizational or operational context. Relevant subjects may include the model, agent, application, harness, context, memory, tools, runtime state, permissions, human decisions, failures, recovery, and generated artifacts.

A model response or completion message is not, by itself, proof that an action executed or that the task's acceptance criteria were met.

### Evidence-linked relationship between tracks

This is an optional relationship, not a third research track. Link the tracks only when an identifiable execution, artifact, or state transition can be followed across both sides—for example, a runtime run produced a specific artifact that can be traced to a repository commit or pull request.

A shared project name, nearby timestamps, or a narrative assertion is not sufficient.

## Template catalogue

| Template | Track | Use |
|---|---|---|
| Evidence record | Shared | Register a source item or observation and define exactly what it supports |
| Research case | Shared | Bound a research question and connect claims to evidence |
| Repository weekly report | Software ecosystem | Report repository events and point-in-time backlog for a defined window |
| Project observation | Software ecosystem | Maintain a longitudinal record of a project and its included entities |
| Runtime episode | AI runtime | Record one actual execution, its events, controls, state changes, and verified outcome |
| Controlled experiment | AI runtime | Specify and report a controlled comparison; link individual runs to runtime episodes |

Chinese counterparts use the same basename with the .zh-CN.md suffix. English and Chinese documents are maintained separately.

## The minimum record contract

For each report or research record, establish:

1. **Subject** — what system, project, repository, run, or artifact is being observed.
2. **Question or purpose** — what the record is intended to answer or document.
3. **Scope** — what is included and excluded, including the unit of analysis.
4. **Time boundary** — event/observation period, timezone, collection time, and data cutoff as applicable.
5. **Method and source** — where the evidence came from and how it was collected.
6. **Evidence** — stable source references for material observations and claims.
7. **Status and completeness** — whether collection or execution was complete, partial, failed, or unknown.
8. **Limits** — what the available evidence does not establish.

Add conditional fields only when the question requires them. Examples include metric denominators, software/model/tool identity, runtime configuration, approval records, statistical analysis, and artifact packaging.

Advanced instrumentation and metadata formats are optional extensions. They must not make ordinary records unnecessarily difficult to complete.

## State vocabulary

Do not leave an ambiguous blank when a field matters. Use a state that describes why a value is absent:

- **Unknown** — not established from the available evidence.
- **Not observed** — the declared search or observation was completed, but the event or property was not found.
- **Not collected** — the item was outside the collection method or scope.
- **Unavailable** — the source or value may exist, but could not be accessed.
- **Restricted** — the information exists but cannot be disclosed in this record; use an access-controlled reference where appropriate.
- **Not applicable** — the field does not apply to this subject or question.

A numeric zero is valid only when collection for the stated scope completed and no qualifying records were found. Never turn missing pages, failed requests, inaccessible repositories, or incomplete traces into zero.

## Evidence and claim discipline

Keep these categories distinct:

- **Direct observation** — a source or trace directly shows the event or value.
- **Source-reported** — a source makes the statement, but the statement has not been independently verified.
- **Derived** — a result calculated from identified observations; record its formula and denominator.
- **Interpretation** — an analyst's explanation of the observations.
- **Hypothesis** — a proposition that still requires testing.
- **Unresolved** — the available evidence does not support a conclusion.

Use stable identifiers and canonical source locations. Prefer immutable references such as commit SHAs, release identifiers, run IDs, trace/span IDs, or archived snapshots when they exist. Do not invent upstream identifiers. If an internal record ID is assigned, identify it as an Orbis record ID.

Use ISO 8601 timestamps with explicit timezones. For normalized comparisons, retain the source timestamp and record the UTC equivalent. Unless a study defines otherwise, use start-inclusive and end-exclusive reporting windows.

## Privacy, ethics, and organizational responsibility

Collect the least sensitive data needed to answer the research question. Do not publish credentials, private prompts, raw memory contents, personal data, private tool arguments, or unrestricted execution traces. Prefer safe summaries and references to access-controlled evidence.

Open-source activity metrics should describe project and community processes, not be repurposed as individual productivity scores or rankings. Consider the privacy, consent, access, retention, and potential misuse of contributor-level data.

For AI systems, record relevant organizational roles, permission boundaries, human oversight, and escalation paths when they affect the observed behavior. Do not turn the whole AI governance framework into mandatory fields for every episode.

## Use and comparison rules

- Separate event counts from point-in-time state snapshots.
- Separate raw source records, normalized observations, derived measures, and displayed summaries.
- Record bot/automation handling where it affects a metric.
- Do not compare projects or periods unless scope, definitions, collection coverage, and time boundaries are comparable.
- Do not infer adoption, acceptance, causality, health, or organizational impact from a merge, a successful tool response, or activity volume alone.
- Keep a failed or incomplete run in the record. Do not silently exclude inconvenient results.
- Record subject software, model, tool, and runtime versions when they affect identity or reproducibility. Templates themselves have no template-version field.

## Design references

These sources inform the recording principles. They are references, not a requirement to implement every framework or schema.

| Practice area | Primary reference | How it informs these templates |
|---|---|---|
| Open-source project metrics and data ethics | [CHAOSS Starter Project Health](https://www.chaoss.community/kb/metrics-model-starter-project-health/), [Issue Response Time](https://www.chaoss.community/kb/metric-issue-response-time/), and [Data Use Awareness Recommendations](https://github.com/chaoss/community/blob/main/data-use-statement.md) | Project-specific metric selection, human-response filtering, privacy, and safeguards against metric misuse |
| Developer measurement | [The SPACE of Developer Productivity](https://doi.org/10.1145/3454122.3454124) | Avoid reducing complex work to one activity metric |
| GitHub data collection | [REST API best practices](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api) and [pagination](https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api) | Stable collection, pagination coverage, conditional requests, and visible error handling |
| AI runtime observability | [OpenTelemetry GenAI agent conventions](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/gen-ai-agent-spans.md) and [tool execution conventions](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/execute-tool.md) | Trace relationships, agent/tool operations, retries, errors, and content minimization; the GenAI conventions are currently marked Development |
| Provenance | [W3C PROV-DM](https://www.w3.org/TR/prov-dm/) and [PROV-O](https://www.w3.org/TR/prov-o/) | A lightweight relationship among entities, activities, responsible agents, and generated artifacts |
| AI organizational context | [NIST AI RMF Playbook](https://airc.nist.gov/airmf-resources/playbook/) | Contextual documentation, roles, human oversight, monitoring, and incident learning; the Playbook is voluntary guidance, not a mandatory checklist |
| Research software identity and reuse | [FORCE11 Software Citation Principles](https://www.force11.org/software-citation-principles), [FAIR4RS Principles](https://doi.org/10.15497/RDA00068), [Citation File Format](https://citation-file-format.github.io/), and [CodeMeta](https://codemeta.github.io/user-guide/) | Attribution, persistent version-specific identification, machine-readable metadata, and provenance; CFF and CodeMeta are optional metadata approaches, not required fields in every record |
| Research artifact packaging | [RO-Crate specification](https://w3id.org/ro/crate/1.3) | Optional structured packaging of datasets, software, people, workflows, and provenance |
| Artifact evaluation | [ACM Artifact Review and Badging](https://www.acm.org/publications/policies/artifact-review-and-badging-current/) | Keep artifact availability, functional evaluation, and result validation as separate claims |

The first implementation is intentionally lightweight. Machine-readable exports, automated instrumentation, formal metric registries, and richer provenance graphs can be added when a real study needs them.
