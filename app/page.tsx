'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import CampusBuddy from './components/CampusBuddy';
import { useSchool } from './context/SchoolContext';
import { useAuth } from './lib/AuthContext';
import {
  School, Shield, ClipboardCheck, QrCode, IndianRupee,
  BookOpen, Trophy, Users, Star, ArrowRight, Phone, Mail, MapPin,
  CheckCircle, Lock, Receipt, Banknote, CreditCard, FileText,
  BadgeIndianRupee, Tag, Bus, Calculator,
} from 'lucide-react';

const FEATURES = [
  { icon: Users,         title: 'Admission CRM',       desc: 'Track every inquiry from walk-in to enrolled student across a live Kanban pipeline.',      color: 'bg-blue-100 text-blue-700'   },
  { icon: ClipboardCheck,title: 'Smart Attendance',    desc: 'One-tap daily attendance with instant SMS alerts to parents when a child is marked absent.', color: 'bg-green-100 text-green-700' },
  { icon: QrCode,        title: 'Digital Gate Pass',   desc: 'Parents generate a time-bound OTP/QR code for authorized guardian pickups — zero paperwork.', color: 'bg-purple-100 text-purple-700'},
  { icon: IndianRupee,   title: 'Fee Management',      desc: 'Term-wise fee tracking, concession tags, and downloadable ₹ receipts in seconds.',           color: 'bg-amber-100 text-amber-700' },
  { icon: BookOpen,      title: 'Little Steps Diary',  desc: 'Teachers log daily activity tags — lunch, homework, notes — visible to parents in real time.', color: 'bg-pink-100 text-pink-700'   },
  { icon: Trophy,        title: 'House Points Board',  desc: 'Red, Blue, Green & Yellow house leaderboard keeps convent spirit alive every single day.',    color: 'bg-red-100 text-red-700'     },
];

const ROLES = [
  {
    role: 'Parents',
    icon: '👨‍👩‍👧',
    color: 'border-blue-200 hover:border-blue-400',
    badge: 'bg-blue-50 text-blue-700',
    points: [
      'View attendance & absence alerts',
      'Generate guardian pickup Gate Pass',
      'Download fee receipts instantly',
      'Read daily Little Steps diary',
    ],
  },
  {
    role: 'Teachers',
    icon: '👩‍🏫',
    color: 'border-green-200 hover:border-green-400',
    badge: 'bg-green-50 text-green-700',
    points: [
      'Mark class attendance in one tap',
      'Tag daily student activities',
      'Award house points on the spot',
      'Parent notification in one click',
    ],
  },
  {
    role: 'Principal / Admin',
    icon: '🏫',
    color: 'border-amber-200 hover:border-amber-400',
    badge: 'bg-amber-50 text-amber-700',
    points: [
      'Full admission inquiry pipeline',
      'Convert verified inquiry to student',
      'School-wide analytics dashboard',
      'Manage all roles & permissions',
    ],
  },
];

