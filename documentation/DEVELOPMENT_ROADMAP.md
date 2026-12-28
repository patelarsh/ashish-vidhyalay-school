# SCHOOL OS: Development Roadmap

| Field | Value |
| --- | --- |
| Delivery Model | Phased, gated progression with working vertical slices |
| Last Updated | 2026-12-26 |

> **Gate Rule**: No phase begins until the previous phase passes its exit criteria (tests green, documentation updated, user review completed).

---

## Phase Overview

```mermaid
flowchart LR
    P0["Phase 0<br/>Init & Docs"] --> P1["Phase 1<br/>Monorepo & Core API"]
    P1 --> P2["Phase 2<br/>Public Website & CMS"]
    P2 --> P3["Phase 3<br/>Admin Core ERP"]
    P3 --> P4["Phase 4<br/>Fees & Payments"]
    P4 --> P5["Phase 5<br/>Transport ERP"]
    P5 --> P6["Phase 6<br/>Teacher Mobile App"]
    P6 --> P7["Phase 7<br/>Family Mobile App"]
    P7 --> P8["Phase 8<br/>WhatsApp & AI Assistant"]
    P8 --> P9["Phase 9<br/>QA, Security & Launch"]
```

---

## Detailed Phase Breakdown

| Phase | Deliverables | Key Exit Criteria |
| --- | --- | --- |
| **Phase 0: Master Initialization** *(current)* | Monorepo folders, 15 planning docs, gap analysis (`MISSING_REQUIREMENTS.md`), Git init | User reviews & signs off docs and open business decisions |
| **Phase 1: Foundation & Core Backend** | Workspace tooling (pnpm/Turborepo), Docker dev stack (PostgreSQL, Redis, MinIO/S3), Prisma base schema + migrations, NestJS API scaffold, Auth + RBAC + MFA, `SUPER_ADMIN` tenancy basics, OpenAPI spec, shared packages, CI pipeline | Health checks green, auth/RBAC integration tests passing, migrations reproducible from scratch |
| **Phase 2: Public Website & CMS** | `apps/website` (Next.js), public CMS endpoints, notices/events/gallery/faculty, online admission inquiry form with S3 upload & status tracker, SEO & responsive polish | Responsive across mobile/desktop, real API data, admission form E2E test passes |
| **Phase 3: School Admin Core ERP** | `apps/admin` School workspace: academic years, classes/sections/subjects, students, **multi-child parent linking**, staff, timetables, attendance, leave requests, exams & report cards | Full CRUD + scope enforcement tests passing; admin can create student, link 2 siblings to 1 parent, mark attendance, publish report card |
| **Phase 4: Separate Fees & Online Payments** | Separate `SCHOOL` and `TRANSPORT` fee heads/structures/slabs, invoice generation, discounts/waivers, Payment Gateway adapter, webhook verification, idempotency, atomic `SCH-` / `TRN-` PDF receipts, offline payments, refunds | Zero ledger mixing verified; webhook replay & duplicate checkout tests pass; PDF receipts generated in S3 |
| **Phase 5: Transport ERP** | Vehicles, drivers, routes, ordered stops, student allocations linked to Transport Fee billing, trip logs, boarding events, GPS ingestion adapter, expiry alerts | Route allocation accurately triggers Transport Fee invoice; trip boarding & alert jobs work via BullMQ |
| **Phase 6: Teacher Mobile App** | `apps/teacher-app` (Flutter Android & iOS): login, dashboard, timetable, offline-capable attendance sync, homework + attachments, marks entry, messaging, leaves, FCM push | Runs on Android & iOS; offline attendance sync conflict test passes; widget/integration tests green |
| **Phase 7: Combined Parent + Student App** | `apps/family-app` (Flutter Android & iOS): unified login, persistent **multi-child switcher**, dashboard, attendance, homework, published results, **separate School & Transport Fee tabs + checkout + receipts**, transport status/map, messaging, FCM push | Parent with 2+ children switches cleanly with zero data bleed; real sandbox payment completes end-to-end |
| **Phase 8: WhatsApp Cloud API & AI Assistant** | Official Meta WhatsApp template sender, consent/opt-out tracking, webhook statuses, BullMQ retries; AI Assistant RAG knowledge base ingestion, permission-scoped read tools, token caps, escalation workflow | Meta test template delivered & webhook logged; AI refuses cross-child queries and grounds answers in uploaded KB |
| **Phase 9: Hardening, QA & Production Launch** | Full E2E suite, load testing (peak fee/attendance hours), security audit & OWASP review, backup/restore drill, app store builds (Play Store & App Store), monitoring/alerts, operator runbooks | Critical/High bugs resolved, backup restore verified, production deployment checklist signed off |

---

## Sequencing Notes

- **Phase 6 (Teacher App)** and **Phase 7 (Family App)** depend heavily on stabilized OpenAPI contracts from Phases 3 to 5, minimizing rework.
- **No Electron or Desktop phase** is included anywhere in the roadmap.
- **Sandbox/Development Seeds**: Demo data lives solely in `database/seeds/` and is gated behind `NODE_ENV=development` checks.
