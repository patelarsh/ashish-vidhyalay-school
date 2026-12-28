# SCHOOL OS: REST API Design

| Field | Value |
| --- | --- |
| Protocol | HTTPS REST + OpenAPI 3.1 |
| Base Path | `/api/v1` |
| Serialization | JSON (UTF-8), ISO-8601 UTC timestamps, integer minor units for money |
| Last Updated | 2026-12-26 |

---

## 1. API Conventions

- **Versioning**: URL prefix `/api/v1`. Breaking changes introduce `/api/v2`.
- **Authentication**: `Authorization: Bearer <access_token>` (short-lived JWT, 15m). Refresh tokens stored securely (HttpOnly cookie on web; OS Keychain/Keystore on Flutter).
- **Multi-Child Header/Param**: Parent endpoints accept `studentId` as a path parameter (`/family/children/:studentId/...`) so every request is explicitly scoped and auditable.
- **Idempotency**: Write operations affecting payments, attendance sync, or bulk billing require `Idempotency-Key: <uuid>`.
- **Pagination**: Cursor or page-based (`?page=1&limit=25&sort=createdAt:desc`) returning `{ data: [...], meta: { page, limit, total, totalPages } }`.
- **Error Format** (consistent across all endpoints):

```json
{
  "error": {
    "code": "FEE_INVOICE_ALREADY_PAID",
    "message": "This invoice has already been settled.",
    "details": {},
    "requestId": "req_01j..."
  }
}
```

---

## 2. Endpoint Groups

### 2.1 Authentication & Session (`/auth`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/auth/login` | Public | Email/phone + password login |
| POST | `/auth/otp/request` | Public | Request OTP (SMS/WhatsApp) for parent/student login |
| POST | `/auth/otp/verify` | Public | Verify OTP and issue session tokens |
| POST | `/auth/mfa/verify` | Partial Auth | Verify TOTP MFA for admin/finance roles |
| POST | `/auth/refresh` | Refresh Token | Rotate refresh token and issue new access token |
| POST | `/auth/logout` | Authenticated | Revoke active session |
| GET | `/auth/me` | Authenticated | Current user, roles, school metadata, linked children summary |

### 2.2 Public Website & Admissions (`/public`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/public/schools/:slug/site` | Public | School profile, branding, navigation |
| GET | `/public/schools/:slug/notices` | Public | Published public notices & circulars |
| GET | `/public/schools/:slug/events` | Public | Events & academic calendar |
| GET | `/public/schools/:slug/gallery` | Public | Public gallery albums |
| GET | `/public/schools/:slug/faculty` | Public | Public faculty directory |
| GET | `/public/schools/:slug/transport-routes` | Public | Public route & stop names (no live GPS/student data) |
| POST | `/public/schools/:slug/admissions` | Public (rate-limited) | Submit admission inquiry/application |
| GET | `/public/schools/:slug/admissions/:trackingCode` | Public | Check admission status |
| POST | `/public/schools/:slug/contact` | Public (rate-limited) | Submit contact form |

### 2.3 Super Admin (`/super-admin`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET/POST | `/super-admin/schools` | `SUPER_ADMIN` | List or provision schools/campuses |
| PATCH | `/super-admin/schools/:schoolId` | `SUPER_ADMIN` | Update school status, settings, feature flags |
| PUT | `/super-admin/schools/:schoolId/integrations/:provider` | `SUPER_ADMIN` | Save encrypted PayGW / WhatsApp / AI config |
| GET | `/super-admin/health/queues` | `SUPER_ADMIN` | BullMQ queue depth, failures, retry metrics |
| GET | `/super-admin/audit-logs` | `SUPER_ADMIN` | Platform-wide immutable audit log query |

### 2.4 School Admin & Academics (`/admin`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET/POST/PATCH | `/admin/academic-years` | `SCHOOL_ADMIN`, `PRINCIPAL` | Manage academic sessions |
| GET/POST/PATCH | `/admin/classes`, `/admin/sections`, `/admin/subjects` | `SCHOOL_ADMIN`, `PRINCIPAL` | Academic structure CRUD |
| GET/POST/PATCH | `/admin/students` | `SCHOOL_ADMIN`, `PRINCIPAL`, `RECEPTIONIST` | Student directory & enrollment |
| POST | `/admin/students/:id/guardians` | `SCHOOL_ADMIN` | Link parent/guardian (multi-child support) |
| GET/POST/PATCH | `/admin/staff` | `SCHOOL_ADMIN`, `PRINCIPAL` | Staff directory & teacher assignments |
| GET/POST | `/admin/timetables` | `SCHOOL_ADMIN`, `PRINCIPAL` | Weekly timetable builder |
| GET/POST/PATCH | `/admin/exams`, `/admin/exams/:id/publish` | `SCHOOL_ADMIN`, `PRINCIPAL` | Exam management & report card publish |
| GET/POST/PATCH | `/admin/cms/contents` | `SCHOOL_ADMIN`, `PRINCIPAL` | Manage website notices/events/gallery |
| GET/POST | `/admin/announcements` | `SCHOOL_ADMIN`, `PRINCIPAL` | Broadcast circulars (FCM / WhatsApp) |
| GET | `/admin/reports/:type` | `SCHOOL_ADMIN`, `PRINCIPAL`, `ACCOUNTANT` | Analytics & CSV/XLSX/PDF export |

### 2.5 Fees & Payments (`/fees`, `/payments`)

