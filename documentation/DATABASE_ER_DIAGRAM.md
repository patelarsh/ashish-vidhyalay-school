# SCHOOL OS: Database ER Diagram

| Field | Value |
| --- | --- |
| Format | Mermaid `erDiagram` |
| Last Updated | 2026-12-26 |

Diagrams are split into 4 focused views for readability.

---

## 1. Tenancy, Identity & Multi-Child Family Model

```mermaid
erDiagram
    SCHOOLS ||--o{ ACADEMIC_YEARS : has
    SCHOOLS ||--o{ USERS : scopes
    SCHOOLS ||--o{ STUDENTS : enrolls
    SCHOOLS ||--o{ GUARDIANS : registers
    SCHOOLS ||--o{ STAFF_PROFILES : employs

    USERS ||--o{ USER_ROLES : assigned
    ROLES ||--o{ USER_ROLES : grants
    USERS ||--o{ REFRESH_SESSIONS : holds
    USERS ||--o| GUARDIANS : profile
    USERS ||--o| STAFF_PROFILES : profile
    USERS ||--o| STUDENTS : optional_login

    GUARDIANS ||--o{ GUARDIAN_STUDENT_LINKS : links
    STUDENTS ||--o{ GUARDIAN_STUDENT_LINKS : belongs_to

    SCHOOLS {
        uuid id PK
        string code UK
        string name
        string timezone
        string currency
    }
    USERS {
        uuid id PK
        uuid school_id FK
        string email UK
        string phone UK
        boolean mfa_enabled
    }
    GUARDIAN_STUDENT_LINKS {
        uuid id PK
        uuid guardian_id FK
        uuid student_id FK
        string relationship
        boolean is_primary
        boolean can_pay_fees
        boolean can_view_location
    }
    STUDENTS {
        uuid id PK
        uuid school_id FK
        string admission_no
        string first_name
        string last_name
        string status
    }
```

---

## 2. Academics, Attendance, Homework & Exams

```mermaid
erDiagram
    CLASSES ||--o{ SECTIONS : contains
    ACADEMIC_YEARS ||--o{ STUDENT_ENROLLMENTS : tracks
    SECTIONS ||--o{ STUDENT_ENROLLMENTS : seats
    STUDENTS ||--o{ STUDENT_ENROLLMENTS : enrolled_in

    STAFF_PROFILES ||--o{ TEACHER_ASSIGNMENTS : teaches
    SECTIONS ||--o{ TEACHER_ASSIGNMENTS : assigned_to
    SUBJECTS ||--o{ TEACHER_ASSIGNMENTS : covers

    SECTIONS ||--o{ TIMETABLE_SLOTS : schedules
    SECTIONS ||--o{ ATTENDANCE_RECORDS : records
    STUDENTS ||--o{ ATTENDANCE_RECORDS : marked_for

    SECTIONS ||--o{ HOMEWORKS : assigned
    HOMEWORKS ||--o{ HOMEWORK_SUBMISSIONS : receives
    STUDENTS ||--o{ HOMEWORK_SUBMISSIONS : submits

    ACADEMIC_YEARS ||--o{ EXAMS : runs
    EXAMS ||--o{ EXAM_MARKS : collects
    STUDENTS ||--o{ EXAM_MARKS : earns
    EXAMS ||--o{ REPORT_CARDS : generates
    STUDENTS ||--o{ REPORT_CARDS : receives
```

---

## 3. Separate School Fee & Transport Fee Ledger + Payments

```mermaid
erDiagram
    FEE_HEADS ||--o{ SCHOOL_FEE_STRUCTURES : configures
    FEE_HEADS ||--o{ FEE_INVOICE_ITEMS : categorizes
    CLASSES ||--o{ SCHOOL_FEE_STRUCTURES : priced_for

    STUDENTS ||--o{ FEE_INVOICES : billed
    FEE_INVOICES ||--o{ FEE_INVOICE_ITEMS : contains
    FEE_INVOICES ||--o{ PAYMENT_ALLOCATIONS : settled_by

    USERS ||--o{ PAYMENT_TRANSACTIONS : initiates
    PAYMENT_TRANSACTIONS ||--o{ PAYMENT_ALLOCATIONS : splits_across
    PAYMENT_TRANSACTIONS ||--o{ RECEIPTS : generates
    PAYMENT_TRANSACTIONS ||--o{ REFUNDS : reversed_by

    TRANSPORT_ROUTES ||--o{ TRANSPORT_FEE_SLABS : prices
    TRANSPORT_FEE_SLABS ||--o{ STUDENT_TRANSPORT_ALLOCATIONS : applies_to

    FEE_INVOICES {
        uuid id PK
        uuid student_id FK
        enum category "SCHOOL | TRANSPORT"
        string invoice_no UK
        bigint total_minor
        bigint paid_minor
        enum status
    }
    RECEIPTS {
        uuid id PK
        uuid payment_id FK
        enum category "SCHOOL | TRANSPORT"
        string receipt_no UK
        string pdf_s3_key
    }
```

---

## 4. Transport ERP, Communications & AI Assistant

```mermaid
erDiagram
    VEHICLES ||--o{ TRANSPORT_ROUTES : runs_on
    DRIVERS ||--o{ TRANSPORT_ROUTES : drives
    TRANSPORT_ROUTES ||--o{ TRANSPORT_STOPS : includes
    TRANSPORT_ROUTES ||--o{ STUDENT_TRANSPORT_ALLOCATIONS : serves
    TRANSPORT_STOPS ||--o{ STUDENT_TRANSPORT_ALLOCATIONS : pickup_drop
    STUDENTS ||--o{ STUDENT_TRANSPORT_ALLOCATIONS : allocated

    TRANSPORT_ROUTES ||--o{ TRANSPORT_TRIPS : executes
    TRANSPORT_TRIPS ||--o{ TRANSPORT_BOARDING_LOGS : logs
    TRANSPORT_TRIPS ||--o{ VEHICLE_TELEMETRY : emits

    SCHOOLS ||--o{ AI_KNOWLEDGE_DOCS : indexes
    USERS ||--o{ AI_CONVERSATIONS : chats
    AI_CONVERSATIONS ||--o{ AI_MESSAGES : contains
    SCHOOLS ||--o{ AUDIT_LOGS : records
```
