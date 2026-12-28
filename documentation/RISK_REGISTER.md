# SCHOOL OS: Risk Register

| Field | Value |
| --- | --- |
| Scale | Low / Medium / High / Critical |
| Last Updated | 2026-12-26 |

---

| ID | Category | Risk Description | Likelihood | Impact | Mitigation Strategy | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| R-01 | Financial | Duplicate fee payment or mismatched receipt between School Fee & Transport Fee | Medium | Critical | Strict `category` enum, DB transaction counter (`FOR UPDATE`), `Idempotency-Key`, webhook HMAC verification, nightly reconciliation job | Backend / Architect |
| R-02 | Privacy / Security | Cross-child or cross-school data leak (IDOR) in Family App or AI Assistant | Medium | Critical | Server-side policy checks on every `studentId`/`schoolId`, automated negative integration tests, read-only scoped AI tools | Security / Backend |
| R-03 | Compliance | Unapproved WhatsApp templates or messaging without opt-in causing Meta account ban | Medium | High | Official Cloud API only, consent timestamp tracking, `STOP` handler, pre-approved template registry | Backend / Ops |
| R-04 | Transport / Safety | Unreliable GPS telemetry or stale bus location alarming parents | High | High | Show "last updated X min ago" freshness indicator, fallback to manual trip start/stop & boarding alerts, adapter pattern for hardware GPS | Transport / Mobile |
| R-05 | Operational | Offline attendance sync conflicts when two staff edit the same class | Medium | Medium | `clientBatchId` deduplication, timestamped conflict detection, explicit Teacher UI sync status & Admin override audit log | Mobile / Backend |
| R-06 | AI / Quality | AI Assistant hallucinating fee amounts, dates, or school rules | Medium | High | RAG restricted to approved KB docs, numeric/status queries fetched via deterministic DB tools only, confidence fallback & human escalation | Backend / AI |
| R-07 | Delivery / Scope | Feature sprawl from attempting all 4 apps + ERP + Transport + AI simultaneously | High | High | Strict gated phases (`DEVELOPMENT_ROADMAP.md`), resolve `MISSING_REQUIREMENTS.md` before coding Phase 1 | Project Owner / Architect |
| R-08 | Mobile Store | App Store / Play Store rejection (privacy declarations, payment policies, minors' data) | Medium | Medium | Early privacy policy & data safety forms, review fee payment compliance rules (physical/school tuition services vs digital goods), TestFlight/internal testing tracks | Mobile / Product |
| R-09 | Data Loss | Accidental destructive migration or corrupted production database | Low | Critical | No destructive ops without approval, expand-and-contract migrations, automated encrypted backups, periodic restore drills | DevOps |
| R-10 | Cost | Runaway WhatsApp conversation fees or LLM API token spend | Medium | Medium | Per-school monthly caps, Redis rate limiting, push-first notifications (FCM free) with WhatsApp reserved for critical templates | Architect / Product |
