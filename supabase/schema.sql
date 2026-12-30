-- ============================================================
-- St. Mary's Convent & Primary School CRM — Supabase Schema
-- Run this in Supabase → SQL Editor → New Query
-- ============================================================

-- ── USERS ───────────────────────────────────────────────────
create table if not exists users (
  id          text primary key,
  name        text not null,
  role        text not null check (role in ('PARENT','TEACHER','ADMIN','ACCOUNTANT')),
  phone       text,
  email       text,
  subtitle    text
);

insert into users values
  ('u-01','Mrs. Anjali Sharma','PARENT','98765 43210','anjali.sharma@gmail.com','Parent of Aarav Sharma · Class 1-A · Blue House'),
  ('u-02','Miss Priya Nair','TEACHER','91234 56789','priya.nair@stmarys.edu.in','Class Teacher · Class 1-A · St. Mary''s'),
  ('u-03','Sister Mary','ADMIN','90000 11111','admin@stmarys.edu.in','Principal & Admissions Admin · St. Mary''s')
on conflict (id) do nothing;

-- ── STUDENTS ────────────────────────────────────────────────
create table if not exists students (
  id           text primary key,
  admission_no text unique not null,
  roll_no      int not null,
  name         text not null,
  class_name   text not null,
  section      text not null,
  house        text not null check (house in ('Red','Blue','Green','Yellow')),
  blood_group  text,
  allergies    text,
  parent_id    text references users(id),
  parent_name  text
);

insert into students values
  ('stu-01','STM-2026-001',1,'Aarav Sharma','Class 1','A','Blue','B+','None','u-01','Mrs. Anjali Sharma'),
  ('stu-02','STM-2026-002',2,'Diya Nair','Class 1','A','Red','O+','Peanuts','p-02','Mr. Suresh Nair'),
  ('stu-03','STM-2026-003',3,'Kabir Verma','Class 1','A','Green','A+','None','p-03','Mrs. Rekha Verma'),
  ('stu-04','STM-2026-004',4,'Riya Patel','Class 1','A','Yellow','AB+','Dust','p-04','Mr. Rajan Patel'),
  ('stu-05','STM-2026-005',5,'Arjun Mehta','Class 1','A','Blue','O-','None','p-05','Mrs. Sunita Mehta'),
  ('stu-06','STM-2026-006',6,'Ananya Iyer','Class 1','A','Red','A-','Lactose','p-06','Mr. Venkat Iyer'),
  ('stu-07','STM-2026-007',7,'Dev Krishnan','Class 1','A','Green','B+','None','p-07','Mrs. Latha Krishnan'),
  ('stu-08','STM-2026-008',8,'Pooja Singh','Class 1','A','Yellow','O+','None','p-08','Mr. Harpal Singh')
on conflict (id) do nothing;

-- ── ATTENDANCE ──────────────────────────────────────────────
create table if not exists attendance_records (
  id               text primary key default gen_random_uuid()::text,
  student_id       text references students(id),
  date             date not null default current_date,
  status           text not null check (status in ('PRESENT','ABSENT','LEAVE')),
  time_in          text,
  parent_notified  boolean default false,
  unique (student_id, date)
);

insert into attendance_records (student_id, date, status, time_in, parent_notified) values
  ('stu-01', current_date, 'PRESENT', '8:25 AM', false),
  ('stu-02', current_date, 'PRESENT', '8:22 AM', false),
  ('stu-03', current_date, 'ABSENT',  null,       false),
  ('stu-04', current_date, 'PRESENT', '8:30 AM', false),
  ('stu-05', current_date, 'PRESENT', '8:27 AM', false),
  ('stu-06', current_date, 'PRESENT', '8:20 AM', false),
  ('stu-07', current_date, 'ABSENT',  null,       false),
  ('stu-08', current_date, 'PRESENT', '8:35 AM', false)
on conflict (student_id, date) do nothing;

-- ── LITTLE STEPS LOGS ───────────────────────────────────────
create table if not exists little_steps_logs (
  id                    text primary key,
  student_id            text references students(id),
  time                  text,
  tag_title             text,
  description           text,
  house_points_awarded  int default 0
);

insert into little_steps_logs values
  ('ls-01','stu-01','8:35 AM','Morning Assembly','Participated actively in morning prayer and assembly.',0),
  ('ls-02','stu-01','10:30 AM','Finished Tiffin','Ate full tiffin. Drank water.',0),
  ('ls-03','stu-01','12:15 PM','+5 Blue House Points','Awarded for neat handwriting in English exercise.',5),
  ('ls-04','stu-01','2:00 PM','Homework Assigned','Maths: Page 12, Q1-Q5. English: Write 5 sentences.',0)
