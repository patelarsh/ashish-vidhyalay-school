# SCHOOL OS: Missing Requirements & Open Business Decisions

| Field | Value |
| --- | --- |
| Purpose | Track all 24 open business decisions, statuses, recommendations, and dependencies prior to Phase 1 |
| Detailed Analysis | See [BUSINESS_DECISION_REGISTER.md](./BUSINESS_DECISION_REGISTER.md) |
| Last Updated | 2026-12-26 |
| Phase 1 Gate | **HOLD** (awaiting explicit stakeholder sign-off) |

> **Important:** School-specific facts (name, logo, domain, board affiliation, policies, vendor accounts) are intentionally left unassumed and marked `PENDING USER CONFIRMATION`.

---

## 1. Tenancy & Business Model

| ID | Decision Needed | Recommended Choice | Decision Status | Pending User Confirmation | Technical Dependencies |
| --- | --- | --- | --- | --- | --- |
| MR-01 | Single school vs. multi-school SaaS? | Single-school launch on `school_id`-scoped SaaS-ready architecture | `RECOMMENDED - AWAITING APPROVAL` | Confirm single-campus launch vs multiple branches on day 1 | Phase 1 Prisma base schema, Auth JWT claims, Super Admin module |
| MR-02 | School domain & brand identity | Tokenized theme in `packages/design-system` with neutral placeholders until supplied | `PENDING USER CONFIRMATION` | Official school name, domain(s), logo files, brand colors, typography | `apps/website`, `apps/admin`, Flutter theming, TLS/CORS, app store listings |
| MR-03 | Country, curriculum board, currency, timezone & calendar | Configurable per-school locale (`timezone`, `currency`, `academic_years`, grading tables) | `PENDING USER CONFIRMATION` | Country/state, board affiliation, currency, timezone, academic session dates | Phase 3 academic setup/report cards, Phase 4 billing/tax wording |

## 2. Fees, Billing & Payment Gateway

| ID | Decision Needed | Recommended Choice | Decision Status | Pending User Confirmation | Technical Dependencies |
| --- | --- | --- | --- | --- | --- |
| MR-04 | Payment Gateway vendor | Vendor-agnostic `PaymentGatewayPort` adapter (server-verified, idempotent webhooks) | `PENDING USER CONFIRMATION` | Select exact vendor (e.g., Razorpay, Cashfree, PayU, PhonePe PG, Stripe) + sandbox creds | Phase 4 `backend/integrations/payments`, checkout SDK, webhook HMAC verifier |
| MR-05 | Combined vs. separate checkout for School & Transport fees | Separate School & Transport checkout flows with distinct `SCH-` / `TRN-` receipt series | `RECOMMENDED - AWAITING APPROVAL` | Confirm separate-only vs optional single cart issuing 2 receipts | Phase 4 checkout UI, `payment_allocations`, `number_sequences` |
| MR-06 | Payment convenience fee (school vs parent) | Configurable policy flag; follow gateway/regional regulation | `PENDING USER CONFIRMATION` | Who absorbs gateway MDR; any surcharge disclosure wording | Phase 4 checkout breakdown & `payment_transactions` |
| MR-07 | Partial payments & installments | School Fee: configurable installments; Transport Fee: full period invoice by default | `PENDING USER CONFIRMATION` | Partial payment rules & minimum amount per fee category | Phase 4 invoice state machine & reconciliation |
| MR-08 | Late fee & transport proration rules | Configurable grace period + flat/% late fee + effective-date transport billing | `PENDING USER CONFIRMATION` | Exact grace days, late fee formula, mid-month join/drop proration rule | Phase 4 `billing.scheduler` BullMQ worker |
| MR-09 | Sibling discounts & taxes (e.g., GST) | Admin-approved `fee_discounts` + configurable tax line items (`0%` default) | `PENDING USER CONFIRMATION` | Sibling discount formula & CA-verified tax applicability | Phase 4 invoice calculator & receipt PDF template |

## 3. Transport ERP & Hardware

| ID | Decision Needed | Recommended Choice | Decision Status | Pending User Confirmation | Technical Dependencies |
| --- | --- | --- | --- | --- | --- |
| MR-10 | Driver/Attendant client experience | Role-locked mobile web view (browser-based, no desktop app, no 3rd app store listing at launch) | `RECOMMENDED - AWAITING APPROVAL` | Confirm mobile web view vs dedicated Flutter Driver App | Phase 5 Transport trip UI & RBAC `DRIVER` scope |
| MR-11 | Live GPS source | `GpsTelemetryAdapter` with driver-device fallback, ready for hardware GPS API | `RECOMMENDED - AWAITING APPROVAL` | Existing GPS hardware vendor/API details (if any) | Phase 5 `/webhooks/gps/:provider` & Redis latest-location cache |
| MR-12 | Boarding verification method | Manual stop-grouped checklist tap in v1; QR/RFID-ready API | `RECOMMENDED - AWAITING APPROVAL` | Confirm manual tap vs existing QR/RFID hardware | Phase 5 `transport_boarding_logs` UX |

