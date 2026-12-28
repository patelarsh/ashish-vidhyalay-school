# SCHOOL OS: Database Design

| Field | Value |
| --- | --- |
| Engine | PostgreSQL 16+ |
| ORM | Prisma ORM (`database/schema/schema.prisma`) |
| Key Pattern | Strict `school_id` tenant scoping, UUIDv7/UUIDv4 PKs, immutable financial ledgers |
| Last Updated | 2026-12-26 |

---

## 1. Global Design Conventions

- **Primary Keys**: `id UUID` (UUIDv4 or UUIDv7 for index locality).
- **Timestamps**: `created_at TIMESTAMPTZ NOT NULL`, `updated_at TIMESTAMPTZ NOT NULL`. Stored in UTC; formatted in `school.timezone` at the presentation layer.
- **Soft Delete**: Master records (`students`, `staff`, `vehicles`, `routes`, `notices`) use `deleted_at TIMESTAMPTZ NULL`. Financial records (`fee_invoices`, `payment_transactions`, `receipts`, `ledger_entries`) are **never** deleted.
- **Money**: Stored as `INTEGER` minor units (e.g., paise/cents) or `NUMERIC(12,2)` consistently across every billing table; never `FLOAT`. Recommended: `BIGINT amount_minor` paired with `currency CHAR(3)`.
- **Tenant Column**: Every school-scoped table includes `school_id UUID NOT NULL` with composite indexes beginning with `school_id`.
- **Naming**: `snake_case` tables (plural) and columns in PostgreSQL; mapped cleanly in Prisma via `@map` / `@@map`.

---

## 2. Core Domain Tables

### 2.1 Tenancy, Auth & Users

| Table | Purpose | Key Columns & Constraints |
| --- | --- | --- |
| `schools` | School/campus registry | `id`, `code UNIQUE`, `name`, `timezone`, `currency`, `status`, `settings_json` |
| `academic_years` | Academic sessions | `id`, `school_id`, `name`, `start_date`, `end_date`, `is_current` |
| `users` | Unified login identity | `id`, `school_id NULL` (null for `SUPER_ADMIN`), `email UNIQUE NULL`, `phone UNIQUE NULL`, `password_hash`, `mfa_enabled`, `mfa_secret_enc`, `status` |
| `roles` | Role catalog | `id`, `key UNIQUE` (`SUPER_ADMIN`, `SCHOOL_ADMIN`, `TEACHER`, `PARENT`, `STUDENT`, etc.) |
| `user_roles` | Role assignments | `user_id`, `role_id`, `school_id`, `UNIQUE(user_id, role_id, school_id)` |
| `refresh_sessions` | Revocable refresh tokens | `id`, `user_id`, `token_hash`, `device_info`, `expires_at`, `revoked_at` |
| `students` | Student master record | `id`, `school_id`, `user_id NULL` (optional login), `admission_no`, `first_name`, `last_name`, `dob`, `gender`, `status`, `UNIQUE(school_id, admission_no)` |
| `guardians` | Parent/guardian profile | `id`, `school_id`, `user_id UNIQUE`, `full_name`, `phone`, `email`, `whatsapp_opt_in`, `whatsapp_opt_in_at` |
| `guardian_student_links` | **Multi-child linkage** | `id`, `school_id`, `guardian_id`, `student_id`, `relationship`, `is_primary`, `can_view_academics`, `can_pay_fees`, `can_pickup_transport`, `can_view_location`, `status`, `UNIQUE(guardian_id, student_id)` |
| `staff_profiles` | Teachers, admin, drivers | `id`, `school_id`, `user_id UNIQUE`, `employee_code`, `department`, `designation`, `join_date`, `status` |

### 2.2 Academics, Attendance, Homework & Exams

