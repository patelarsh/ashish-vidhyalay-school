# SCHOOL OS: Security & Privacy Policy

| Field | Value |
| --- | --- |
| Scope | Web, Mobile (Android/iOS), API, Workers, Database, Integrations |
| Last Updated | 2026-12-26 |

---

## 1. Authentication & Session Management

- **Password Hashing**: `Argon2id` (preferred) or `bcrypt` (cost >= 12). Never store plaintext or reversible passwords.
- **Tokens**: Short-lived JWT access tokens (`15 min`) + rotating opaque refresh tokens hashed in PostgreSQL (`refresh_sessions`). Reuse of a rotated refresh token immediately revokes the entire token family.
- **Storage**:
  - Web (`apps/admin`): Refresh token in `HttpOnly`, `Secure`, `SameSite=Strict` (or `Lax`) cookie; access token in memory.
  - Flutter (`apps/teacher-app`, `apps/family-app`): OS Keychain / Android Keystore via `flutter_secure_storage`.
- **MFA**: Mandatory TOTP MFA for `SUPER_ADMIN`, `SCHOOL_ADMIN`, `PRINCIPAL`, and `ACCOUNTANT` in production.
- **Brute-Force Protection**: Per-IP and per-account rate limiting on `/auth/login`, `/auth/otp/*`, and `/public/*` forms using Redis.

---

## 2. Authorization & Multi-Tenant Safety

- **Deny by Default**: Every backend route requires authentication unless explicitly annotated `@Public()`.
- **Strict Tenant Scoping**: `school_id` is always derived from the verified server-side session for school roles, never blindly trusted from request payloads.
- **IDOR Prevention**: Every `/family/children/:studentId/*`, `/teacher/sections/:sectionId/*`, and `/receipts/:id/*` request validates ownership/assignment server-side and returns `404` on unauthorized IDs.
- **Financial Separation & Integrity**: Client-supplied amounts are ignored during checkout; the server calculates exact payable totals directly from database invoices.

---

## 3. Data Protection & Child Privacy

Because SCHOOL OS processes minors' personal data (attendance, grades, medical/emergency contacts, live bus location):

- **Transport Encryption**: TLS 1.2+ enforced for all external traffic; HSTS enabled on web domains.
- **At-Rest Encryption**: PostgreSQL volume encryption, S3 server-side encryption (SSE-KMS or SSE-S3), encrypted local storage on mobile for cached rosters.
- **Live Location Restrictions**: Only actively linked guardians with `can_view_location = true`, `TRANSPORT_MANAGER`, and `SCHOOL_ADMIN` may view active trip telemetry. Public website never exposes live GPS or student identifiers.
- **Minimal Exposure**: Public APIs expose zero student names, phone numbers, or addresses. AI Assistant prompts strip unnecessary PII (addresses, phone numbers, full IDs) before calling external LLM APIs.
- **Data Retention**: Configurable retention policies for GPS pings, closed admission inquiries, and withdrawn students' records in line with local education/privacy regulations (see `MISSING_REQUIREMENTS.md`).

---

## 4. Application & API Security Controls

- **Input Validation**: Strict DTO validation (`whitelist: true, forbidNonWhitelisted: true`) on every API endpoint; parameterized queries exclusively via Prisma (zero raw string SQL concatenation).
- **HTTP Security Headers**: CSP (served via HTTP headers), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, frame protection via CSP `frame-ancestors`.
- **Admin Search Indexing**: `apps/admin` returns `X-Robots-Tag: noindex, nofollow` and disallows crawlers in `robots.txt`.
- **File Upload Safety**: Pre-signed S3 URLs enforce allowed MIME types and file size limits; uploaded documents sit in private buckets and are served only via short-lived signed download URLs.
- **Webhook Verification**: Payment gateway and Meta WhatsApp webhooks validate HMAC signatures over the raw request body before parsing/processing, and reject stale timestamps where supported.

---

## 5. Secrets & Credential Hygiene

- Zero secrets committed to Git (`.env` files ignored; `.env.example` holds placeholder names only).
- Per-school integration credentials (Payment Gateway keys, WhatsApp Cloud API tokens, AI keys) are encrypted at rest using envelope encryption (`AES-256-GCM`) with a master key loaded from a secret manager/env var.
- Secret scanning recommended in CI before every merge.
- Production logs redact `Authorization`, cookies, OTPs, API keys, passwords, and payment tokens.

---

## 6. Audit Logging & Incident Response

- Append-only `audit_logs` record: login/MFA events, role changes, guardian-child link changes, attendance overrides, exam mark edits/publishes, fee waivers/refunds, receipt downloads, integration key updates, and AI escalations.
- **Destructive Action Policy**: Never run `DROP`, `TRUNCATE`, or bulk delete migrations in production without explicit human sign-off and a verified recent backup.
- **Incident Protocol**: Revoke compromised sessions/keys -> preserve audit logs -> notify affected school administrators -> rotate credentials -> perform post-incident review.
