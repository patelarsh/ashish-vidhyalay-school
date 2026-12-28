# SCHOOL OS: Software Requirements Specification (SRS)

| Field | Value |
| --- | --- |
| Document Version | 1.0 (Phase 0 Draft) |
| Last Updated | 2026-12-26 |

---

## 1. Functional Requirements by Module

### 1.1 Public School Website (`apps/website`)

| ID | Requirement | Priority |
| --- | --- | --- |
| WEB-01 | Responsive marketing pages: Home, About, Principal's Message, Academics, Faculty, Facilities, Gallery, News/Events, Contact | High |
| WEB-02 | Online Admission Inquiry & Application form with document upload (S3 pre-signed URLs) and status tracking | High |
| WEB-03 | Public Notice Board, Academic Calendar, and Downloadable Circulars (PDF) | High |
| WEB-04 | CMS-driven content managed from School Admin Dashboard (no code deploys for notices/gallery/events) | High |
| WEB-05 | SEO metadata, Open Graph tags, sitemap.xml, robots.txt, and structured data (JSON-LD) | Medium |
| WEB-06 | Embedded Transport Route overview (public stop names/zones only, no live GPS or student data) | Low |
| WEB-07 | Contact form with rate limiting, server validation, and spam protection | High |

### 1.2 Super Admin Web Dashboard (`apps/admin` - Super Admin area)

| ID | Requirement | Priority |
| --- | --- | --- |
| SA-01 | Manage schools/campuses (create, suspend, configure academic session, branding, timezone, currency) | High |
| SA-02 | Provision School Admin / Principal accounts and enforce MFA | High |
| SA-03 | Configure external integrations per school: Payment Gateway keys (encrypted), WhatsApp Business credentials, AI provider quotas, S3 buckets | High |
| SA-04 | Platform-wide health overview: queue depth, failed webhooks, WhatsApp delivery rates, payment reconciliation exceptions | High |
| SA-05 | Feature flags and module entitlements per school (e.g., Transport ERP, AI Assistant, WhatsApp automation) | Medium |
| SA-06 | Immutable audit log viewer across all tenants and administrative actions | High |
| SA-07 | Support impersonation mode (time-limited, read-only default, strictly audited, banner-indicated) | Low |

### 1.3 School Admin / Principal Web Dashboard (`apps/admin` - School area)

| ID | Requirement | Priority |
| --- | --- | --- |
| ADM-01 | Academic setup: academic years, terms, classes/grades, sections, subjects, teacher assignments, rooms | High |
| ADM-02 | Student lifecycle: admissions approval, enrollment, roll numbers, promotion, section transfer, TC/withdrawal, alumni archive | High |
| ADM-03 | Staff/HR directory: teachers, drivers, conductors, admin staff, role assignments, leave approvals | High |
| ADM-04 | Parent account linking: link one parent account to multiple children (siblings), manage primary/secondary guardians, custody flags | High |
| ADM-05 | Attendance oversight: school-wide daily dashboard, absentee alerts, edit-with-reason audit trail | High |
| ADM-06 | Timetable management: period templates, weekly schedules, substitute teacher assignment | High |
| ADM-07 | Exams & report cards: exam schedules, grading scales, marks moderation, publish toggle, PDF report cards | High |
| ADM-08 | Separate **School Fee** management: fee heads, class-wise structures, scholarships/discounts, late fees, installments, invoices, receipts, defaulters | High |
| ADM-09 | Separate **Transport Fee** management: route/zone/stop-wise fee slabs, monthly/term billing, opt-in/opt-out effective dates, separate invoices & receipts | High |
| ADM-10 | Refund, waiver, cheque bounce, and manual/offline payment recording with approval workflows | High |
| ADM-11 | Communication hub: announcements, targeted circulars (school/class/section/route/student), WhatsApp template campaigns | High |
| ADM-12 | Website CMS: edit notices, events, gallery albums, faculty profiles, homepage banners, admission settings | High |
| ADM-13 | Analytics & exports: attendance trends, fee collection vs. due (School vs. Transport separately), transport utilization (CSV/XLSX/PDF) | Medium |
| ADM-14 | AI Assistant governance: manage approved knowledge base documents (handbooks, fee policies, calendars), inspect usage & escalation flags | Medium |

