# Repository Weekly Report

Use this report for one repository and one explicit reporting window; it describes repository activity and state; it is not a project-health score or a developer-productivity report

## Report identity

- Track A observation route: A2 cross-repository observation
- Repository: Owner and full repository name
- Sample baseline, entry/exit or continuation decision and window; same-maintainer or external repository:
- Canonical repository URL:
- Branch or repository scope observed:
- Reporting window: Start and end timestamps
- Window rule: Start inclusive, end exclusive, unless otherwise stated
- Reporting timezone:
- Generated at:
- Data cutoff:
- Collection status: Complete / Partial / Failed / Unknown
- Source and collection method:
- Workflow or report-run ID, if available:

## Scope and collection

- Included object types: Issues / Pull requests / Releases / Commits / Other
- Excluded object types or events:
- API or interface and version, if available:
- Query parameters and filters:
- Pagination coverage: Pages or cursors traversed; whether a next page remained
- Stable ordering or sort rule:
- Retry, rate-limit, permission, and request errors:
- Snapshot or ETag reference, if available:

Use the API's pagination links rather than assuming one response contains every record; keep query parameters and sort rules stable across comparable collections; record errors and incomplete pages; do not silently treat them as empty results

## Event metrics

Count events by their event timestamp, not by the current state of the object; keep Issues and pull requests distinct

| Event | Count | Event timestamp and inclusion rule | Source or evidence |
|---|---:|---|---|
| Issues opened | Measured count | Issue created_at within the window | Query and evidence reference |
| Issues with a recorded closure timestamp | Measured count | Issue closed_at within the window | Query and evidence reference |
| Pull requests opened | Measured count | PR created_at within the window | Query and evidence reference |
| Pull requests merged | Measured count | PR merged_at within the window | Query and evidence reference |
| Pull requests closed without merge | Measured count | PR closed_at within the window and no merge timestamp | Query and evidence reference |
| Releases published | Measured count | Release publication timestamp within the window; state draft/prerelease handling | Query and evidence reference |
| Other event | Define before counting | Exact timestamp, filters, exclusions, and deduplication rule | Query and evidence reference |

Do not treat PR closure as PR merge; do not mix current open-item counts into event counts; if counting each close/reopen transition, use timeline or event records; a resource's current closed_at field records its current or latest closure timestamp; it does not reconstruct every historical transition; if only resource fields are available, label the measure as items whose recorded close timestamp falls in the window, not as all closure events

## Point-in-time snapshot

State the exact cutoff at which current status was observed

| Snapshot measure | Count or item | Definition and cutoff | Source or evidence |
|---|---:|---|---|
| Open Issues | Measured count | State is open at cutoff | Query and evidence reference |
| Open pull requests | Measured count | State is open at cutoff | Query and evidence reference |
| Open unassigned Issues | Measured count | State is open and assignee list is empty at cutoff | Query and evidence reference |
| Oldest open unassigned Issues | Exact items | Rank by creation time; calculate age at cutoff | Item links and evidence |

A snapshot is not a count of events that occurred during the reporting window

## Optional responsiveness measures

Include only when response events can be collected and classified reliably

- Eligible cohort and cohort start rule:
- First response definition: First response from a contributor other than the opener
- Bot and automation handling:
- Response-time calculation and timezone:
- Responded item count:
- Unanswered item count at cutoff:
- Median response time; p90 if useful:
- Denominator and exclusions:
- Source and verification:

Do not count the opener's own comment or an automated response as a human first response; report unanswered items separately; do not silently remove them from the cohort

## Activity worth inspecting

### Issues

List material Issues opened, closed, reopened, or updated during the window; include the number, event time, state at cutoff, and canonical link

### Pull requests

List material PRs opened, reviewed, merged, or closed without merge; include the PR number, event time, review/merge state at cutoff, and canonical link

### Releases and repository changes

List releases, default-branch changes, dependency changes, or other changes only when they fall within the declared scope and have source references

## Follow-up

For each item that meets a declared rule, record:

- Exact Issue or PR link:
- State at cutoff:
- Assignee and review state at cutoff:
- Age and reference timestamp:
- Inclusion rule:
- Why it may warrant maintainer attention:

Separate an explicit maintainer commitment or scheduled event from an analyst suggestion; do not label an item neglected, risky, or blocked without evidence and a defined rule

## Verification and limitations

- Reconciliation sample: At least one displayed count or listed item checked against its source record
- Result: Match / Mismatch / Not verified, with explanation
- Coverage check: which indicators are complete and which checks only validate individual rows
- Collection gaps, inaccessible records, pagination issues, and API errors:
- Comparability with the previous report: Same repository identity, scope, query, timezone, event definitions, and collection coverage? For a replacement sample establish a separate baseline, preserve earlier series and do not join different repositories as one trend
- Report-generation process and any transformations:
- Claims this report does not establish:

## Empty period and failure handling

- **No qualifying activity** — use only when collection completed for the declared scope and no qualifying events were found
- **Partial collection** — identify missing sources, pages, fields, or periods
- **Failed collection** — report the failure; do not publish missing counts as zero
- **No follow-up items** — state that no items matched the declared rules at the cutoff

## Conclusion

State what changed, what remains open, and what deserves follow-up; do not infer overall project health, developer productivity, adoption, or organizational impact from repository activity alone

GitHub is the initial observation surface; a run receipt can establish report generation, not the completeness of source coverage or AI participation

Record the actual read interval, especially if collection spans several pages. If state at the reporting cutoff cannot be reconstructed, describe a bounded snapshot rather than an exact historical state
