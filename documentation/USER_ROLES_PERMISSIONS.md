# SCHOOL OS: User Roles & Permissions (RBAC)

| Field | Value |
| --- | --- |
| Authorization Model | RBAC + Attribute-Based Scope (School, Class, Section, Child, Route) |
| Last Updated | 2026-12-26 |

---

## 1. Defined Roles

| Role Key | Display Name | Primary Client | Scope |
| --- | --- | --- | --- |
| `SUPER_ADMIN` | Super Admin | `apps/admin` | Platform-wide across all schools/campuses |
| `SCHOOL_ADMIN` | School Admin | `apps/admin` | Single school/campus (assigned `school_id`) |
| `PRINCIPAL` | Principal | `apps/admin` | Single school/campus (academic & executive oversight) |
| `ACCOUNTANT` | Finance / Fee Clerk | `apps/admin` | Single school, School Fee & Transport Fee modules |
| `TRANSPORT_MANAGER` | Transport Manager | `apps/admin` | Single school, Transport ERP & Transport Fee view |
| `RECEPTIONIST` | Front Office / Admissions | `apps/admin` | Single school, admissions, inquiries, basic directory |
| `TEACHER` | Teacher | `apps/teacher-app` | Assigned classes, sections, and subjects only |
| `DRIVER` | Bus Driver / Attendant | Mobile endpoint (TBD) | Assigned vehicle and active trip only |
| `PARENT` | Parent / Guardian | `apps/family-app` | Actively linked children only (`GuardianStudentLink`) |
| `STUDENT` | Student | `apps/family-app` | Own profile, academics, homework, timetable, notices |

> Note: Whether `DRIVER` receives a lightweight mode inside the Teacher App, a separate tiny Driver App, or web-mobile access is logged in [MISSING_REQUIREMENTS.md](./MISSING_REQUIREMENTS.md).

---

## 2. Permission Matrix

Legend: **C** = Create, **R** = Read, **U** = Update, **D** = Delete/Archive, **A** = Approve/Publish, **Own** = Scoped to assigned classes/linked children/self, **-** = No access.

| Module / Resource | Super Admin | School Admin | Principal | Accountant | Transport Mgr | Teacher | Parent | Student |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Schools / Tenancy / Billing Config | C,R,U,D | R | R | - | - | - | - | - |
| Integration Keys (PayGW, WA, AI) | C,R,U | R (masked) | - | - | - | - | - | - |
| Academic Structure (Class/Section/Subject) | R | C,R,U,D | C,R,U,A | R | R | R (Own) | R (Own) | R (Own) |
| Admissions & Student Records | R | C,R,U,D,A | R,A | R | R (basic) | R (Own) | R (Own) | R (Own) |
| Staff Directory & Roles | R | C,R,U,D | R,A | - | R (transport) | R (self) | - | - |
| Attendance | R | C,R,U | R,U,A | - | - | C,R,U (Own) | R (Own) | R (Own) |
| Leave Requests (Student) | - | R,A | R,A | - | - | R,A (Own) | C,R (Own) | R (Own) |
| Leave Requests (Staff) | - | R,A | R,A | - | - | C,R (self) | - | - |
| Timetable | R | C,R,U,D | C,R,U,A | - | - | R (Own) | R (Own) | R (Own) |
| Homework & Submissions | - | R | R | - | - | C,R,U,D (Own) | R (Own) | R,C (Own) |
| Exams, Marks & Report Cards | - | C,R,U,A | R,U,A | - | - | C,R,U (Own) | R (published) | R (published) |
| **School Fee** Structures & Invoices | R | C,R,U,A | R | C,R,U | - | - | R (Own) | R* (if enabled) |
| **Transport Fee** Structures & Invoices | R | C,R,U,A | R | C,R,U | R | - | R (Own) | R* (if enabled) |
| Online Payments & Receipts | R (audit) | R,A (refund) | R | C,R,U | R (transport status) | - | C,R (Own) | - |
| Fee Waivers / Discounts / Refunds | R (audit) | A | A | C,R | - | - | - | - |
| Vehicles, Routes, Stops & Allocations | R | C,R,U,D | R | R | C,R,U,D | - | R (Own) | R (Own) |
| Trip Logs & Live GPS | R | R | R | - | C,R,U | - | R (Own active) | R (Own active) |
| Public Website CMS | R | C,R,U,D,A | C,R,U,A | - | - | - | R (public) | R (public) |
| Announcements & WhatsApp Campaigns | R | C,R,U,A | C,R,U,A | R (fee templates) | R (trip templates) | C,R (Own class) | R (Own) | R (Own) |
| AI School Assistant | R (metrics) | C,R,U (KB) | C,R,U (KB) | - | - | R (if enabled) | R (Own child) | R (Own, safe) |
| Audit Logs | R (all) | R (school) | R (school) | R (finance) | R (transport) | - | - | - |

\* Student fee visibility is disabled by default and configurable per school policy (parents remain the primary payers).

---

## 3. Attribute-Based Scope Enforcement Rules

1. **Tenant Isolation**: Every non-`SUPER_ADMIN` request is strictly locked to `req.user.schoolId`. Attempting to read a resource from another `school_id` returns `404 Not Found` (preventing ID enumeration).
2. **Multi-Child Parent Check**: Parent endpoints require `studentId` and verify `guardian_student_links` where `parent_user_id = req.user.id`, `student_id = :studentId`, `status = 'ACTIVE'`, and `can_view_academics` / `can_pay_fees` flags match the action.
3. **Custody / Restricted Guardian Support**: Optional `relationship` and permission flags (`can_pay_fees`, `can_pickup_transport`, `can_view_location`, `is_primary`) allow schools to handle separated guardians safely.
4. **Teacher Assignment Check**: Teachers can mark attendance, assign homework, or enter marks **only** for `class_section_id` / `subject_id` where an active `teacher_assignments` row exists for the current academic year.
5. **Published-Only Gate**: Parents and students cannot see exam marks or report cards until `report_card.status = 'PUBLISHED'`.
6. **Financial Immutability**: Posted payments and issued receipts cannot be deleted or edited directly by any role, including `SUPER_ADMIN`. Corrections use credit notes, refunds, or reversal entries with mandatory reason and audit log.
7. **MFA Requirement**: `SUPER_ADMIN`, `SCHOOL_ADMIN`, `PRINCIPAL`, and `ACCOUNTANT` must use MFA in production.
