# SCHOOL OS: Deployment & Operations Guide

| Field | Value |
| --- | --- |
| Deployment Runtime | Docker (containers for Web, API, Workers, Reverse Proxy) |
| Excluded Targets | No Electron, no Windows/macOS desktop installers |
| Last Updated | 2026-12-26 |

---

## 1. Environments

| Environment | Purpose | Data Policy | External Services |
| --- | --- | --- | --- |
| `local` | Developer machines (Docker Compose: Postgres, Redis, MinIO) | Dev seeds allowed | Sandboxes / local mocks |
| `staging` | Pre-release QA & stakeholder UAT | Anonymized or synthetic UAT data | Payment sandbox, Meta test number, staging S3 |
| `production` | Live school ecosystem | Real data only (zero demo seeds) | Live Payment Gateway, verified WhatsApp Business, production S3 |

---

## 2. Container Topology (`infrastructure/`)

| Service | Image / Build | Scaling | Notes |
| --- | --- | --- | --- |
| `proxy` | Caddy or Nginx | 1+ | TLS termination, gzip/brotli, rate limiting, security headers |
| `website` | Next.js standalone (`apps/website`) | Horizontal | Public SSR/ISR caching |
| `admin` | Next.js standalone (`apps/admin`) | Horizontal | `X-Robots-Tag: noindex, nofollow` |
| `api` | NestJS (`backend/api`) | Horizontal | Stateless; connects to Postgres, Redis, S3 |
| `workers` | BullMQ runner (`backend/workers`) | Horizontal (by queue) | Processes PDF, FCM, WhatsApp, billing, AI indexing |
| `postgres` | Managed PostgreSQL 16+ (or Docker in small setup) | Primary + replica | Automated daily snapshots + WAL/PITR |
| `redis` | Managed Redis 7+ (or Docker with AOF) | Primary | Persistent AOF enabled for BullMQ safety |
| `object-storage` | S3-compatible (AWS S3 / Cloudflare R2 / MinIO) | Managed | Private bucket for docs/receipts, separate public prefix/bucket for website media |

---

## 3. Environment Variables (Reference Skeleton)

Exact values live in secrets manager / deployment environment, never in Git:

- **Core**: `NODE_ENV`, `APP_URL`, `ADMIN_URL`, `API_PUBLIC_URL`, `DATABASE_URL`, `REDIS_URL`
- **Auth & Crypto**: `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `ENCRYPTION_MASTER_KEY`
- **Storage**: `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET_PRIVATE`, `S3_BUCKET_PUBLIC`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`
- **Firebase**: `FCM_PROJECT_ID`, `FCM_CLIENT_EMAIL`, `FCM_PRIVATE_KEY`
- **WhatsApp Cloud API**: `WA_API_VERSION`, `WA_VERIFY_TOKEN`, `WA_APP_SECRET` *(per-school tokens encrypted in DB)*
- **Payments & AI**: Provider keys stored encrypted per school; webhook secrets verified server-side.

---

## 4. CI/CD Pipeline Strategy

1. **PR Merge to `main`**: Run lint, typecheck, unit/integration tests, build Docker images tagged with Git SHA.
2. **Deploy to `staging`**: Push images -> run `prisma migrate deploy` (backward-compatible migrations only) -> rolling restart -> run smoke checks (`/health/ready`).
3. **Promote to `production`**: Manual approval gate -> verify recent DB backup -> run `prisma migrate deploy` -> zero-downtime rolling update -> smoke checks -> monitor error/queue dashboards.
4. **Mobile Releases (Android & iOS)**: Fastlane/Codemagic builds signed APKs/AABs (Google Play) and IPAs (TestFlight / App Store Connect) with semantic versioning and phased rollout.

---

## 5. Backups, Disaster Recovery & Rollback

- **Database Backups**: Daily automated full backup + continuous WAL archiving (target PITR). Encrypted off-site copy retained per compliance requirement.
- **Restore Drills**: Test restoring a backup into an isolated staging DB periodically (scheduled cadence TBD in `MISSING_REQUIREMENTS.md`).
- **S3 Versioning**: Enable object versioning on private bucket (receipts, report cards, admission documents).
- **Application Rollback**: Re-deploy previous immutable Docker image tag.
- **Migration Safety**: Use expand-and-contract pattern for schema changes (add nullable column -> deploy app -> backfill -> tighten constraint) so app rollback never breaks the DB.

---

## 6. Observability & Alerting

- **Health Endpoints**: `/api/v1/health/live` and `/api/v1/health/ready` (checks DB, Redis, S3).
- **Structured Logs**: JSON logs with `requestId`, `schoolId`, `userId` (no PII/secrets).
- **Key Alerts**: API 5xx spike, DB CPU/connections >80%, Redis memory >80%, BullMQ failed/dead-letter queue growth, payment reconciliation mismatch, WhatsApp webhook error rate spike, SSL certificate expiry.
