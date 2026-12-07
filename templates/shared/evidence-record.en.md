# Evidence Record

Create one record for one identifiable source item or observation. Use a separate record when the source identity, collection method, or observation differs. A record documents evidence; it does not automatically prove the analyst's claim.

## Record identity

- Orbis evidence ID:
- Track association: Shared research infrastructure / Software Ecosystem Observation / AI Systems Runtime Research.
- Related case ID:
- Claim ID(s) supported:
- Evidence status: Directly observed / Source-reported / Derived / Interpretation / Hypothesis / Unresolved.
- Record title or short description:

Do not reuse an invented value as an upstream source ID. If no source identifier exists, state that it is unavailable and use the Orbis evidence ID only for this record.

## Source identity

- Source name and responsible owner:
- Canonical source URI or controlled reference:
- Source object ID: Issue / PR / commit / release / workflow run / trace / span / file / dataset / other.
- Immutable source reference, if available:
- Source access class: Public / Authorized internal / Restricted / Redacted summary.
- Exact location within the source: URL fragment, field, event, line, page, timestamp, or query result locator.

## Time and collection

- Source event time or interval:
- Observation time:
- Collected at:
- Data cutoff:
- Timezone and clock source:
- Collection method: API / Web interface / Runtime instrumentation / Export / Manual review / Other.
- Query, filters, or procedure:
- Collection scope and exclusions:
- Pagination or sampling coverage, if applicable:
- Transformations after collection: Normalization / Filtering / Deduplication / Aggregation / Redaction / None.
- Collector or collection process:
- Collection activity/run ID, if available:

Keep source event time, observation time, collection time, and report generation time distinct.

## Direct observation

- What the source directly shows:
- Exact source location or excerpt:
- Completeness: Complete for stated scope / Partial / Unknown.
- Verification performed:
- Verification result:

If the record contains a calculated value, also record the formula, unit, denominator, and source observations used. Do not label a derived value as directly observed.

## Claim relationship

- Claim being assessed:
- How this evidence supports or contradicts the claim:
- What this evidence does not establish:
- Alternative explanations or conflicting evidence:
- Follow-up evidence required:

A source statement is not independent verification of the statement itself. A timestamp, matching project name, or nearby event does not establish causation or a relationship between the two research tracks.

## Integrity, access, and retention

- Snapshot, checksum, signature, or immutable archive reference, if available:
- Sensitive content present: Yes / No / Unknown.
- Redaction or minimization:
- Access and retention restrictions:
- Publicly shareable reference: Yes / No / Summary only.

Do not copy secrets, credentials, private prompts, raw memory contents, personal data, or sensitive tool arguments into a public evidence record. Prefer a safe summary and an access-controlled reference.

## Limitations

- Missing fields:
- Unavailable sources:
- Known collection gaps:
- Reproduction or re-check instructions:

Use the shared state vocabulary from the template catalogue. Do not use an empty field to conceal missing or restricted evidence.