| Table | Purpose | Key Columns & Constraints |
| --- | --- | --- |
| `classes` | Grade levels (e.g., Grade 1) | `id`, `school_id`, `name`, `display_order` |
| `sections` | Class sections (e.g., 1-A) | `id`, `school_id`, `class_id`, `name`, `room`, `capacity`, `class_teacher_id` |
| `student_enrollments` | Year-specific placement | `id`, `school_id`, `academic_year_id`, `student_id`, `section_id`, `roll_no`, `status`, `UNIQUE(academic_year_id, student_id)` |
| `subjects` | Subject catalog | `id`, `school_id`, `code`, `name`, `is_elective` |
| `teacher_assignments` | Teacher-subject-section map | `id`, `school_id`, `academic_year_id`, `teacher_id`, `section_id`, `subject_id` |
| `timetable_slots` | Weekly class schedule | `id`, `school_id`, `academic_year_id`, `section_id`, `day_of_week`, `period_no`, `start_time`, `end_time`, `subject_id`, `teacher_id` |
| `attendance_records` | Daily/period attendance | `id`, `school_id`, `student_id`, `section_id`, `date`, `period_no NULL`, `status` (`PRESENT`/`ABSENT`/`LATE`/`EXCUSED`), `marked_by`, `client_batch_id NULL`, `edit_reason NULL` |
| `leave_requests` | Student & staff leave | `id`, `school_id`, `applicant_type`, `student_id NULL`, `staff_id NULL`, `start_date`, `end_date`, `reason`, `status`, `reviewed_by` |
| `homeworks` | Assignments | `id`, `school_id`, `section_id`, `subject_id`, `teacher_id`, `title`, `description`, `due_date`, `attachments_json` |
| `homework_submissions` | Student uploads | `id`, `school_id`, `homework_id`, `student_id`, `submitted_at`, `files_json`, `status`, `remarks` |
| `exams` | Exam terms/events | `id`, `school_id`, `academic_year_id`, `name`, `start_date`, `end_date`, `is_published` |
| `exam_marks` | Subject marks | `id`, `school_id`, `exam_id`, `student_id`, `subject_id`, `marks_obtained`, `max_marks`, `grade`, `remarks`, `UNIQUE(exam_id, student_id, subject_id)` |
| `report_cards` | Published PDF report cards | `id`, `school_id`, `exam_id`, `student_id`, `status` (`DRAFT`/`MODERATED`/`PUBLISHED`), `pdf_s3_key`, `published_at` |

### 2.3 Separate School Fee & Transport Fee Billing + Payments

Strict separation is enforced via `fee_category ENUM('SCHOOL', 'TRANSPORT')` on invoices, fee heads, receipt series, and ledger entries.

| Table | Purpose | Key Columns & Constraints |
| --- | --- | --- |
| `fee_heads` | Billing categories | `id`, `school_id`, `category` (`SCHOOL`/`TRANSPORT`), `code`, `name`, `is_refundable` |
| `school_fee_structures` | Class-wise school fees | `id`, `school_id`, `academic_year_id`, `class_id`, `fee_head_id`, `amount_minor`, `frequency` (`MONTHLY`/`QUARTERLY`/`TERM`/`ANNUAL`/`ONE_TIME`) |
| `transport_fee_slabs` | Route/zone/stop fee slabs | `id`, `school_id`, `academic_year_id`, `route_id NULL`, `zone_name`, `trip_type` (`BOTH`/`PICKUP_ONLY`/`DROP_ONLY`), `amount_minor`, `frequency` |
| `fee_discounts` | Scholarships & waivers | `id`, `school_id`, `student_id`, `category` (`SCHOOL`/`TRANSPORT`), `discount_type` (`PERCENT`/`FIXED`), `value`, `reason`, `approved_by` |
| `fee_invoices` | Issued invoices (strictly separated) | `id`, `school_id`, `academic_year_id`, `student_id`, `category` (`SCHOOL`/`TRANSPORT`), `invoice_no`, `period_label`, `subtotal_minor`, `discount_minor`, `late_fee_minor`, `total_minor`, `paid_minor`, `due_date`, `status` (`UNPAID`/`PARTIAL`/`PAID`/`WAIVED`/`CANCELLED`), `UNIQUE(school_id, invoice_no)` |
| `fee_invoice_items` | Line items | `id`, `invoice_id`, `fee_head_id`, `description`, `amount_minor` |
| `payment_transactions` | Gateway & offline payments | `id`, `school_id`, `payer_user_id`, `idempotency_key UNIQUE`, `gateway_name`, `gateway_order_id`, `gateway_payment_id`, `method` (`ONLINE`/`UPI`/`CARD`/`NETBANKING`/`CASH`/`CHEQUE`/`BANK_TRANSFER`), `amount_minor`, `currency`, `status` (`INITIATED`/`PENDING`/`SUCCESS`/`FAILED`/`REFUNDED`), `raw_webhook_hash`, `paid_at` |
| `payment_allocations` | Maps payment to invoices | `id`, `payment_id`, `invoice_id`, `allocated_minor`, `category` (`SCHOOL`/`TRANSPORT`) |
| `receipts` | Immutable digital receipts | `id`, `school_id`, `payment_id`, `student_id`, `category` (`SCHOOL`/`TRANSPORT`), `receipt_no`, `pdf_s3_key`, `issued_at`, `UNIQUE(school_id, category, receipt_no)` |
| `refunds` | Reversals & refunds | `id`, `school_id`, `payment_id`, `amount_minor`, `reason`, `status`, `approved_by`, `gateway_refund_id` |