Strict separation between School Fees and Transport Fees:

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET/POST/PATCH | `/fees/school/structures` | `SCHOOL_ADMIN`, `ACCOUNTANT` | School fee structures & heads |
| GET/POST/PATCH | `/fees/transport/slabs` | `SCHOOL_ADMIN`, `ACCOUNTANT`, `TRANSPORT_MANAGER` | Transport fee slabs by route/zone/trip type |
| POST | `/fees/invoices/generate` | `SCHOOL_ADMIN`, `ACCOUNTANT` | Generate invoices for `category=SCHOOL` or `TRANSPORT` |
| GET | `/fees/invoices` | Admin / Finance | Filter by `category`, `status`, `studentId`, `classId` |
| POST | `/fees/discounts` | `SCHOOL_ADMIN`, `PRINCIPAL` | Apply scholarship or waiver |
| POST | `/payments/checkout` | `PARENT` | Create gateway order (`Idempotency-Key` required) |
| POST | `/payments/offline` | `SCHOOL_ADMIN`, `ACCOUNTANT` | Record cash/cheque/bank payment |
| POST | `/payments/:id/refund` | `SCHOOL_ADMIN`, `PRINCIPAL` | Initiate refund/reversal |
| GET | `/receipts/:id/download` | Authorized Owner / Finance | Return short-lived signed S3 PDF URL |

### 2.6 Transport ERP (`/transport`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET/POST/PATCH | `/transport/vehicles` | `TRANSPORT_MANAGER`, `SCHOOL_ADMIN` | Fleet management & expiry tracking |
| GET/POST/PATCH | `/transport/drivers` | `TRANSPORT_MANAGER`, `SCHOOL_ADMIN` | Driver compliance records |
| GET/POST/PATCH | `/transport/routes`, `/transport/routes/:id/stops` | `TRANSPORT_MANAGER`, `SCHOOL_ADMIN` | Route & ordered stop builder |
| GET/POST/PATCH | `/transport/allocations` | `TRANSPORT_MANAGER`, `SCHOOL_ADMIN` | Assign students to route/stop/trip type |
| POST | `/transport/trips/:id/start` | `DRIVER`, `TRANSPORT_MANAGER` | Start morning/afternoon trip |
| POST | `/transport/trips/:id/boarding` | `DRIVER`, `TRANSPORT_MANAGER` | Record student pickup/drop |
| POST | `/transport/trips/:id/telemetry` | `DRIVER` / GPS Adapter | Ingest location ping |
| POST | `/transport/trips/:id/end` | `DRIVER`, `TRANSPORT_MANAGER` | Close trip |

### 2.7 Teacher App (`/teacher`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/teacher/dashboard` | `TEACHER` | Today's classes, pending attendance, notices |
| GET | `/teacher/sections/:sectionId/roster` | `TEACHER` (assigned) | Class student roster for offline cache |
| POST | `/teacher/attendance/sync` | `TEACHER` (assigned) | Batch upsert offline/online attendance |
| GET/POST/PATCH | `/teacher/homeworks` | `TEACHER` (assigned) | Homework CRUD & attachment upload URLs |
| GET/POST/PATCH | `/teacher/exams/:examId/marks` | `TEACHER` (assigned) | Draft/submit marks |
| GET/POST | `/teacher/leaves` | `TEACHER` | Submit/view own leave requests |
| GET/POST | `/teacher/messages/threads` | `TEACHER` | Parent-teacher messaging |

### 2.8 Combined Parent + Student App (`/family`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| GET | `/family/children` | `PARENT` / `STUDENT` | List linked children (or self for Student) |
| GET | `/family/children/:studentId/dashboard` | `PARENT` (linked) / `STUDENT` (self) | Aggregated daily snapshot |
| GET | `/family/children/:studentId/attendance` | `PARENT` / `STUDENT` | Calendar & summary |
| POST | `/family/children/:studentId/leaves` | `PARENT` | Submit student leave request |
| GET | `/family/children/:studentId/homework` | `PARENT` / `STUDENT` | Assignments & status |
| POST | `/family/children/:studentId/homework/:hwId/submit` | `STUDENT` / `PARENT` | Submit assignment |
| GET | `/family/children/:studentId/results` | `PARENT` / `STUDENT` | Published marks & report card PDFs |
| GET | `/family/children/:studentId/fees/school` | `PARENT` | **School Fee** invoices, dues & receipts |
| GET | `/family/children/:studentId/fees/transport` | `PARENT` | **Transport Fee** invoices, dues & receipts |
| GET | `/family/children/:studentId/transport` | `PARENT` / `STUDENT` | Assigned route, stop, trip status, live GPS |
| GET/POST | `/family/notifications/preferences` | `PARENT` / `STUDENT` | Push & WhatsApp opt-in controls |

### 2.9 AI Assistant & Uploads (`/ai`, `/uploads`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/ai/chat` | Authenticated | Scoped RAG + read-only tool chat (`activeStudentId` validated) |
| POST | `/ai/chat/:id/escalate` | Authenticated | Flag conversation for human school office follow-up |
| POST | `/admin/ai/knowledge-docs` | `SCHOOL_ADMIN`, `PRINCIPAL` | Upload & trigger KB indexing |
| POST | `/uploads/presign` | Authenticated | Request scoped S3 pre-signed PUT URL (MIME & size checked) |

### 2.10 External Webhooks (`/webhooks`)

| Method | Endpoint | Verification | Description |
| --- | --- | --- | --- |
| POST | `/webhooks/payments/:provider` | HMAC signature verification | Payment success/failure/refund callbacks |
| GET/POST | `/webhooks/whatsapp` | Meta verify token + `X-Hub-Signature-256` | Message delivery statuses & inbound replies |
| POST | `/webhooks/gps/:provider` | Provider API key / HMAC | Hardware GPS telemetry ingestion |
