# SCHOOL OS: Project Master Document

| Field | Value |
| --- | --- |
| Project Name | SCHOOL OS (School Digital Ecosystem) |
| Phase | Phase 0: Master Project Initialization |
| Document Status | Draft for Review |
| Last Updated | 2026-12-26 |
| Application Code Status | Not started (strictly gated on Phase 0 review) |

---

## 1. Executive Summary

SCHOOL OS is a production-grade, cloud-first digital ecosystem for managing academic operations, administration, school transport, separate school and transport fee billing, parent/student engagement, official WhatsApp Business communication, and an AI-powered School Assistant.

All client experiences run on responsive web browsers or native mobile devices (Android and iOS). Desktop-packaged applications (Electron, Windows, or macOS) are explicitly excluded.

---

## 2. Locked Project Decisions

| # | Decision | Status |
| --- | --- | --- |
| 1 | One complete public school website | Locked |
| 2 | One Super Admin web dashboard | Locked |
| 3 | One School Admin / Principal web dashboard | Locked |
| 4 | One Teacher mobile application (Android & iOS) | Locked |
| 5 | ONE combined Parent + Student mobile application (Android & iOS) | Locked |
| 6 | Parents can access multiple children from one account | Locked |
| 7 | Full School ERP | Locked |
| 8 | Complete Transport ERP | Locked |
| 9 | Separate School Fee and Transport Fee management | Locked |
| 10 | Online payment and digital receipts | Locked |
| 11 | Official WhatsApp Business Cloud API integration | Locked |
| 12 | AI-powered School Assistant | Locked |
| 13 | Android and iOS mobile support | Locked |
| 14 | Responsive web applications for desktop and mobile browsers | Locked |
| 15 | NO Electron application | Locked |
| 16 | NO Windows or macOS desktop application | Locked |

---

## 3. Technology Stack

| Layer | Technology | Rationale |
| --- | --- | --- |
| Public Website | Next.js + TypeScript (App Router, SSR/SSG) | SEO, fast initial load, shared TypeScript contracts |
| Admin Web Dashboards | Next.js + TypeScript (responsive web) | Single codebase or route-isolated apps for Super Admin & School Admin/Principal |
| Teacher Mobile App | Flutter + Dart | Single codebase for Android & iOS, offline-capable attendance & grading |
| Combined Parent + Student App | Flutter + Dart | Single codebase for Android & iOS, role-switched UX and multi-child switching |
| Backend API | NestJS + TypeScript | Modular monolith architecture, strong DI, OpenAPI generation, guard-based RBAC |
| Background Jobs & Caching | Redis + BullMQ | Reliable async queues for WhatsApp, FCM, receipts, reminders, scheduled billing |
| Database | PostgreSQL | ACID compliance for financial ledgers, relational integrity, indexing |
| ORM | Prisma ORM | Type-safe queries, versioned migrations, reproducible schema |
| Push Notifications | Firebase Cloud Messaging (FCM) | Cross-platform Android and iOS delivery |
| Messaging | Official WhatsApp Business Cloud API | Approved templates, verified sender identity, webhook delivery tracking |
| Payments | Secure Payment Gateway (see `MISSING_REQUIREMENTS.md` for final vendor choice) | Server-verified checkout, webhooks, idempotent ledger posting, refunds |
| Object Storage | S3-compatible Object Storage | Receipts, admission documents, homework attachments, gallery media |
| Containerization & Deploy | Docker + Docker Compose (staging/prod orchestration) | Consistent runtime environments, reproducible CI/CD |

---

## 4. Monorepo Structure