function SchoolCreatedBanner() {
  const params = useSearchParams();
  const [visible, setVisible] = useState(false);
  const phone = params.get('phone') ?? '';

  useEffect(() => {
    if (params.get('schoolCreated') === '1' && phone) setVisible(true);
  }, [params, phone]);

  if (!visible) return null;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4">
      <div className="bg-green-50 border border-green-300 rounded-2xl shadow-lg px-5 py-4 flex items-start gap-3">
        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-green-700 font-bold text-sm">✓</div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-green-900">School added! Admin account created.</p>
          <p className="text-xs text-green-700 mt-0.5">
            Login at <span className="font-semibold">/login → Admin</span> using:
          </p>
          <p className="text-xs text-green-800 mt-1">
            Phone: <span className="font-mono font-semibold">{phone}</span> &nbsp;·&nbsp;
            Password: <span className="font-mono font-semibold">{phone}</span>
          </p>
        </div>
        <button onClick={() => setVisible(false)}
          className="text-green-500 hover:text-green-800 text-lg leading-none flex-shrink-0">×</button>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const { school, schools, setActiveSchool } = useSchool();
  const { currentUser } = useAuth();

  const STATS = [
    { value: school.stats.studentsEnrolled, label: 'Students Enrolled' },
    { value: school.stats.teachingStaff,    label: 'Teaching Staff'    },
    { value: school.stats.classesOffered,   label: 'Classes Offered'   },
    { value: school.stats.houseTeams,       label: 'House Teams'       },
  ];

  return (
    <div className="min-h-screen bg-white font-sans">

      <Suspense fallback={null}>
        <SchoolCreatedBanner />
      </Suspense>

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-950 text-amber-400 rounded-full flex items-center justify-center">
              <School className="w-4 h-4" />
            </div>
            <span className="font-bold text-blue-950 text-sm leading-tight">
              {school.shortName}<br />
              <span className="font-normal text-xs text-slate-500">{school.shortSubtitle}</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#features" className="hidden sm:block text-sm text-slate-600 hover:text-blue-950 transition">Features</a>
            <a href="#roles"    className="hidden sm:block text-sm text-slate-600 hover:text-blue-950 transition">Who it&apos;s for</a>
            {/* School picker — hidden for logged-in school admins */}
            {!currentUser?.schoolId && (
              <div className="hidden sm:flex items-center gap-1.5 border border-slate-200 rounded-xl px-3 py-1.5 bg-white hover:border-slate-300 transition">
                <School className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <select
                  value={school.id}
                  onChange={e => setActiveSchool(e.target.value)}
                  className="text-xs font-medium text-slate-700 bg-transparent outline-none cursor-pointer max-w-[120px]">
                  {schools.map(s => (
                    <option key={s.id} value={s.id}>{s.shortName}</option>
                  ))}
                </select>
              </div>
            )}

            <Link href="/register"
              className="hidden sm:flex border border-blue-950 text-blue-950 hover:bg-blue-50 text-sm font-medium px-4 py-2 rounded-xl transition items-center gap-1.5">
              Register / Entrance Exam
            </Link>
            <Link href="/onboarding"
              className="hidden sm:flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-blue-950 text-sm font-semibold px-4 py-2 rounded-xl transition">
              + Add Your School
            </Link>
            <Link href="/login"
              className="bg-blue-950 hover:bg-blue-900 text-white text-sm font-semibold px-4 py-2 rounded-xl transition flex items-center gap-1.5">
              Enter Portal <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="bg-blue-950 text-white overflow-hidden relative">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-400/10 rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-5 py-16 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* ── Left column — text ── */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full mb-6">
                <Star className="w-3 h-3" /> Est. {school.estYear} · &quot;{school.tagline}&quot;
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">
                The Smarter Way to<br />
                <span className="text-amber-400">Run Your School.</span>
              </h1>

              <p className="text-blue-200 text-lg leading-relaxed mb-8 max-w-xl">
                {school.shortName} CRM brings admissions, attendance, fees, and parent communication
                into one clean portal — built for Nursery to Class&nbsp;5.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href="/login"
                  className="bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition text-sm shadow-lg shadow-amber-400/20">
                  Enter School Portal <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#features"
                  className="border border-white/20 hover:bg-white/10 text-white font-medium px-6 py-3 rounded-xl transition text-sm">
                  See Features
                </a>
              </div>
              <p className="text-sm text-blue-300 mt-4">
                New admission?{' '}
                <Link href="/register" className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-2">
                  Register here →
                </Link>
              </p>
            </div>

            {/* ── Right column — school life visual collage ── */}
            <div className="lg:col-span-6 hidden lg:block">
              <div className="relative">

                {/* Decorative amber rings */}
                <div className="absolute -top-8 -right-8 w-[380px] h-[380px] border border-amber-400/20 rounded-full pointer-events-none" />
                <div className="absolute -top-3 -right-3 w-[320px] h-[320px] border border-dashed border-amber-400/15 rounded-full pointer-events-none" />

                {/* Floating school icons */}
                <BookOpen className="absolute top-3 left-0 w-5 h-5 text-amber-400/25 pointer-events-none" />
                <Star    className="absolute bottom-20 right-1 w-4 h-4 text-amber-400/30 pointer-events-none" />
                <Star    className="absolute top-20 right-6 w-3 h-3 text-white/15 pointer-events-none" />
                <Trophy  className="absolute bottom-6 left-2 w-4 h-4 text-amber-400/20 pointer-events-none" />

                {/* Main school image — dark bg blends into navy hero */}
                <div className="relative">
                  <Image
                    src="/hero-school.png"
                    alt={`${school.name} — classroom scene with teacher and students`}
                    width={560}
                    height={460}
                    className="w-full h-auto"
                    priority
                  />

                  {/* Floating card — Attendance (top-left of image) */}
                  <div className="absolute top-[8%] left-[3%] bg-white rounded-2xl shadow-xl px-3 py-2 flex items-center gap-2 z-10">
                    <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-800">Class 1-A Attendance</p>
                      <p className="text-[10px] font-semibold text-green-600">28/30 Present</p>
                    </div>
                  </div>

                  {/* Floating card — House Points (bottom-right of image) */}
                  <div className="absolute bottom-[26%] right-[2%] bg-white rounded-2xl shadow-xl px-3 py-2 flex items-center gap-2 z-10">
                    <div className="w-7 h-7 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Trophy className="w-4 h-4 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-800">+5 House Points</p>
                      <p className="text-[10px] text-slate-500">awarded to Aarav Sharma</p>
                    </div>
                  </div>

                  {/* Floating card — Student badge (bottom-left of image) */}
                  <div className="absolute bottom-[8%] left-[6%] bg-white rounded-2xl shadow-xl px-3 py-2 flex items-center gap-2 z-10">
                    <div className="w-7 h-7 bg-blue-600 rounded-full text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                      A
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-800">Aarav Sharma</p>
                      <p className="text-[10px] text-slate-500">Class 1-A • Blue House</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Stats ribbon */}
        <div className="border-t border-white/10 bg-white/5">
          <div className="max-w-6xl mx-auto px-5 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-extrabold text-amber-400">{s.value}</p>
                <p className="text-xs text-blue-300 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-3 py-1 rounded-full">Everything in one place</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-4">Built for Convent &amp; Primary Schools</h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto text-sm leading-relaxed">
              Every module is designed around the real daily needs of a primary school — from guardian pickups to house point boards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition">
                <div className={`${f.color} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINANCE & FEE MANAGEMENT ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header row */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-12 gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-500 text-xs font-semibold tracking-wide mb-4">
                <Lock className="w-3 h-3" /> SECURE FINANCIAL ECOSYSTEM
              </span>
              <h2 className="text-3xl font-bold text-blue-950 mb-3">Finance &amp; Fee Management</h2>
              <p className="text-slate-600 max-w-2xl text-sm leading-relaxed">
                Complete digital fee collection, automated billing, and transparent staff payroll
                tailored for {school.name}.
              </p>
            </div>
            <Link href="/admin/fees-payroll">
              <button className="shrink-0 rounded-full border-2 border-blue-950 text-blue-950 px-5 py-2 text-sm font-semibold hover:bg-blue-950 hover:text-white transition-colors">
                View All Modules →
              </button>
            </Link>
          </div>

          {/* 3×3 tile grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* 1. Fee & Billing */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                  <Receipt className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Fee &amp; Billing</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Class-wise fee structures (Nursery to Class 5) and digital billing.</p>
              </div>
            </div>

            {/* 2. Staff Payroll */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                  <Banknote className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Staff Payroll</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Teacher salaries, provident fund logs, and payroll deposits.</p>
              </div>
            </div>

            {/* 3. Online Fee Collection */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                  <CreditCard className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Online Fee Collection</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Parent payment gateway supporting UPI, Net Banking, and cards.</p>
              </div>
            </div>

            {/* 4. Demand Bills */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                  <FileText className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Demand Bills</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Generate and track demand bills for term dues and outstanding balances.</p>
              </div>
            </div>

            {/* 5. Student Fee Card — amber/gold highlight */}
            <div className="rounded-xl border border-amber-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-amber-50">
                  <BadgeIndianRupee className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Student Fee Card</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Annual tracking of term dues, pending amounts, and student ledger cards.</p>
              </div>
            </div>

            {/* 6. Concessions & Scholarships */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                  <Tag className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Concessions &amp; Scholarships</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Convent waivers, sibling discounts, and financial aid tracking.</p>
              </div>
            </div>

            {/* 7. Transport Fee Management */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                  <Bus className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Transport Fee Management</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Route-wise transport fee tracking, monthly ledgers, and bus billings.</p>
              </div>
            </div>

            {/* 8. Tally App Integration */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                  <Calculator className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Tally App Integration</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Seamless sync of school accounts, receipts, and invoices with Tally.</p>
              </div>
            </div>

            {/* 9. Accounts & Bill Entry */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50">
                  <BookOpen className="w-5 h-5 text-blue-700" />
                </div>
                <h3 className="text-base font-bold text-blue-950 mb-1">Accounts &amp; Bill Entry</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Record day-book ledgers, vendor invoices, expenses, and reports.</p>
              </div>
            </div>

          </div>

          {/* Trust strip */}
          <div className="mt-10 text-center">
            <span className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-500 text-xs font-medium">
              🔒 Secure Financial Ecosystem &nbsp;•&nbsp; UPI &amp; Bank Integration &nbsp;•&nbsp; Audit-Ready Records
            </span>
          </div>

        </div>
      </section>

      {/* ── WHO IT'S FOR ── */}
      <section id="roles" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-50 px-3 py-1 rounded-full">Role-based access</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-4">Designed for Every Role</h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto text-sm">
              Each user sees only what they need — no clutter, no confusion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROLES.map(r => (
              <div key={r.role} className={`border-2 ${r.color} rounded-2xl p-6 transition`}>
                <div className="text-4xl mb-4">{r.icon}</div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${r.badge}`}>{r.role}</span>
                <ul className="mt-4 space-y-2.5">
                  {r.points.map(pt => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/login"
              className="inline-flex items-center gap-2 bg-blue-950 hover:bg-blue-900 text-white font-bold px-8 py-3.5 rounded-xl transition text-sm shadow-lg shadow-blue-950/20">
              <Shield className="w-4 h-4" /> Login to Your Portal
            </Link>
          </div>
        </div>
      </section>

      {/* ── FIND US ── */}
      <section className="bg-blue-950 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2">

          {/* Left — contact info panel */}
          <div className="px-10 py-16 flex flex-col justify-center gap-8">
            <div>
              <div className="w-10 h-1 bg-amber-400 mb-5 rounded-full" />
              <h2 className="text-3xl font-extrabold mb-2">In Touch With Us</h2>
              <p className="text-blue-300 text-sm">We&apos;d love to hear from you.</p>
            </div>

            <div className="border-b border-white/10 pb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Phone Number</p>
              <span className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-amber-400" /> {school.contact.phone}
              </span>
            </div>

            <div className="border-b border-white/10 pb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Email</p>
              <span className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-amber-400" /> {school.contact.email}
              </span>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Address</p>
              <span className="flex items-start gap-2 text-sm leading-relaxed">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                {school.contact.address}
              </span>
            </div>
          </div>

          {/* Right — Google Maps embed */}
          <div className="h-96 lg:h-auto" style={{ minHeight: '380px' }}>
            <iframe
              src={`https://maps.google.com/maps?q=${school.contact.mapsQuery}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block', minHeight: '380px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${school.name} Location`}
            />
          </div>

        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-blue-950 text-white py-10">
        <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-400 text-blue-950 rounded-full flex items-center justify-center flex-shrink-0">
              <School className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm">{school.name}</p>
              <p className="text-xs text-blue-300">&quot;{school.tagline}&quot; · Est. {school.estYear}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs text-blue-300">
            <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {school.contact.phone}</span>
            <span className="flex items-center gap-2"><Mail  className="w-3.5 h-3.5" /> {school.contact.email}</span>
            <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> {school.contact.address}</span>
          </div>

          <p className="text-xs text-blue-400">© 2026 {school.name}. All rights reserved.</p>
        </div>
      </footer>

      <CampusBuddy />
    </div>
  );
}
