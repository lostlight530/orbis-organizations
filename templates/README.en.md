# Research Templates

This directory contains reusable templates for the two independent research tracks of Orbis Organizations.

## Research tracks

### Software Ecosystem Observation

Observe software projects and open-source ecosystems through their public and authorized records. This track can produce useful findings and deliverables without evidence of AI participation.

Its first practical output may be a repository report that explains what changed during a defined period, what remains open, and which records deserve follow-up.

### AI Systems Runtime Research

Study how an identified AI system behaves during actual execution in a defined environment. Runtime claims require execution evidence. A repository event, a PR description, or a statement that AI was used is not by itself a runtime trace.

### Optional cross-track research

The tracks may be linked when evidence identifies a concrete relationship, such as a runtime episode producing an artifact that can be followed through a repository review and release lifecycle. Shared repository names or nearby timestamps alone do not establish that relationship.

## Template catalogue

| Template | Track | Use |
|---|---|---|
| Evidence record | Shared | Register one source or observation and state exactly what it supports |
| Research case | Shared | Assemble a bounded, evidence-backed case without forcing cross-track linkage |
| Repository weekly report | Software ecosystem | Report activity and follow-up items for one repository and one explicit time window |
| Project observation | Software ecosystem | Maintain a longitudinal record for a project and its included repositories |
| Runtime episode | AI runtime | Record one actual AI-system execution, its events, interventions, and verified outcome |
| Controlled experiment | AI runtime | Specify and report a controlled comparison of AI-system behavior |

Chinese-language counterparts use the same basename and the .zh-CN.md suffix. English and Chinese files are maintained separately; do not combine both languages into one template.

## Completion rules

1. Identify the observation target and scope before collecting data.
2. Record the observation window, timezone, collection time, and data cutoff separately.
3. Link each material finding to an exact source, artifact, run, or local evidence reference.
4. Separate source-supported observations from analyst interpretation and hypotheses.
5. Use explicit states such as **Unknown**, **Not observed**, **Not available**, and **Not applicable**. Do not turn missing data into zero.
6. Do not infer AI participation from a repository event unless evidence supports the attribution.
7. Do not infer adoption, acceptance, causality, or organizational impact from a merge or a successful run alone.
8. Do not place secrets, personal data, private prompts, credentials, or unrestricted internal traces in public records. Use an access-controlled reference and a safe summary where necessary.
9. Preserve the exact identity of observed software, model, tool, and runtime configurations when those identities affect reproducibility. The templates have no template-version field; observed subject versions remain valid research data.
10. If a section does not apply, state why. If it cannot be verified, state what evidence is missing.

## Reporting conventions

- Use ISO 8601 timestamps with an explicit timezone. Use UTC for normalized comparisons.
- Define reporting windows as start-inclusive and end-exclusive unless the study states another rule.
- Distinguish an observed count of zero from unavailable or incomplete collection.
- Keep raw-source references, normalized observations, derived metrics, and conclusions distinguishable.
- When comparing periods, confirm that scope, query logic, timezone, and collection coverage are comparable.

These templates define recording practices. They do not assert that any particular data source is connected, any experiment has run, or any organization has adopted Orbis.
