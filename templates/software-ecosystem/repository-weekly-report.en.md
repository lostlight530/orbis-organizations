# Repository Weekly Report

Use this template for one repository and one explicitly defined reporting window. The report is a software-ecosystem deliverable and does not require AI participation.

## Report identity

- Repository: Owner and repository name.
- Canonical URL:
- Default branch observed:
- Reporting period: Start and end timestamps.
- Window rule: State whether the start is inclusive and the end exclusive.
- Timezone used for the report:
- Generated at:
- Data cutoff:
- Collection status: Complete for stated scope / Partial / Failed / Unknown.
- Collection method and source references:

## Scope and metric definitions

List the GitHub object types and event types actually collected. For every metric, record its event timestamp, filters, exclusions, and deduplication rule.

| Metric | Count | Event-time field and inclusion rule | Source query or evidence |
|---|---:|---|---|
| Issues opened | Record measured count | Use issue creation time within the reporting window; state exclusions | Link query or evidence |
| Issues closed | Record measured count | Use close time within the reporting window; state reopened-item handling | Link query or evidence |
| Pull requests opened | Record measured count | Use PR creation time within the reporting window; state draft handling | Link query or evidence |
| Pull requests merged | Record measured count | Use merge time within the reporting window | Link query or evidence |
| Releases published | Record measured count | Use publication time within the reporting window; define treatment of drafts and prereleases | Link query or evidence |
| Other selected metric | Define before reporting | State the exact event time and filters | Link query or evidence |

Do not fill a count from an incomplete collection. Record Zero only when collection for the defined scope completed and no qualifying events were found. Otherwise use Partial, Unknown, or Failed and explain why.

## Executive summary

Summarize the most consequential source-supported changes during the reporting period. Link every material statement to an Issue, PR, Release, commit, workflow, or evidence record.

## Activity

### Issues

List notable issues opened, closed, reopened, or changed during the period. Include the issue number, current state at cutoff, event time, and canonical link.

### Pull requests

List notable PRs opened, reviewed, updated, merged, or closed during the period. Distinguish opened from merged; do not treat them as the same event.

### Releases and repository changes

List releases, default-branch changes, dependency updates, or other selected changes that fall within the declared scope.

## Items requiring attention

Include only items that meet a stated rule, such as open and unassigned at cutoff, awaiting review, or unchanged for a defined duration.

For each item record:

- Exact Issue or PR link:
- State at cutoff:
- Assignee and review state as observed:
- Age calculation and reference timestamp:
- Rule that caused inclusion:
- Why a maintainer may want to inspect it:

Do not label an item neglected, risky, or blocked unless the evidence and definition support that wording.

## What to watch next

List follow-up questions grounded in current records. Separate a scheduled event or explicit maintainer commitment from an analyst suggestion. Do not predict a release, merge, or resolution without a source.

## Empty-period and collection-failure handling

- No qualifying activity: State that the collection completed for the declared scope and no qualifying events were found.
- Partial collection: State which sources or pages were unavailable and which sections may be incomplete.
- Failed collection: Report the failure and do not present missing counts as zero.
- No attention items: State that no items matched the declared follow-up rules at cutoff.

## Method, verification, and limitations

- Verification sample: Link at least one metric or item to the corresponding GitHub source records.
- Reconciliation result: State whether the displayed value matches the checked records and describe any discrepancy.
- Coverage limitations: Identify unavailable event types, API limits, pagination gaps, or inaccessible records.
- Comparability: State whether the previous report used the same window, timezone, filters, and collection method.
- AI assistance: State whether AI was used to draft or interpret the report. Identify which parts were AI-assisted and how factual claims were checked.

## Report conclusion

State what changed, what remains to be followed up, and what the available evidence cannot establish. Avoid a single project-health score unless its definition and validation method are documented.