## 4. Combined Parent + Student App & Access Rules

| ID | Decision Needed | Recommended Choice | Decision Status | Pending User Confirmation | Technical Dependencies |
| --- | --- | --- | --- | --- | --- |
| MR-13 | Student login age / grade policy | Optional `students.user_id` gated by `student_login_min_grade` policy | `PENDING USER CONFIRMATION` | Exact minimum grade/age eligible for Student login | Phase 3 auth provisioning & Phase 7 Family App role gate |
| MR-14 | Student fee visibility | Strictly `PARENT`-only by default (hidden from `STUDENT` logins) | `RECOMMENDED - AWAITING APPROVAL` | Confirm no exceptions for senior students | Phase 4 RBAC guards & Phase 7 Family App tab visibility |
| MR-15 | Multiple guardians / custody | Multi-guardian `guardian_student_links` with granular flags (`can_pay_fees`, `can_view_location`, `can_pickup_transport`) | `RECOMMENDED - AWAITING APPROVAL` | Verification process required when linking a second guardian | Phase 3 admin linking UI & global child-scope guard |
| MR-16 | App languages (i18n) | **Gujarati (`gu`), Hindi (`hi`), and English (`en`)** | `LOCKED REQUIREMENT - DETAILS PENDING` | Who provides/reviews verified Gujarati & Hindi translations; default fallback | `next-intl` / Flutter ARB files / Gujarati & Devanagari PDF fonts |

## 5. WhatsApp, Notifications & AI Assistant

| ID | Decision Needed | Recommended Choice | Decision Status | Pending User Confirmation | Technical Dependencies |
| --- | --- | --- | --- | --- | --- |
| MR-17 | Official WhatsApp provider setup | Direct Official Meta WhatsApp Business Cloud API (with consent & `STOP` tracking) | `PENDING USER CONFIRMATION` | Existing Meta Business Manager status, dedicated phone number, template approval owner | Phase 8 `backend/integrations/whatsapp`, webhook verification, BullMQ queue |
| MR-18 | SMS fallback for OTP | Adapter-based SMS fallback for OTP login reliability | `PENDING USER CONFIRMATION` | SMS vendor & regional DLT registration (if applicable) | Phase 1/7 `OtpDeliveryPort` |
| MR-19 | AI LLM provider & budget | Provider-agnostic `AiProviderPort` with RAG + permission-scoped read-only tools & hard monthly cap | `PENDING USER CONFIRMATION` | Preferred LLM vendor, data residency requirement, monthly budget cap | Phase 8 `backend/integrations/ai` & `ai.indexing` worker |
| MR-20 | AI scope for students | Enabled for Parents & Staff by default; Student access off initially | `RECOMMENDED - AWAITING APPROVAL` | Confirm whether students get academic-only AI access later | Phase 8 `/ai/chat` role prompts & feature flag |

## 6. Hosting, Legal & Compliance

| ID | Decision Needed | Recommended Choice | Decision Status | Pending User Confirmation | Technical Dependencies |
| --- | --- | --- | --- | --- | --- |
| MR-21 | Cloud / hosting region & budget | Dockerized deployment on regional cloud with managed Postgres, Redis, and S3 | `PENDING USER CONFIRMATION` | Preferred cloud provider, country data residency rule, monthly infra budget | Phase 1 Docker Compose / Phase 9 production IaC & backups |
| MR-22 | Data retention & legal policies | CMS-managed legal pages + configurable telemetry/data retention | `PENDING USER CONFIRMATION` | Legal advisor-approved Privacy Policy, Terms, Refund Policy, retention windows, media consent | Phase 2 `/privacy`, `/terms`, `/refund-policy`, Play Store / App Store review |
| MR-23 | Target launch milestone & team size | Phased rollout aligned to next academic term | `PENDING USER CONFIRMATION` | Target go-live date & developer/QA capacity | Phase pacing across `DEVELOPMENT_ROADMAP.md` |
| MR-24 | Legacy data migration | Reusable CSV/Excel import pipeline with dry-run validation | `PENDING USER CONFIRMATION` | Availability of existing student/fee/transport spreadsheets or ERP exports | Phase 3/4 import wizard & validation checks |

---

## Sign-Off Checklist (Required Before Phase 1)

- [ ] Review all 24 decisions in [BUSINESS_DECISION_REGISTER.md](./BUSINESS_DECISION_REGISTER.md)
- [ ] Approve recommended defaults (`MR-01`, `MR-05`, `MR-10`, `MR-11`, `MR-12`, `MR-14`, `MR-15`, `MR-20`)
- [ ] Provide school-specific answers for `MR-02`, `MR-03`, `MR-04`, `MR-13`, `MR-17`, `MR-19`, `MR-21`
- [ ] Confirm Gujarati/Hindi translation owner (`MR-16`)
- [ ] Explicitly authorize Phase 1 kickoff