on conflict (id) do nothing;

-- ── FEE RECORDS ─────────────────────────────────────────────
create table if not exists fee_records (
  id          text primary key,
  student_id  text references students(id),
  term        text,
  amount_inr  int,
  status      text check (status in ('PAID','PENDING')),
  receipt_no  text,
  paid_date   text
);

insert into fee_records values
  ('fee-01','stu-01','Term 1 (April - June 2026)',15000,'PAID','STM-RCP-2026-0041','5 April 2026')
on conflict (id) do nothing;

-- ── GATE PASSES ─────────────────────────────────────────────
create table if not exists gate_passes (
  id                 text primary key,
  student_id         text references students(id),
  guardian_name      text,
  guardian_relation  text,
  guardian_phone     text,
  otp_code           text,
  valid_from         text,
  valid_until        text,
  status             text check (status in ('ACTIVE','USED','EXPIRED'))
);

-- ── ADMISSION INQUIRIES ──────────────────────────────────────
create table if not exists admission_inquiries (
  id               text primary key,
  child_name       text not null,
  applying_class   text,
  parent_name      text,
  parent_phone     text,
  source           text,
  stage            text check (stage in ('NEW_INQUIRY','CAMPUS_VISIT','DOC_VERIFICATION','ENROLLED')),
  date             text,
  docs_verified    boolean default false,
  registration_id  text,
  inquiry_type     text,
  interest_level   text,
  exam_date        text,
  locality         text,
  email            text
);

insert into admission_inquiries (id,child_name,applying_class,parent_name,parent_phone,source,stage,date,docs_verified) values
  ('inq-01','Rohan Kapoor','Nursery','Mrs. Priya Kapoor','98100 22233','Walk-in','NEW_INQUIRY','18 Dec 2026',false),
  ('inq-02','Sia Joshi','KG-1','Mr. Amit Joshi','97200 44455','Phone','NEW_INQUIRY','19 Dec 2026',false),
  ('inq-03','Veer Malhotra','Class 1','Mrs. Neha Malhotra','99300 66677','Website','CAMPUS_VISIT','15 Dec 2026',false),
  ('inq-04','Tara Reddy','KG-2','Mr. Suresh Reddy','96400 88899','Referral','CAMPUS_VISIT','14 Dec 2026',false),
  ('inq-05','Ishaan Gupta','Class 2','Mrs. Kavita Gupta','95500 11122','Walk-in','DOC_VERIFICATION','10 Dec 2026',true),
  ('inq-06','Mira Desai','Nursery','Mr. Vishal Desai','94600 33344','Website','DOC_VERIFICATION','8 Dec 2026',false),
  ('inq-07','Krish Pillai','KG-1','Mrs. Deepa Pillai','93700 55566','Referral','ENROLLED','1 Dec 2026',true),
  ('inq-08','Zara Khan','Class 1','Mr. Faisal Khan','92800 77788','Walk-in','ENROLLED','28 Nov 2026',true)
on conflict (id) do nothing;

-- ── NOTIFICATIONS ───────────────────────────────────────────
create table if not exists admin_notifications (
  id           text primary key,
  title        text not null,
  message      text,
  audience     text check (audience in ('ALL_PARENTS','ALL_TEACHERS','BOTH','SPECIFIC_CLASS')),
  target_class text,
  priority     text check (priority in ('Normal','High','Urgent')),
  sent_at      text,
  status       text default 'Sent'
);

insert into admin_notifications values
  ('notif-01','Fee Due Reminder','Term 2 fees are due by 31 Dec 2026. Please pay at the school office or via UPI.','ALL_PARENTS',null,'High','20 Dec 2026, 10:00 AM','Sent'),
  ('notif-02','Staff Meeting - 24 Dec','All teaching staff must attend the year-end review meeting on 24 Dec at 3:00 PM in the conference room.','ALL_TEACHERS',null,'Urgent','19 Dec 2026, 4:30 PM','Sent'),
  ('notif-03','Winter Uniform Circular','Winter uniform is mandatory from 2 Jan 2027. Blue sweater + grey trousers/skirt. No exceptions.','BOTH',null,'Normal','15 Dec 2026, 9:00 AM','Sent')
