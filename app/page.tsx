'use client';

import Link from 'next/link';
import Image from 'next/image';
import CampusBuddy from './components/CampusBuddy';
import {
  School, Shield, ClipboardCheck, QrCode, IndianRupee,
  BookOpen, Trophy, Users, Star, ArrowRight, Phone, Mail, MapPin,
  CheckCircle,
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

const STATS = [
  { value: '500+', label: 'Students Enrolled' },
  { value: '30+',  label: 'Teaching Staff'    },
  { value: 'Nursery–5', label: 'Classes Offered' },
  { value: '4',    label: 'House Teams'       },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-950 text-amber-400 rounded-full flex items-center justify-center">
              <School className="w-4 h-4" />
            </div>
            <span className="font-bold text-blue-950 text-sm leading-tight">
              St. Mary&apos;s Convent<br />
              <span className="font-normal text-xs text-slate-500">& Primary School</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#features" className="hidden sm:block text-sm text-slate-600 hover:text-blue-950 transition">Features</a>
            <a href="#roles"    className="hidden sm:block text-sm text-slate-600 hover:text-blue-950 transition">Who it&apos;s for</a>
            <Link href="/register"
              className="hidden sm:flex border border-blue-950 text-blue-950 hover:bg-blue-50 text-sm font-medium px-4 py-2 rounded-xl transition items-center gap-1.5">
              Register / Entrance Exam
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
                <Star className="w-3 h-3" /> Est. 1998 · &quot;Light to Enlighten&quot;
              </span>

              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">
                The Smarter Way to<br />
                <span className="text-amber-400">Run Your School.</span>
              </h1>

              <p className="text-blue-200 text-lg leading-relaxed mb-8 max-w-xl">
                St. Mary&apos;s Convent CRM brings admissions, attendance, fees, and parent communication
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
                    alt="St. Mary's Convent — classroom scene with teacher and students"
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

      {/* ── FOOTER ── */}
      <footer className="bg-blue-950 text-white py-10">
        <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-400 text-blue-950 rounded-full flex items-center justify-center flex-shrink-0">
              <School className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm">St. Mary&apos;s Convent &amp; Primary School</p>
              <p className="text-xs text-blue-300">&quot;Light to Enlighten&quot; · Est. 1998</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs text-blue-300">
            <span className="flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> +91 90000 11111</span>
            <span className="flex items-center gap-2"><Mail  className="w-3.5 h-3.5" /> admin@stmarys.edu.in</span>
            <span className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Sector 12, New Delhi — 110001</span>
          </div>

          <p className="text-xs text-blue-400">© 2026 St. Mary&apos;s Convent School. All rights reserved.</p>
        </div>
      </footer>

      <CampusBuddy />
    </div>
  );
}
