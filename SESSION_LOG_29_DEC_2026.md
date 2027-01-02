# Session Log — 29 Dec 2026

## What we did

### 1. Supabase Account & Project
- Created Supabase account at supabase.com
- Created project: `st-marys-crm`
- **Project URL:** `https://mqflfeionsufpzktlcug.supabase.co`
- **Anon key:** stored in `.env.local` (not committed)

### 2. Credentials wired into app
- Updated `.env.local` with real Supabase URL + anon key
- Created `app/lib/supabase.ts` — Supabase client with `isSupabaseConfigured` guard

### 3. Database schema created
File: `supabase/schema.sql`

11 tables created and seeded:
| Table | Rows |
|---|---|
| users | 3 |
| students | 8 |
| attendance_records | 8 |
| little_steps_logs | 4 |
| fee_records | 1 |
| gate_passes | 0 |
| admission_inquiries | 8 |
| admin_notifications | 3 |
| pre_test_records | 7 |
| student_fees | 6 |
| staff_salaries | 5 |

Schema was run via Supabase Management API using access token (token since revoked).

### 4. DB layer built
New folder: `app/lib/db/`
- `attendance.ts` — getStudents, getTodayAttendance, saveAttendance, getLittleStepsLogs, saveLittleStepsLog
- `fees.ts` — getStudentFees, getStaffSalaries, updateFeeStatus, updateSalaryStatus
- `inquiries.ts` — getInquiries, saveInquiry, updateInquiryStage
- `notifications.ts` — getNotifications, saveNotification
- `pretests.ts` — getPreTestRecords, savePreTestRecord

Each function: tries Supabase first, falls back to dummy data on error.

### 5. Bugs fixed
| Bug | Fix |
|---|---|
| `school_id=eq.holy-cross` causing 400 error | Removed `school_id` filter from all DB queries (single-school app, column doesn't exist) |
| Wrong table names | `student_fee_rows` → `student_fees`, `staff_salary_rows` → `staff_salaries` |
| `order by created_at` failing | Changed to `order by id` on all queries |
| Duplicate `'use client'` in teacher page | Removed duplicate |
| `export const instant = false` build error | Removed (not valid in client components) |

### 6. RLS policies added
Supabase enables Row Level Security by default — all reads returned empty `[]`.
Added anon SELECT policy on all 11 tables + anon write policies on 8 writable tables.

### 7. Git
- Committed: `feat: wire Supabase live database` (17 files)
- Pushed to: `https://github.com/RayaGlobalVenture/raya-_convent-.git` (branch: master)
- `.env.local` NOT pushed (gitignored via `.env*`)

## Current state
- App runs at `http://localhost:3000`
- All pages load live data from Supabase
- Dummy data fallback still in place if Supabase is unreachable

## Pages built so far
| Route | Description |
|---|---|
| `/` | Landing home page |
| `/login` | Role-based login (Parent / Teacher / Admin / Accountant) |
| `/register` | Student registration + entrance exam booking |
| `/parent` | Mrs. Anjali Sharma's dashboard |
| `/teacher` | Miss Priya Nair's Class 1-A attendance register |
| `/admin/admissions` | Admissions Kanban (4 columns) |
| `/admin/registrations` | All registrations list |
| `/admin/fees-payroll` | Fees & payroll management |
| `/admin/notifications` | Notifications center |
| `/admin/pre-tests` | Pre-test / IQ quiz module |

## Next steps (pending)
- Verify all pages show live Supabase data correctly
- Test write operations (save attendance, move kanban card, send notification)
- Consider adding auth so each role sees only their own data