### 2.4 Transport ERP

| Table | Purpose | Key Columns & Constraints |
| --- | --- | --- |
| `vehicles` | Fleet master | `id`, `school_id`, `registration_no`, `model`, `capacity`, `insurance_expiry`, `fitness_expiry`, `puc_expiry`, `gps_device_id`, `status` |
| `drivers` | Driver/conductor compliance | `id`, `school_id`, `staff_id`, `license_no`, `license_expiry`, `badge_no`, `police_verified`, `status` |
| `transport_routes` | Routes | `id`, `school_id`, `code`, `name`, `vehicle_id`, `driver_id`, `conductor_id NULL`, `status` |
| `transport_stops` | Ordered route stops | `id`, `school_id`, `route_id`, `name`, `zone_name`, `sequence_order`, `latitude`, `longitude`, `morning_eta`, `afternoon_eta` |
| `student_transport_allocations` | Student-route binding | `id`, `school_id`, `academic_year_id`, `student_id`, `route_id`, `stop_id`, `trip_type`, `slab_id`, `effective_from`, `effective_to NULL`, `status` |
| `transport_trips` | Daily trip execution | `id`, `school_id`, `route_id`, `vehicle_id`, `driver_id`, `trip_date`, `direction` (`MORNING`/`AFTERNOON`), `started_at`, `ended_at`, `status` |
| `transport_boarding_logs` | Pickup/drop scans | `id`, `trip_id`, `student_id`, `stop_id`, `event_type` (`BOARDED`/`DROPPED`/`ABSENT`), `recorded_at`, `recorded_by` |
| `vehicle_telemetry` | GPS pings (retained short-term) | `id`, `school_id`, `vehicle_id`, `trip_id`, `latitude`, `longitude`, `speed_kph`, `recorded_at` |

### 2.5 Website CMS, Communications, AI & Audit

| Table | Purpose | Key Columns & Constraints |
| --- | --- | --- |
| `admission_inquiries` | Public website applications | `id`, `school_id`, `tracking_code UNIQUE`, `student_name`, `target_class`, `guardian_name`, `phone`, `email`, `documents_json`, `status` |
| `cms_contents` | Notices, news, events, pages | `id`, `school_id`, `type`, `slug`, `title`, `body_md`, `media_json`, `published_at`, `is_public`, `UNIQUE(school_id, type, slug)` |
| `announcements` | Targeted internal circulars | `id`, `school_id`, `title`, `body`, `target_type` (`SCHOOL`/`CLASS`/`SECTION`/`ROUTE`/`STUDENT`), `target_ref_ids_json`, `send_push`, `send_whatsapp`, `created_by` |
| `messages` | Parent-teacher chat | `id`, `school_id`, `thread_id`, `sender_user_id`, `body`, `attachments_json`, `read_at` |
| `notification_logs` | FCM & WhatsApp delivery log | `id`, `school_id`, `channel` (`FCM`/`WHATSAPP`/`EMAIL`), `recipient_user_id`, `template_name`, `provider_msg_id`, `status`, `error_code`, `sent_at`, `delivered_at` |
| `ai_knowledge_docs` | Approved school KB for RAG | `id`, `school_id`, `title`, `s3_key`, `checksum`, `chunk_count`, `status` |
| `ai_conversations` | Scoped assistant chats | `id`, `school_id`, `user_id`, `active_student_id NULL`, `role_context`, `created_at` |
| `ai_messages` | Individual turns & usage | `id`, `conversation_id`, `sender` (`USER`/`ASSISTANT`), `content`, `tool_calls_json`, `tokens_used`, `escalated` |
| `audit_logs` | Append-only security/change log | `id`, `school_id NULL`, `actor_user_id`, `action`, `resource_type`, `resource_id`, `before_json`, `after_json`, `ip_address`, `user_agent`, `created_at` |

---

## 3. Critical Indexing & Retention Strategy

- **Composite Tenant Indexes**: `(school_id, status)`, `(school_id, student_id, category, status)` on `fee_invoices`, `(school_id, section_id, date)` on `attendance_records`.
- **Telemetry Retention**: Partition or prune `vehicle_telemetry` after a configurable retention window (e.g., 30 to 90 days) to prevent bloat.
- **Audit Immutability**: Revoke `UPDATE` and `DELETE` privileges on `audit_logs` and `receipts` at the database role level in production.
- **Receipt Numbering**: Use a dedicated transactional counter table `number_sequences (school_id, scope_key, current_val)` with `SELECT ... FOR UPDATE` so School Fee receipts (`SCH-2026-0001`) and Transport Fee receipts (`TRN-2026-0001`) are strictly gap-free and collision-free.