```text
SCHOOL OS/
├── apps/
│   ├── website/           # Public school website (Next.js + TypeScript)
│   ├── admin/             # Super Admin & School Admin / Principal web dashboard (Next.js + TypeScript)
│   ├── teacher-app/       # Teacher mobile app (Flutter + Dart)
│   └── family-app/        # Combined Parent + Student mobile app (Flutter + Dart)
├── backend/
│   ├── api/               # NestJS REST API (modular monolith)
│   ├── workers/           # BullMQ background workers (notifications, receipts, billing, WhatsApp)
│   └── integrations/      # External adapters (WhatsApp Cloud API, Payment Gateway, FCM, S3, AI LLM)
├── packages/
│   ├── shared-types/      # Shared TypeScript DTOs, enums, and domain interfaces
│   ├── api-client/        # Typed HTTP client generated from OpenAPI spec
│   ├── validation/        # Shared Zod/class-validator schemas
│   └── design-system/     # Shared tokens, web UI primitives, and Flutter token export
├── database/
│   ├── schema/            # Prisma schema files
│   ├── migrations/        # Versioned SQL migrations
│   └── seeds/             # Development-only seed scripts (never run in production)
├── documentation/         # All Phase 0 and ongoing engineering documentation
├── tests/                 # Cross-app E2E, contract, load, and security test suites
└── infrastructure/        # Dockerfiles, compose files, reverse proxy, IaC, backup scripts
```

---

## 5. Multi-Tenant & Scope Clarification

Because the requirements specify both a **Super Admin web dashboard** and a **School Admin / Principal web dashboard**, the architecture is designed to support **multi-branch / multi-tenant isolation** via a `school_id` column on every tenant-scoped table. Whether SCHOOL OS launches for a single school with multiple campuses or as a multi-school SaaS platform is flagged as a business decision in [MISSING_REQUIREMENTS.md](./MISSING_REQUIREMENTS.md).

---

## 6. Mandatory Development Rules

1. Build phase by phase; never attempt the complete application in one operation.
2. Inspect existing files before modifying them; never overwrite working features unnecessarily.
3. Keep all documentation synchronized with implementation decisions.
4. Use real backend APIs; no hardcoded mock data in production paths.
5. Restrict demo/seed data strictly to development environments.
6. Enforce strict server-side validation and authorization on every endpoint.
7. Write automated unit, integration, and E2E tests for every phase.
8. Maintain Git version control with disciplined branching and commits.
9. Back up database schemas, migrations, and critical assets regularly.
10. Never execute destructive database operations without explicit approval.

---

## 7. Phase 0 Documentation Index

| # | Document | Purpose |
| --- | --- | --- |
| 1 | [PROJECT_MASTER.md](./PROJECT_MASTER.md) | Vision, locked decisions, stack, structure, rules |
| 2 | [SOFTWARE_REQUIREMENTS.md](./SOFTWARE_REQUIREMENTS.md) | Functional and non-functional requirements |
| 3 | [SYSTEM_ARCHITECTURE.md](./SYSTEM_ARCHITECTURE.md) | Component architecture, data flows, integration patterns |
| 4 | [DATABASE_DESIGN.md](./DATABASE_DESIGN.md) | Table definitions, constraints, indexing, ledger rules |
| 5 | [DATABASE_ER_DIAGRAM.md](./DATABASE_ER_DIAGRAM.md) | Mermaid entity-relationship diagrams by domain |
| 6 | [USER_ROLES_PERMISSIONS.md](./USER_ROLES_PERMISSIONS.md) | RBAC matrix, multi-child & scope rules |
| 7 | [API_DESIGN.md](./API_DESIGN.md) | REST API conventions, endpoints, pagination, webhooks |
| 8 | [UI_UX_GUIDELINES.md](./UI_UX_GUIDELINES.md) | Design principles, responsiveness, accessibility, states |
| 9 | [SCREEN_INVENTORY.md](./SCREEN_INVENTORY.md) | Complete screen map across all 4 client apps |
| 10 | [SECURITY_POLICY.md](./SECURITY_POLICY.md) | Auth, encryption, secrets, OWASP, child data privacy |
| 11 | [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md) | Phased delivery plan with exit criteria |
| 12 | [TESTING_STRATEGY.md](./TESTING_STRATEGY.md) | Test pyramid, automation, financial & mobile QA |
| 13 | [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) | Docker, environments, CI/CD, backups, observability |
| 14 | [RISK_REGISTER.md](./RISK_REGISTER.md) | Technical, financial, operational, and privacy risks |
| 15 | [MISSING_REQUIREMENTS.md](./MISSING_REQUIREMENTS.md) | Open business decisions requiring sign-off before Phase 1 |