on conflict (id) do nothing;

-- ── PRE-TEST RECORDS ────────────────────────────────────────
create table if not exists pre_test_records (
  id              text primary key,
  candidate_name  text,
  category        text check (category in ('STUDENT','TEACHER')),
  applying_for    text,
  iq_score        int,
  fitness_status  text,
  result          text check (result in ('PASSED','REVIEW','FAILED')),
  scheduled_date  text,
  test_category   text
);

insert into pre_test_records values
  ('pt-01','Rohan Kapoor','STUDENT','Nursery',72,'Fit (Cleared)','PASSED','18 Dec 2026','NURSERY_KG'),
  ('pt-02','Sia Joshi','STUDENT','KG-1',65,'Needs Follow-up','REVIEW','19 Dec 2026','NURSERY_KG'),
  ('pt-03','Veer Malhotra','STUDENT','Class 1',81,'Fit (Cleared)','PASSED','15 Dec 2026','PRIMARY'),
  ('pt-04','Tara Reddy','STUDENT','KG-2',48,'Fit (Cleared)','FAILED','14 Dec 2026','NURSERY_KG'),
  ('pt-05','Mr. Aryan Kapoor','TEACHER','Primary Math Teacher',88,'Fit (Cleared)','PASSED','10 Dec 2026','TEACHER'),
  ('pt-06','Ms. Leena Sinha','TEACHER','Primary English',74,'Needs Follow-up','REVIEW','11 Dec 2026','TEACHER'),
  ('pt-07','Mr. Rahul Bose','TEACHER','PE Teacher',70,'Fit (Cleared)','PASSED','12 Dec 2026','TEACHER')
on conflict (id) do nothing;

-- ── STUDENT FEES SUMMARY ─────────────────────────────────────
create table if not exists student_fees (
  id              text primary key,
  student_name    text,
  class_name      text,
  total_fees      int,
  pending_amount  int,
  status          text check (status in ('PAID','PENDING'))
);

insert into student_fees values
  ('sf-01','Aarav Sharma','Class 1-A',15000,0,'PAID'),
  ('sf-02','Kabir Verma','Class 1-A',15000,5000,'PENDING'),
  ('sf-03','Diya Nair','KG-1',12000,0,'PAID'),
  ('sf-04','Rohan Kapoor','Nursery',10000,4000,'PENDING'),
  ('sf-05','Ishaan Gupta','Class 2',16000,0,'PAID'),
  ('sf-06','Riya Patel','Class 1-A',15000,7500,'PENDING')
on conflict (id) do nothing;

-- ── STAFF SALARIES ───────────────────────────────────────────
create table if not exists staff_salaries (
  id              text primary key,
  staff_name      text,
  role            text,
  monthly_salary  int,
  payment_date    text,
  status          text check (status in ('PAID','PENDING'))
);

insert into staff_salaries values
  ('sal-01','Miss Priya Nair','Class Teacher - Class 1-A',35000,'1 Dec 2026','PAID'),
  ('sal-02','Mr. Aryan Kapoor','Primary Math Teacher',32000,'1 Dec 2026','PAID'),
  ('sal-03','Ms. Leena Sinha','Primary English Teacher',32000,'Pending','PENDING'),
  ('sal-04','Mr. Rahul Bose','PE Teacher',28000,'1 Dec 2026','PAID'),
  ('sal-05','Mrs. Kamla Devi','Office Administrator',22000,'Pending','PENDING')
on conflict (id) do nothing;

-- ── SCHOOLS ──────────────────────────────────────────────────
create table if not exists schools (
  id                text primary key,
  name              text not null,
  short_name        text not null,
  short_subtitle    text not null,
  tagline           text not null,
  est_year          int  not null,
  logo_base64       text,
  phone             text not null,
  email             text not null,
  address           text not null,
  maps_query        text,
  primary_color     text not null default '#1e3a5f',
  accent_color      text not null default '#f59e0b',
  students_enrolled text not null default '500+',
  teaching_staff    text not null default '30+',
  classes_offered   text not null default 'Nursery–5',
  house_teams       text not null default '4',
  exam_hall_label   text not null,
  created_at        timestamptz default now()
);

alter table schools disable row level security;

-- ── USERS TABLE MIGRATION ─────────────────────────────────────
-- Run after the schools table exists
alter table users add column if not exists school_id text references schools(id);
alter table users add column if not exists password  text;
alter table users disable row level security;
