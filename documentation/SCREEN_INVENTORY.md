# SCHOOL OS: Screen Inventory

| Field | Value |
| --- | --- |
| Scope | All 4 client applications (Web & Mobile only) |
| Last Updated | 2026-12-26 |

---

## 1. Public School Website (`apps/website` - Next.js)

| ID | Screen / Route | Key Purpose |
| --- | --- | --- |
| WEB-S01 | `/` (Home) | School identity, key highlights, latest notices, quick Admission CTA |
| WEB-S02 | `/about` | History, mission, vision, accreditation/board details |
| WEB-S03 | `/principal-message` | Leadership message |
| WEB-S04 | `/academics` | Curriculum, grade levels, departments |
| WEB-S05 | `/faculty` | Public faculty directory |
| WEB-S06 | `/facilities` | Labs, library, sports, campus amenities |
| WEB-S07 | `/transport` | Public route/zone overview (no GPS or student data) |
| WEB-S08 | `/admissions` | Admission process, eligibility, important dates |
| WEB-S09 | `/admissions/apply` | Multi-step online application + document upload |
| WEB-S10 | `/admissions/status` | Application status lookup via tracking code |
| WEB-S11 | `/notices` & `/notices/[slug]` | Public notice board and PDF circulars |
| WEB-S12 | `/calendar` & `/events` | Academic calendar & upcoming events |
| WEB-S13 | `/gallery` & `/gallery/[slug]` | Photo albums & event media |
| WEB-S14 | `/contact` | Address, map link, inquiry form |
| WEB-S15 | `/privacy`, `/terms`, `/refund-policy` | Legal & fee refund policies |

---

## 2. Admin Web Dashboard (`apps/admin` - Next.js)

### 2.1 Auth & Shared

| ID | Screen / Route | Roles |
| --- | --- | --- |
| ADM-S01 | `/login` | All web admin roles |
| ADM-S02 | `/mfa-verify` | Admin, Principal, Accountant |
| ADM-S03 | `/forgot-password` / `/reset-password` | All web admin roles |
| ADM-S04 | `/profile` & `/security` | All web admin roles |

### 2.2 Super Admin Area (`/super-admin/*`)

| ID | Screen / Route | Key Purpose |
| --- | --- | --- |
| SA-S01 | `/super-admin/overview` | Platform health, active schools, queue alerts |
| SA-S02 | `/super-admin/schools` | Create, view, configure, suspend schools/campuses |
| SA-S03 | `/super-admin/schools/[id]` | School settings, feature flags, academic session setup |
| SA-S04 | `/super-admin/integrations` | Payment Gateway, WhatsApp Cloud API, AI & S3 config per school |
| SA-S05 | `/super-admin/admins` | Provision School Admin & Principal accounts |
| SA-S06 | `/super-admin/queues-webhooks` | Failed jobs, payment/WA webhook logs, manual replay |
| SA-S07 | `/super-admin/audit-logs` | Cross-tenant immutable audit log explorer |

### 2.3 School Admin / Principal / Staff Area (`/school/*`)

| ID | Screen / Route | Key Purpose |
| --- | --- | --- |
| SCH-S01 | `/school/dashboard` | KPI overview: attendance today, School Fee vs Transport Fee collection, pending leaves, transport trips |
| SCH-S02 | `/school/academics/setup` | Academic years, classes, sections, subjects |
| SCH-S03 | `/school/academics/timetable` | Weekly period grid & substitute assignment |
| SCH-S04 | `/school/admissions` | Review public applications, approve/reject, convert to student |
| SCH-S05 | `/school/students` | Student directory, search, filter by class/section/transport |
| SCH-S06 | `/school/students/[id]` | Student 360 profile: guardians (multi-child links), attendance, grades, School Fees, Transport Fees, transport allocation, documents |
| SCH-S07 | `/school/parents` | Parent accounts & multi-child linking management |
| SCH-S08 | `/school/staff` | Teachers, admin staff, drivers, role assignments |
| SCH-S09 | `/school/attendance` | Daily school-wide attendance register, edits with reason |
| SCH-S10 | `/school/leaves` | Approve/reject student & staff leave requests |
| SCH-S11 | `/school/exams` | Exam schedules, grading scales, marks moderation, publish report cards |
| SCH-S12 | `/school/fees/school` | **School Fee** heads, class structures, invoices, defaulters |
| SCH-S13 | `/school/fees/transport` | **Transport Fee** slabs, allocation-linked invoices, defaulters |
| SCH-S14 | `/school/fees/payments` | Unified transaction log, offline entry, reconciliation, refunds |
| SCH-S15 | `/school/fees/receipts` | Receipt registry (`SCH-` / `TRN-`), preview & download PDF |
| SCH-S16 | `/school/fees/discounts` | Scholarships, sibling discounts, fee waivers & approvals |
| SCH-S17 | `/school/transport/vehicles` | Fleet master & insurance/fitness/PUC expiry alerts |
| SCH-S18 | `/school/transport/drivers` | Drivers/conductors & compliance status |
| SCH-S19 | `/school/transport/routes` | Route & ordered stop builder with ETAs & map coordinates |
| SCH-S20 | `/school/transport/allocations` | Assign/transfer/remove students from routes & stops |
| SCH-S21 | `/school/transport/trips` | Daily trips, boarding logs, live fleet map view |
| SCH-S22 | `/school/communications` | Circulars, targeted announcements, WhatsApp templates & delivery logs |
| SCH-S23 | `/school/cms` | Website CMS (notices, events, gallery, faculty, banners) |
| SCH-S24 | `/school/ai-assistant` | Knowledge base docs, usage quota, escalated conversations |
| SCH-S25 | `/school/reports` | Exportable reports (attendance, School vs Transport fees, transport) |
| SCH-S26 | `/school/settings` & `/school/audit-logs` | Branding, timezone, fee policies, school-scoped audit logs |

