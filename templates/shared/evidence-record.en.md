# Evidence Record

Use one record for one identifiable source item, observation, execution artifact, or verification result. Split records when sources have different identities or support different claims.

## Record identity

- Evidence ID: Assign a stable identifier that is unique within the study.
- Research track: Software Ecosystem Observation / AI Systems Runtime Research / Cross-track.
- Evidence class: Repository event / source file / release / workflow result / runtime event / human review / artifact / measurement / other.
- Evidence status: Observed / Reported by a source / Inferred / Not observed / Not available / Not applicable.
- Related case or study: Link the case identifier, if one exists.
- Claim or question addressed: State the precise claim this evidence is being used to assess.

## Source identity and time

- Source name and owner:
- Canonical source locator: Exact URL, immutable commit or release reference, run identifier, or access-controlled internal reference.
- Source object identity: Issue number, PR number, commit SHA, release tag, run ID, file path, or equivalent identifier.
- Source access class: Public / Authorized internal / Restricted / Redacted summary.
- Observation time or event interval:
- Collection time:
- Reporting timezone:
- Data cutoff:
- Snapshot identity: Record a commit SHA, release identifier, export checksum, or other stable snapshot reference when available. If none exists, state that it is unavailable.

## Capture and method

- Collection method: API / Web interface / Runtime instrumentation / Export / Manual review / Other.
- Query, filter, or procedure: Record the exact query or a reproducible description of the procedure.
- Collection coverage: State which objects, fields, pages, or event types were included and which were not.
- Transformations: Describe normalization, filtering, redaction, aggregation, or deduplication applied after collection.
- Integrity reference: Provide a checksum or immutable storage reference when one is available. Do not invent one.

## Source-supported observation

Record only what the source directly shows. Include the relevant field values, event, excerpt, or artifact description and point to its exact location.

- Observation:
- Exact source location:
- Completeness: Complete for the stated scope / Partial / Unknown.
- Verification performed:
- Verification result:

## Interpretation — keep separate from observation

- Interpretation:
- Claim strength: Directly observed / Supported inference / Hypothesis / Unresolved.
- Alternative explanations:
- What this evidence does not establish:

## Privacy and access

- Sensitive content present: Yes / No / Unknown.
- Redaction or minimization performed:
- Access and retention restrictions:
- Publicly shareable reference: Yes / No / Summary only.

Do not copy secrets, credentials, private prompts, personal data, or unrestricted internal traces into this record. Point to an access-controlled location and describe only the evidence necessary for the research claim.

## Limitations and follow-up

- Missing fields or unavailable sources:
- Known collection gaps:
- Next verification action:
- Responsible role or person, if appropriate:

## Evidence-use rule

An evidence record supports only the scope and claim that its source and method justify. A timestamp, nearby event, matching project name, or narrative statement does not independently establish causation or cross-track linkage.
