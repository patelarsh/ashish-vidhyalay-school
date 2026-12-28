# SCHOOL OS: Testing Strategy

| Field | Value |
| --- | --- |
| Scope | Backend API, Workers, Next.js Web Apps, Flutter Mobile Apps, Integrations |
| Last Updated | 2026-12-26 |

---

## 1. Test Pyramid

| Layer | Target | Tools | Focus |
| --- | --- | --- | --- |
| Unit Tests | Domain logic, validators, fee math, RBAC helpers | Jest (TS), `flutter_test` (Dart) | Fast, deterministic; 100% coverage target on fee/proration/sequence logic |
| Integration Tests | NestJS modules + real PostgreSQL + Redis (Docker/Testcontainers) | Jest + Supertest | Migrations, transactions, idempotency, multi-tenant isolation, RBAC denial |
| Contract Tests | OpenAPI schema vs Web/Mobile clients | OpenAPI validator / generated client build | Catch breaking API changes before UI deploys |
| Web E2E Tests | Critical flows across `apps/website` and `apps/admin` | Playwright | Admissions form, student creation, fee billing, report card publish, responsive mobile viewport |
| Mobile Tests | Teacher & Family Flutter apps | `flutter_test` + `integration_test` | Multi-child switcher, offline attendance queue, fee tab separation, checkout flow |
| Security & Non-Functional | Auth, IDOR, rate limits, webhook spoofing, load | Playwright/k6/OWASP checks | Cross-school/cross-child isolation, webhook HMAC rejection, peak attendance/fee traffic |

---

## 2. Critical Test Scenarios (Non-Negotiable)

1. **Tenant Isolation**: User from School A attempts to fetch/update School B's student, invoice, or receipt -> must return `404`.
2. **Multi-Child Security**: Parent A (linked to Child 1 & 2) requests Child 3's attendance, fees, or AI data -> must be rejected.
3. **Separate Fee Ledgers**: Paying a Transport Fee invoice must never change School Fee balances, and receipt prefixes must strictly be `TRN-` vs `SCH-`.
4. **Payment Idempotency & Webhook Safety**:
   - Submitting checkout twice with the same `Idempotency-Key` creates exactly one gateway order.
   - Replaying the same signed webhook twice marks the invoice paid once and issues exactly one receipt number.
   - Submitting a webhook with an invalid HMAC signature returns `401/403` and performs zero DB writes.
5. **Offline Attendance Sync**: Submitting the same `clientBatchId` twice produces no duplicates; editing an already-overridden record reports `CONFLICT`.
6. **Published-Only Exam Gate**: Parents and students cannot retrieve marks until `report_card.status = 'PUBLISHED'`.
7. **WhatsApp Consent**: Users with `whatsapp_opt_in = false` are never queued for non-transactional or opted-out WhatsApp templates.
8. **AI Guardrails**: AI Assistant refuses requests for another student's data and cannot mutate invoices or grades.
9. **Responsive & Accessible Web**: Key screens verified at desktop (`1440px`) and mobile (`375px`) with zero horizontal overflow and keyboard focus order intact.

---

## 3. Test Data & Environments

- Automated tests run against an isolated test PostgreSQL database reset between suites (never dev/staging/prod).
- Development seed data lives strictly under `database/seeds/` and uses clearly marked fictional names/emails (`@example.test`).
- Payment gateway and WhatsApp tests use official sandbox credentials and mocked adapters in CI.

---

## 4. CI Quality Gates (Every Pull Request)

1. Lint & format check (ESLint, Prettier, `dart analyze`).
2. Type check (`tsc --noEmit` across all workspaces).
3. Unit + integration tests (including Prisma migration check from empty DB).
4. Production build check for `website`, `admin`, `api`, `workers`.
5. Block merge on any failing test or unresolved critical dependency vulnerability.
