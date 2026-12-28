# SCHOOL OS: System Architecture

| Field | Value |
| --- | --- |
| Architecture Style | Modular Monolith API + Async Workers + Monorepo Clients |
| Last Updated | 2026-12-26 |

---

## 1. Architectural Rationale

SCHOOL OS uses a **modular monolith** in NestJS for the backend API combined with dedicated **BullMQ background workers** and isolated **integration adapters**. This avoids the operational overhead of microservices during early phases while keeping strict domain boundaries so high-load modules (e.g., Transport Telemetry, WhatsApp Dispatch, or AI Assistant) can be extracted later if real traffic requires it.

---

## 2. High-Level Component Diagram

```mermaid
flowchart TB
    subgraph Clients["Client Applications (Web & Mobile Only)"]
        WEB["Public Website<br/>Next.js + TS"]
        ADM["Super Admin & School Admin<br/>Next.js + TS"]
        TCH["Teacher App<br/>Flutter (Android/iOS)"]
        FAM["Parent + Student App<br/>Flutter (Android/iOS)"]
    end

    subgraph Edge["Edge / Reverse Proxy"]
        PROXY["Nginx / Caddy / Cloud LB<br/>TLS Termination & Rate Limiting"]
    end

    subgraph Backend["Backend Services (Docker)"]
        API["NestJS API Server<br/>(Modular Monolith)"]
        WRK["BullMQ Workers<br/>(PDF, Alerts, Billing, Sync)"]
        INT["Integration Adapters<br/>(WA, PayGW, FCM, S3, AI)"]
    end

    subgraph Data["Data & State Layer"]
        PG[("PostgreSQL<br/>Prisma ORM")]
        RDS[("Redis<br/>Cache + Queues")]
        S3[("S3-Compatible<br/>Object Storage")]
    end

    subgraph External["External Services"]
        PAY["Payment Gateway"]
        WA["WhatsApp Business<br/>Cloud API (Meta)"]
        FCM["Firebase Cloud<br/>Messaging"]
        LLM["AI / LLM Provider"]
        GPS["GPS Vendor /<br/>Driver Telemetry"]
    end

    WEB --> PROXY
    ADM --> PROXY
    TCH --> PROXY
    FAM --> PROXY
    PROXY --> API

    API --> PG
    API --> RDS
    API --> S3
    API --> INT

    WRK --> RDS
    WRK --> PG
    WRK --> S3
    WRK --> INT

    INT --> PAY
    INT --> WA
    INT --> FCM
    INT --> LLM
    INT --> GPS

    PAY -.->|Signed Webhook| PROXY
    WA -.->|Signed Webhook| PROXY
```

---

## 3. Backend Domain Modules (`backend/api`)

| Module | Responsibilities |
| --- | --- |
| `auth` | Authentication (password + OTP), JWT/refresh rotation, MFA for admins, session revocation, RBAC guards |
| `tenancy` | School/campus records, feature flags, academic session configuration, branding |
| `users` | Profiles, staff, parents, students, guardian-child linkage, role assignments |
| `academics` | Classes, sections, subjects, teacher allocations, timetables, academic calendar |
| `attendance` | Daily/period attendance, offline batch sync endpoint, edit history, absentee events |
| `homework` | Assignments, attachments, submission tracking |
| `exams` | Exam terms, schedules, grading scales, marks entry, moderation, report card trigger |
| `fees-school` | School fee heads, class structures, scholarships, invoices, late fees, adjustments |
| `fees-transport` | Route/stop/zone fee slabs, allocation-driven invoices, opt-in/out proration |
| `payments` | Checkout creation, idempotency keys, webhook verification, unified/separate posting, refunds, receipt dispatch |
| `transport` | Vehicles, drivers, routes, stops, student allocations, trip logs, boarding events, GPS abstraction |
| `cms` | Public website notices, news, events, faculty profiles, gallery albums, admission inquiries |
| `communications` | In-app announcements, parent-teacher messaging, notification preferences, templates |
| `ai-assistant` | Knowledge base ingestion, RAG retrieval, permission-scoped read tools, guardrails, audit logging |
| `audit` | Append-only audit logs for sensitive reads/writes (fees, grades, auth, permissions, transport) |
| `health` | Liveness/readiness probes, DB/Redis/S3 connectivity checks |

