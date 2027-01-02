# Session Log — 30 December 2026

**Project:** St. Mary's Convent & Primary School CRM
**Repo:** https://github.com/RayaGlobalVenture/raya-_convent-
**Branch:** master
**Stack:** Next.js 16 + TypeScript + Tailwind CSS v4 + Supabase

---

## Summary

Two major features were built, tested, and pushed to GitHub today.

---

## Feature 1 — School Onboarding Data → Supabase

**Commit:** `00e3809`
**Problem:** Schools added via `/onboarding` were saved only in `localStorage` — data was lost when the browser cleared.

### What was built

| File | Change |
|---|---|
| `supabase/schema.sql` | Added `schools` table + `alter table schools disable row level security` |
| `app/lib/db/schools.ts` | New file — `getSchools()` loads from Supabase, `saveSchool()` writes to it |
| `app/context/SchoolContext.tsx` | Loads schools from Supabase on mount; calls `saveSchool()` on add; removed `schoolhive_schools` localStorage key |

### How it works
- On page load, `SchoolContext` calls `getSchools()` → fetches from Supabase → falls back to `DEFAULT_SCHOOLS` if empty or error
- When admin adds a school via `/onboarding`, `saveSchool()` upserts to the `schools` table
- Active school ID still stored in `localStorage` (fast, no network needed)

### SQL run in Supabase
```sql
create table if not exists schools ( ... );
alter table schools disable row level security;
```

### Verified
- Added a school via `/onboarding` → row appeared in Supabase Table Editor instantly
- Refreshed page → school still loaded (from Supabase, not localStorage)
- Cleared localStorage → school still appeared (proves Supabase is source of truth)

---

## Feature 2 — Per-School Admin Login

**Commit:** `b071b03`
**Problem:** All admins shared one hardcoded dummy login. No real credentials, no link between a user and their school.

### What was built

| File | Change |
|---|---|
| `supabase/schema.sql` | Added `school_id` + `password` columns to `users` table; disabled RLS |
| `app/lib/types.ts` | Added `schoolId?: string` to `User` interface |
| `app/lib/db/users.ts` | New file — `loginUser(phone, password, role)` queries Supabase |
| `app/lib/db/schools.ts` | `saveSchool()` now also upserts an admin user row |
| `app/login/page.tsx` | Admin tab does real Supabase lookup; wrong password shows error; loading spinner on submit; demo quick-login removed for Admin |
| `app/onboarding/page.tsx` | Redirects to `/?schoolCreated=1&phone=…` after saving |
| `app/page.tsx` | Green credentials banner after onboarding; school switcher hidden for logged-in admins |

### How it works
1. Admin onboards a school at `/onboarding` with their phone number
2. `saveSchool()` upserts the school row AND creates an admin user:
   - `id = admin-{school-id}`
   - `role = ADMIN`
   - `password = phone number` (default)
   - `school_id = school id`
3. Homepage shows a green banner: *"Admin account created. Login with phone / password"*
4. Admin goes to `/login` → Admin tab → enters phone + password
5. `loginUser()` queries Supabase — match found → logs in, switches active school to their school
6. Wrong password → shows **"Wrong phone number or password."** inline error
7. Parent / Teacher demo flow unchanged

### SQL run in Supabase
```sql
alter table users add column if not exists school_id text references schools(id);
alter table users add column if not exists password  text;
alter table users disable row level security;
```

### Design decisions
- **School switcher hidden** for logged-in school admins (they are locked to their own school)
- **Default password = phone number** (shown in banner after onboarding)
- Parent / Teacher tabs still use demo quick-login — only Admin is real auth

### Verified (automated Playwright test from temp folder)
- Onboarded "Sunrise Academy" → banner appeared on homepage ✅
- Supabase `schools` + `users` rows both saved correctly ✅
- Admin login with correct phone/password → redirected to `/admin/admissions` ✅
- Sidebar showed "Sunrise / Academy" branding ✅
- Wrong password → error message shown, stayed on login page ✅
- Parent demo quick-login still worked ✅

---

## Commits Pushed Today

| Hash | Message |
|---|---|
| `b071b03` | feat: per-school admin login with Supabase credentials |
| `00e3809` | feat: persist school onboarding data to Supabase |

---

## Current Project State (after today)

- 10 pages built and working
- Supabase live with 13 tables (including `schools` and updated `users`)
- School onboarding fully persistent
- Each school has its own admin login
- Next suggested steps:
  - Change admin password after first login
  - Filter admin data strictly by `school_id` (attendance, fees, notifications)
  - Add real auth for Teacher and Parent roles
