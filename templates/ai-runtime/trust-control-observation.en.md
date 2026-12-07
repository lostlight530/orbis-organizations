# AI System Trust and Control Observation

Use when the research question concerns authority, constraints, oversight, auditability, or recovery — this record complements the Organizational AI System and Runtime Episode records

- Observation ID, AI system and deployment identity
- Organization, workflow, research case, protocol, period, cutoff, and control boundary
- Sources and instrumentation coverage
- Capability, principal, granted authority, scope, target, expiry, and revocation
- Decision: ALLOW / DENY / MODIFY / Escalate / Unknown
- Decision-maker or policy and exact authority
- INSPECT, TRACE, and INSTRUMENTATION coverage
- Missing events, blind spots, and clock basis
- Human approval points, information shown, decision, and timestamp
- Handoff recipient and evidence that responsibility was accepted
- Revocation, rollback, containment, checkpoint, and recovery
- Historical effect occurrence and historical effect authorization
- Target identity, evidence validity, verifier identity, and independence
- Assurance result: PASS / RETRY / DEGRADE / BLOCKED / UNKNOWN
- Unresolved risks, alternatives, and follow-up

Distinguish capability availability from permission — distinguish permission from approval for a specific action — record control decisions separately from observed downstream effects

Do not retry an operation with an unknown non-idempotent external effect until its prior effect has been reconciled
