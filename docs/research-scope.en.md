# Orbis Organizations Research Scope

GitHub is the first observation source — no additional platform access or organizational internal data is assumed

## A — Software Ecosystem Evolution

The operational scope is observable evolution of public software repositories, using source-linked GitHub objects and bounded acquisition windows

- **A1 — Self-repository Observation**: the Orbis repository as a software object. Study fixed main and tree identity, tracked files and versions, PR delivery, ancestry, public releases and retained evidence
- **A2 — Cross-repository Observation**: other public repositories selected for a specific research question. Study reported Issues and PRs, recorded lifecycle fields, open-item membership, metadata recency, and comparable repository-level change over a declared window

For A2 record the repository owner and identity, whether it shares the Orbis maintainer, sample entry/exit windows, source, queries, pagination, definitions and comparable baseline. A sample may change after a completed reporting window and a declared selection decision; preserve earlier source identities, evidence and unresolved states. A new repository starts a separate series. The initial pair is Assets Knowhere and Ling Cookbook through W52 (2026-12-21 to 2026-12-28 exclusive, Asia/Shanghai); retain that window under its existing sample without assuming scheduled-run acceptance. From W53 (2026-12-28 to 2027-01-04 exclusive), Assets Knowhere continues and AgentScope (`agentscope-ai/agentscope`) starts a separate series. Do not use a pre-entry comparison as that series' prior period

Declare repository, fixed version, contribution object, event, relationship or observation window as appropriate; keep snapshot stock, recorded event flow and observed metadata recency distinct. Use evidenced public organization/project context only when it helps identify or interpret the observed repository; it does not expand the observation denominator. Interpret a count or relationship at the level actually observed

### Fixed-source comparison units

A fixed tree comparison measures a net path-state difference, not raw edit operations. Let `P0, P1` be complete sets of Blob paths at two commits, and `b0(p), b1(p)` the recorded Blob identities at a common path.

- Added paths: `P1 \ P0`; removed paths: `P0 \ P1`
- Changed existing paths: those in both sets whose Blob identities differ
- Total unique changed pathnames: added + removed + changed existing, with mutually exclusive membership; the end stock equals start stock + added − removed
- Compare file entries may encode a rename as one entry with two pathnames; compare the expanded unique set including the previous filename. Distinguish modes and tree-entry types when those are the research objects instead of Blobs

In the retained [A-012](../research/track-a/observations/A-012.md) interval, 1,505 → 1,506 Blobs reconciled with 44 changed existing paths, 1 addition and no removal. [A-013](../research/track-a/observations/A-013.md) reconciled 1,506 → 1,511 with 85 changed, 6 added and 1 removed; its 91 Compare entries expanded to exactly 92 changed pathnames because one entry reports a rename. Across these two successive comparisons, 45 + 92 counts interval-path occurrences, not necessarily 137 unique paths changed between the first and last revision. A direct comparison of the first and last trees is required to derive the net change over the combined window.

A read-only re-computation on December 30 (approximately 2026-12-29 17:58 UTC) retrieved the three fixed commits and their nontruncated recursive Git trees: `5881c19` / `b221a5d2523a20620e0cac670eb149df9141d69b`, `9c6e132` / `801c8dadebb5ea60141cb03de86c49867a278e97`, `818e574` / `f3739b000ccaacdc37c125a8e2dc19d26a96b144`. It matched the retained interval counts, found 14 paths common to both interval differences and 123 paths in their union, and independently compared the first and last tree maps: 115 changed existing + 7 added + 1 removed = 123, with 1,505 + 7 − 1 = 1,511. The union equaled the net changed set in this specific sample; that equality is not general because a path may return to its earlier identity or be added then removed. This is a retrospective calculation on fixed objects, not new live observation or W53 coverage.

This stock reconciliation and the separately read PR merge identities constrain the interpretation of delivery. They do not establish earlier live queue membership, an event census, completed weekly reporting, test execution, deployment, adoption or causal effects. The two calculation paths used one provider; agreement is a cross-check, not independent source replication.

## B — Agent Execution Provenance & Runtime Verification

The current observation field is Orbis itself. Study identified Agent tasks and attempts actually associated with this repository: reading, proposing, editing, testing, requesting authorization, delivering, reviewing, verifying, failing and recovering; observe externally delegated Agents only for their work on this same repository

- **AI Runtime Dynamics** — one identified attempt and its actually observed actions and outcome
- **AI in Software Ecosystem Evolution** — the evidenced sequence of attributed attempts and artifacts within Orbis, including whether a later attempt encountered the prior state

Keep actor identity, action-specific authority, execution receipt, persistent artifact, self-verification and independent acceptance separate. Use the [daily provenance index](../research/track-b/README.md) to reconcile new actual episodes, dated readbacks and public delivery receipts without inferring the actor or a complete run from a PR. Register a new episode only for a distinct attempt supported by attributable evidence; retain an existing episode's later verification as a dated addition

## Cross-track linkage

Linkage is optional and must be recorded as an evidence-supported relationship — do not infer it from shared names, nearby dates, generic product descriptions, or unverified statements

## Collection and privacy

Declare access basis, collection scope, exclusions, method, time boundary, coverage, transformations, and known gaps

Separate source records, raw observations, normalized observations, derived metrics, analysis, interpretation, and conclusions

Use Unknown, Not observed, Not collected, Unavailable, Restricted, Partial, Blocked, and Inconclusive precisely — none should be silently converted into zero

Select sources and fields relevant to the research question

If the source cannot reconstruct the requested instant, report the actual read interval and keep the earlier state unknown. Claim absence or zero only within demonstrably complete coverage. Assess public reproducibility by what another reader can retrieve, not by whether collection used an authenticated session