---

## 3. Teacher Mobile App (`apps/teacher-app` - Flutter Android & iOS)

| ID | Screen | Key Purpose |
| --- | --- | --- |
| TCH-S01 | Splash & Session Gate | Token check, force-update check, biometric unlock |
| TCH-S02 | Login / Forgot Password | Staff authentication |
| TCH-S03 | Today Dashboard | Next classes, pending attendance badge, announcements |
| TCH-S04 | Timetable | Daily/weekly teaching schedule |
| TCH-S05 | My Classes & Roster | Assigned sections & student quick list |
| TCH-S06 | Mark Attendance (Offline-Ready) | Toggle P/A/L/E, bulk "mark all present", sync queue indicator |
| TCH-S07 | Homework List & Create/Edit | Assign homework with camera/PDF attachment |
| TCH-S08 | Homework Submissions | Review student submissions & add remarks |
| TCH-S09 | Exam Marks Entry | Subject-wise marks entry, draft save, submit for moderation |
| TCH-S10 | Student Quick Profile | Attendance summary, remarks, controlled guardian contact |
| TCH-S11 | Messages (Threads & Chat) | Parent-teacher communication |
| TCH-S12 | Announcements & Circulars | Read school circulars, post class announcements |
| TCH-S13 | Leave Requests | Apply for staff leave & approve student leaves (if class teacher) |
| TCH-S14 | Notifications | Push notification inbox |
| TCH-S15 | Profile & Settings | Account info, biometric toggle, offline cache sync, logout |

---

## 4. Combined Parent + Student Mobile App (`apps/family-app` - Flutter Android & iOS)

| ID | Screen | Role | Key Purpose |
| --- | --- | --- | --- |
| FAM-S01 | Splash & Session Gate | Both | Session restore, app version check, biometric unlock |
| FAM-S02 | Login (Password / OTP) | Both | Unified login with role detection |
| FAM-S03 | Child / Account Switcher Sheet | Parent | Persistent modal/sheet to switch between linked children |
| FAM-S04 | Home Dashboard | Both | Active child snapshot: attendance today, next class, homework due, fee dues, bus status |
| FAM-S05 | Attendance Calendar & Summary | Both | Monthly/term grid, absent dates, percentages |
| FAM-S06 | Leave Requests | Parent | Submit & track leave for active child |
| FAM-S07 | Timetable | Both | Daily/weekly class schedule |
| FAM-S08 | Homework List & Detail | Both | View instructions, download files, upload submission |
| FAM-S09 | Exams & Report Cards | Both | Exam dates, published results, PDF report card download |
| FAM-S10 | Fees Overview (Tabbed) | Parent (Student opt-in) | Separate **School Fees** and **Transport Fees** tabs with distinct dues |
| FAM-S11 | Invoice Detail & Checkout | Parent | Itemized invoice breakdown & gateway payment |
| FAM-S12 | Payment Status & Receipt Viewer | Parent | Verified payment status & PDF receipt download/share (`SCH-`/`TRN-`) |
| FAM-S13 | Transport Status & Live Map | Both | Route, stop, driver info, boarding log, live GPS map |
| FAM-S14 | Circulars, Notices & Calendar | Both | School announcements & events |
| FAM-S15 | Parent-Teacher Messages | Parent | Direct threads with child's teachers |
| FAM-S16 | AI School Assistant Chat | Both | Scoped Q&A about school policies and active child data |
| FAM-S17 | Notifications Inbox | Both | Categorized alerts (attendance, fees, transport, academics) |
| FAM-S18 | Profile & Preferences | Both | Linked children overview, WhatsApp/Push opt-in, language, logout |