### 1.4 Transport ERP

| ID | Requirement | Priority |
| --- | --- | --- |
| TRN-01 | Vehicle registry: bus/van details, registration number, seating capacity, insurance/fitness/PUC expiry alerts | High |
| TRN-02 | Driver & conductor registry: license numbers, expiry alerts, police verification records, contact details | High |
| TRN-03 | Route & stop builder: morning/afternoon trips, ordered stops, pickup/drop ETAs, geo-coordinates | High |
| TRN-04 | Student transport allocation: assign student to route, stop, and trip type (both ways, pickup only, drop only) with effective dates | High |
| TRN-05 | Automated link to **Transport Fee** billing (separate ledger from School Fee) based on active allocation and stop/zone slab | High |
| TRN-06 | Daily trip logs & student boarding/alighting attendance (pickup/drop timestamps) | High |
| TRN-07 | Trip notifications via Push (FCM) and optional WhatsApp: trip started, approaching stop, student boarded/dropped, delay alert | Medium |
| TRN-08 | Live GPS tracking integration (adapter-based to support GPS hardware vendor or driver app fallback; vendor TBD) | Medium |
| TRN-09 | Maintenance, fuel logs, and incident reporting per vehicle | Low |

### 1.5 Teacher Mobile App (`apps/teacher-app`, Flutter Android & iOS)

| ID | Requirement | Priority |
| --- | --- | --- |
| TCH-01 | Secure login with session persistence, biometric unlock option, and logout across devices | High |
| TCH-02 | Daily dashboard: today's timetable, pending attendance classes, announcements, quick actions | High |
| TCH-03 | Mark daily/period student attendance with offline draft queue and conflict-safe sync | High |
| TCH-04 | Create and manage homework/assignments with file/photo attachments (camera/gallery/PDF) | High |
| TCH-05 | Enter exam marks and remarks for assigned subjects; save draft and submit for moderation | High |
| TCH-06 | Class announcements and direct parent-teacher messaging with quiet hours and moderation logs | High |
| TCH-07 | Student profile quick-view (assigned classes only): attendance summary, guardian contact (masked/controlled if configured) | Medium |
| TCH-08 | Leave application and approval status tracking | Medium |
| TCH-09 | Push notifications for schedule changes, circulars, parent messages, and leave decisions | High |

### 1.6 Combined Parent + Student Mobile App (`apps/family-app`, Flutter Android & iOS)

| ID | Requirement | Priority |
| --- | --- | --- |
| FAM-01 | Single mobile app supporting both **Parent** and **Student** experiences via account role & explicit profile switcher | High |
| FAM-02 | **Multi-child support**: Parents linked to 2+ children switch seamlessly between children with a persistent child switcher | High |
| FAM-03 | Unified dashboard scoped to active child: today's attendance, timetable, homework due, upcoming exams, fee dues badge, transport status | High |
| FAM-04 | Attendance history calendar (monthly/term view) and leave request submission by parent | High |
| FAM-05 | Homework viewer, attachment downloads, and student submission upload (where enabled) | High |
| FAM-06 | Exam timetable, published results, and downloadable PDF report cards | High |
| FAM-07 | **Separate Fee Views & Payments**: distinct tabs for **School Fees** and **Transport Fees**, itemized invoices, online checkout (combined or separate payment option TBD), and downloadable digital PDF receipts | High |
| FAM-08 | Transport module: assigned route, stop, driver/bus info, trip status notifications, and live map when GPS enabled | High |
| FAM-09 | Circulars, school calendar, event reminders, and controlled parent-teacher chat | High |
| FAM-10 | AI-powered School Assistant chat scoped strictly to the active child's authorized data and approved school knowledge base | High |
| FAM-11 | Notification preferences (Push + WhatsApp opt-in/opt-out per category) and multi-language readiness | Medium |

