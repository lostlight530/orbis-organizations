# Observation Record

Use one record for a bounded observation or defined batch — preserve source identity and collection lineage

- Observation ID, case ID, protocol ID, and revision
- Primary track, subject ID, and unit of analysis
- Observation window, data cutoff, and timezone
- Collection status: Complete / Partial / Failed / Blocked / Unknown
- Evidence IDs, canonical source, source object ID, and immutable reference
- Source event time, observed at, retrieved at, and collected at
- Collection method, query, filters, sampling, and pagination coverage
- Raw observation or secure artifact reference
- Directly observed and source-reported fields
- Normalization, transformation, deduplication, and exclusion rules
- Derived values, formulas, units, denominators, and missing-data treatment
- Verification procedure, verifier, result, and time
- Coverage gaps, alternative explanations, and re-collection procedure

Never overwrite raw source evidence with normalized or derived values — successful retrieval does not establish complete coverage

State when a value is unobserved or unavailable rather than replacing it with zero; attribute each actor only where the source supports that attribution

Record the requested as-of time separately from actual reads. State coverage of the returned population, including remaining pages or unavailable fields. Do not backdate live results or infer zero from incomplete collection