---

## 4. Background Workers (`backend/workers`)

All slow, retryable, or fan-out work runs asynchronously via Redis + BullMQ:

| Queue Name | Jobs | Retry Policy |
| --- | --- | --- |
| `notifications.fcm` | Individual & batch push notifications | 3 retries, exponential backoff |
| `notifications.whatsapp` | Meta template messages with rate-limit throttling | 5 retries, dead-letter queue on permanent failure |
| `documents.pdf` | Fee receipts (School & Transport), report cards, transfer certificates | 3 retries; idempotent S3 upload |
| `billing.scheduler` | Monthly/term invoice generation, due reminders, late-fee calculation | Cron-triggered, distributed lock via Redis |
| `payments.reconcile` | Poll pending gateway transactions older than threshold | Scheduled, alerts ops on mismatch |
| `transport.alerts` | Trip started, boarding/drop alerts, document expiry reminders | High-priority lane, TTL guard for stale alerts |
| `ai.indexing` | Chunk and embed uploaded school policy documents | 3 retries, checksum deduplication |

---

## 5. Key Architectural Data Flows

### 5.1 Online Fee Payment Flow (School Fee or Transport Fee)

```mermaid
sequenceDiagram
    actor P as Parent (Family App)
    participant API as NestJS API
    participant DB as PostgreSQL
    participant PGW as Payment Gateway
    participant Q as Redis Queue / Worker
    participant S3 as Object Storage
    participant WA as WhatsApp / FCM

    P->>API: POST /payments/checkout (invoiceIds, Idempotency-Key)
    API->>DB: Validate ownership, fee category & exact payable amount
    API->>PGW: Create order (server-side amount)
    API->>DB: Save PaymentTransaction (PENDING)
    API-->>P: Return gateway order/session token
    P->>PGW: Complete payment in SDK/WebView
    PGW->>API: POST /webhooks/payments (HMAC signature)
    API->>API: Verify signature & idempotency
    API->>DB: Txn: Mark PAID, allocate to School/Transport invoice, assign sequential receipt_no
    API->>Q: Enqueue PDF receipt + notifications
    Q->>S3: Upload immutable receipt PDF
    Q->>WA: Send FCM push & WhatsApp receipt template
```

### 5.2 Parent Multi-Child Context Switching

- Authenticated parent tokens identify the **user** (`sub: user_id`, `role: PARENT`), never a hardcoded single student.
- Every child-specific API request includes `studentId` (path or header), and the API executes a server-side policy check confirming an active `GuardianStudentLink` between `user_id` and `studentId` in the same `school_id`.
- On the Flutter client, switching children updates the active child state, cancels in-flight stale requests, and refreshes scoped providers.

### 5.3 Teacher Offline Attendance Sync

1. Teacher opens assigned class; roster is cached locally in encrypted SQLite/Drift on device.
2. When offline, attendance changes save as a draft batch with `clientBatchId` (UUID) and `capturedAt`.
3. On reconnect, app sends batch to `POST /attendance/sync`.
4. Server validates teacher assignment, deduplicates by `clientBatchId`, checks for newer server-side overrides, and returns per-record sync status (`APPLIED`, `CONFLICT`, `REJECTED`).

---

## 6. Cross-Cutting Concerns

- **Shared Contracts**: Backend exposes OpenAPI 3.1 spec; `packages/api-client` generates typed TypeScript clients and reference models for Flutter codegen.
- **Data Isolation**: Every tenant-scoped repository enforces `school_id` filtering derived from the verified JWT or admin context.
- **Idempotency**: All payment initiations, webhook handlers, attendance syncs, and invoice generators require idempotency keys.
- **Observability**: Structured JSON logs with correlation `requestId`, OpenTelemetry tracing hooks, Sentry-compatible error tracking, and queue health metrics.
- **File Handling**: Clients upload/download private files exclusively via short-lived S3 pre-signed URLs; files never stream unnecessarily through Node memory.