### 1.7 Online Payments & Digital Receipts

| ID | Requirement | Priority |
| --- | --- | --- |
| PAY-01 | Strict ledger separation: School Fee invoices/payments and Transport Fee invoices/payments are tracked with separate ledger codes and receipt series | High |
| PAY-02 | Idempotent payment initiation (`Idempotency-Key`) preventing duplicate charges | High |
| PAY-03 | Server-side webhook signature verification; client callbacks never mark an invoice as paid | High |
| PAY-04 | Atomic receipt generation (immutable sequential receipt number per school/year/fee category) stored as PDF in S3 | High |
| PAY-05 | Automated receipt delivery via in-app download, push notification link, email (optional), and WhatsApp Business template | High |
| PAY-06 | Partial payment handling (configurable by school policy), refunds, failed/pending reconciliation job | High |

### 1.8 Official WhatsApp Business Cloud API Integration

| ID | Requirement | Priority |
| --- | --- | --- |
| WA-01 | Official Meta WhatsApp Business Cloud API only (no unofficial scraping or browser automation) | High |
| WA-02 | Template registry synced/mapped to Meta-approved templates (attendance alert, fee reminder, payment receipt, transport alert, circular, OTP) | High |
| WA-03 | Opt-in consent tracking per phone number and immediate opt-out (`STOP`) compliance | High |
| WA-04 | Async dispatch via Redis/BullMQ with exponential backoff, rate limiting, and webhook delivery status tracking (`sent`, `delivered`, `read`, `failed`) | High |
| WA-05 | Inbound webhook verification (`X-Hub-Signature-256`) and routing for quick replies or AI assistant handoff | Medium |

### 1.9 AI-Powered School Assistant

| ID | Requirement | Priority |
| --- | --- | --- |
| AI-01 | Retrieval-Augmented Generation (RAG) grounded in school-approved documents (handbook, fee rules, calendar, policies, routes) | High |
| AI-02 | Tool-assisted read-only queries scoped strictly to authenticated user permissions (e.g., "What is my child's pending transport fee?", "Any homework due tomorrow?") | High |
| AI-03 | Strict guardrails: no cross-child/cross-family data leakage, no mutating financial records, no medical/legal advice, explicit "I don't know, please contact the school office" fallback | High |
| AI-04 | Conversation logging (redacting sensitive tokens), per-school token budget caps, rate limiting, and escalation to human staff | High |

---

## 2. Non-Functional Requirements

| Category | Requirement | Target / Approach |
| --- | --- | --- |
| Availability | Production uptime target | Designed for HA containers + managed Postgres/Redis backups |
| Performance | API latency | Paginated queries, Redis caching for read-heavy dashboards, async heavy jobs (PDFs, bulk alerts) |
| Scalability | Multi-school & peak load | Stateless NestJS API instances horizontally scalable behind reverse proxy; queue workers scale independently |
| Reliability | Financial integrity | Double-entry style immutable payment ledger, transactional DB writes, webhook replay safety |
| Mobile UX | Low-bandwidth resilience | Caching last-synced timetable/notices; offline attendance queue for teachers |
| Responsiveness | Web apps | Desktop, tablet, and mobile browsers (320px to 1920px+); no horizontal overflow |
| Accessibility | Web & Mobile | WCAG 2.1 AA contrast, keyboard navigation, screen-reader labels, 44px minimum touch targets |
| Security | Zero-trust API | JWT + refresh rotation, RBAC + attribute checks (child/class/school scope), audit logs |
| Maintainability | Engineering quality | TypeScript strict mode, Dart analyzer, Prisma migrations, OpenAPI client generation |
| Localization | Future readiness | UTC timestamps in DB, school timezone formatting, i18n string keys (English default; additional languages TBD) |
| Excluded Platforms | Hard constraint | No Electron, no Windows desktop binary, no macOS desktop binary |
