'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  School, ArrowLeft, User, Phone, Mail, MapPin, GraduationCap,
  BookOpen, CheckCircle, CalendarDays, ClipboardList,
} from 'lucide-react';
import { getInquiries, saveInquiry } from '../lib/inquiryStore';
import { useSchool } from '../context/SchoolContext';
import type { AdmissionInquiry } from '../lib/types';
import type { SchoolConfig } from '../lib/schoolConfig';

type InquiryType = 'ADMISSION_INQUIRY' | 'EXAM_REGISTRATION';
type InterestLevel = 'HIGH' | 'MEDIUM' | 'EXPLORING';

const CLASSES = ['Nursery', 'KG-1', 'KG-2', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5'];
const SOURCES = ['Walk-in', 'Website', 'Referral', 'Social Media', 'Exam Poster'] as const;
const EXAM_DATES = ['Saturday, 3 Jan 2027', 'Saturday, 10 Jan 2027', 'Saturday, 17 Jan 2027'];

const INTEREST_LABELS: Record<InterestLevel, string> = {
  HIGH: 'High — Ready to enroll',
  MEDIUM: 'Medium — Comparing options',
  EXPLORING: 'Exploring — Just looking',
};

interface FormState {
  childName: string;
  dob: string;
  applyingClass: string;
  currentSchool: string;
  parentName: string;
  mobile: string;
  email: string;
  locality: string;
  source: string;
  interestLevel: InterestLevel;
  examDate: string;
}

const EMPTY_FORM: FormState = {
  childName: '',
  dob: '',
  applyingClass: 'Nursery',
  currentSchool: '',
  parentName: '',
  mobile: '',
  email: '',
  locality: '',
  source: 'Website',
  interestLevel: 'MEDIUM',
  examDate: EXAM_DATES[0],
};

export default function RegisterPage() {
  const { school } = useSchool();
  const [inquiryType, setInquiryType] = useState<InquiryType>('ADMISSION_INQUIRY');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<AdmissionInquiry | null>(null);

  function set(field: keyof FormState, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  }

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.childName.trim())  e.childName  = 'Child name is required.';
    if (!form.dob.trim())        e.dob        = 'Date of birth is required.';
    if (!form.parentName.trim()) e.parentName = 'Parent name is required.';
    if (!form.mobile.trim() || !/^\d{10}$/.test(form.mobile.replace(/\s/g, '')))
                                 e.mobile     = 'Enter a valid 10-digit mobile number.';
    if (!form.locality.trim())   e.locality   = 'Locality is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    const existing = await getInquiries(school.id);
    const registrationId = `REG-2026-${String(100 + existing.length + 1).padStart(3, '0')}`;

    const today = new Date();
    const dateStr = today.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

    const inquiry: AdmissionInquiry = {
      id: `reg-${Date.now()}`,
      registrationId,
      childName: form.childName.trim(),
      applyingClass: form.applyingClass,
      parentName: form.parentName.trim(),
      parentPhone: form.mobile.trim(),
      email: form.email.trim() || undefined,
      locality: form.locality.trim(),
      source: form.source as AdmissionInquiry['source'],
      interestLevel: form.interestLevel,
      inquiryType,
      examDate: inquiryType === 'EXAM_REGISTRATION' ? form.examDate : undefined,
      stage: 'NEW_INQUIRY',
      date: dateStr,
      docsVerified: false,
    };

    await saveInquiry(inquiry, school.id);
    setSubmitting(false);
    setSubmitted(inquiry);
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitted(null);
    setInquiryType('ADMISSION_INQUIRY');
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Header school={school} />
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-lg p-8 max-w-md w-full text-center space-y-5">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-9 h-9 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">Registration Successful!</h2>
              <p className="text-sm text-slate-500 mt-1">
                {submitted.inquiryType === 'EXAM_REGISTRATION'
                  ? 'Your exam slot has been booked. We will confirm via SMS.'
                  : 'Our admissions team will contact you within 2 working days.'}
              </p>
            </div>

            <div className="bg-blue-950 text-white rounded-xl p-5 text-left space-y-2">
              <p className="text-xs text-blue-300 uppercase tracking-widest font-bold">Registration ID</p>
              <p className="text-2xl font-extrabold text-amber-400 tracking-wide">{submitted.registrationId}</p>
              <div className="border-t border-white/10 pt-3 space-y-1 text-sm">
                <p><span className="text-blue-300">Child:</span> {submitted.childName}</p>
                <p><span className="text-blue-300">Class:</span> {submitted.applyingClass}</p>
                <p><span className="text-blue-300">Parent:</span> {submitted.parentName}</p>
                <p><span className="text-blue-300">Mobile:</span> {submitted.parentPhone}</p>
                {submitted.inquiryType === 'EXAM_REGISTRATION' && (
                  <p><span className="text-blue-300">Exam Date:</span> {submitted.examDate}</p>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-400">
              Please save your Registration ID for future reference.
            </p>

            <div className="flex gap-3">
              <button onClick={resetForm}
                className="flex-1 border border-blue-200 text-blue-800 font-medium py-2.5 rounded-xl hover:bg-blue-50 transition text-sm">
                Register Another Child
              </button>
              <Link href="/"
                className="flex-1 bg-blue-950 hover:bg-blue-900 text-white font-semibold py-2.5 rounded-xl transition text-sm flex items-center justify-center gap-1.5">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header school={school} />

      <div className="flex-1 max-w-2xl mx-auto w-full px-5 py-8">

        {/* Page title */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">Student Registration</h2>
          <p className="text-sm text-slate-500 mt-0.5">Academic Year 2026 – 2027 · {school.name}</p>
        </div>

        {/* Type Toggle */}
        <div className="flex gap-2 mb-6 p-1 bg-white border border-slate-200 rounded-xl w-fit">
          {(['ADMISSION_INQUIRY', 'EXAM_REGISTRATION'] as InquiryType[]).map(t => (
            <button key={t} type="button" onClick={() => setInquiryType(t)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                inquiryType === t
                  ? 'bg-blue-950 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-800'
              }`}>
              {t === 'ADMISSION_INQUIRY' ? <ClipboardList className="w-4 h-4" /> : <CalendarDays className="w-4 h-4" />}
              {t === 'ADMISSION_INQUIRY' ? 'Admission Inquiry' : 'Entrance / Scholarship Exam'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* ── Student Details ── */}
          <Section title="Student Details" icon={<GraduationCap className="w-4 h-4" />}>
            <Field label="Child's Full Name" error={errors.childName} required>
              <Input icon={<User className="w-4 h-4 text-slate-400" />}
                value={form.childName} onChange={v => set('childName', v)}
                placeholder="e.g. Aarav Sharma" />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Date of Birth" error={errors.dob} required>
                <input type="date" value={form.dob} onChange={e => set('dob', e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-sm" />
              </Field>

              <Field label="Applying For">
                <select value={form.applyingClass} onChange={e => set('applyingClass', e.target.value)}
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-sm bg-white">
                  {CLASSES.map(c => <option key={c}>{c}</option>)}
                </select>
              </Field>
            </div>

            <Field label="Current School (optional)">
              <Input icon={<BookOpen className="w-4 h-4 text-slate-400" />}
                value={form.currentSchool} onChange={v => set('currentSchool', v)}
                placeholder="e.g. Springdale Public School" />
            </Field>
          </Section>

          {/* ── Parent Details ── */}
          <Section title="Parent / Guardian Details" icon={<User className="w-4 h-4" />}>
            <Field label="Parent / Guardian Name" error={errors.parentName} required>
              <Input icon={<User className="w-4 h-4 text-slate-400" />}
                value={form.parentName} onChange={v => set('parentName', v)}
                placeholder="e.g. Mrs. Anjali Sharma" />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field label="Mobile Number" error={errors.mobile} required>
                <Input icon={<Phone className="w-4 h-4 text-slate-400" />}
                  value={form.mobile} onChange={v => set('mobile', v.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit number" type="tel" />
              </Field>

              <Field label="Email (optional)">
                <Input icon={<Mail className="w-4 h-4 text-slate-400" />}
                  value={form.email} onChange={v => set('email', v)}
                  placeholder="email@example.com" type="email" />
              </Field>
            </div>

            <Field label="Locality / Area" error={errors.locality} required>
              <Input icon={<MapPin className="w-4 h-4 text-slate-400" />}
                value={form.locality} onChange={v => set('locality', v)}
                placeholder="e.g. Rohini, Sector 12" />
            </Field>
          </Section>

          {/* ── Interest & Source ── */}
          <Section title="Interest &amp; Source" icon={<ClipboardList className="w-4 h-4" />}>
            <Field label="How did you hear about us?">
              <select value={form.source} onChange={e => set('source', e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-sm bg-white">
                {SOURCES.map(s => <option key={s}>{s}</option>)}
              </select>
            </Field>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Interest Level</label>
              <div className="flex flex-wrap gap-2">
                {(['HIGH', 'MEDIUM', 'EXPLORING'] as InterestLevel[]).map(lvl => (
                  <button key={lvl} type="button" onClick={() => set('interestLevel', lvl)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                      form.interestLevel === lvl
                        ? lvl === 'HIGH'      ? 'bg-green-600 border-green-600 text-white'
                        : lvl === 'MEDIUM'    ? 'bg-blue-600 border-blue-600 text-white'
                                              : 'bg-slate-500 border-slate-500 text-white'
                        : 'border-slate-300 text-slate-600 hover:border-slate-400'
                    }`}>
                    {INTEREST_LABELS[lvl]}
                  </button>
                ))}
              </div>
            </div>
          </Section>

          {/* ── Exam Date (conditional) ── */}
          {inquiryType === 'EXAM_REGISTRATION' && (
            <Section title="Preferred Exam Date" icon={<CalendarDays className="w-4 h-4" />}>
              <div className="space-y-2">
                {EXAM_DATES.map(d => (
                  <label key={d}
                    className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition ${
                      form.examDate === d ? 'border-blue-950 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
                    }`}>
                    <input type="radio" name="examDate" value={d} checked={form.examDate === d}
                      onChange={() => set('examDate', d)} className="accent-blue-950" />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{d}</p>
                      <p className="text-xs text-slate-500">9:00 AM – 12:00 PM · {school.examHallLabel}</p>
                    </div>
                  </label>
                ))}
              </div>
            </Section>
          )}

          <button type="submit" disabled={submitting}
            className="w-full bg-blue-950 hover:bg-blue-900 disabled:opacity-60 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-md shadow-blue-950/20 text-sm">
            <CheckCircle className="w-4 h-4" />
            {submitting ? 'Saving…' : inquiryType === 'EXAM_REGISTRATION' ? 'Book Exam Slot' : 'Submit Registration'}
          </button>

          <p className="text-center text-xs text-slate-400">
            Already have a login?{' '}
            <Link href="/login" className="text-blue-700 hover:underline">Sign in here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

function Header({ school }: { school: SchoolConfig }) {
  return (
    <div className="text-white px-5 py-4 flex items-center gap-4 shadow-md"
      style={{ background: school.branding.primaryColor }}>
      <Link href="/" className="text-white/60 hover:text-white text-sm flex items-center gap-1.5 transition flex-shrink-0">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
      <div className="flex items-center gap-2.5 ml-auto mr-auto">
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden"
          style={{ background: school.branding.accentColor, color: school.branding.primaryColor }}>
          {school.logoBase64
            ? <img src={school.logoBase64} alt="logo" className="w-8 h-8 object-cover" />
            : <School className="w-4 h-4" />}
        </div>
        <div className="leading-tight">
          <p className="text-sm font-bold">{school.name}</p>
          <p className="text-xs text-white/50">&quot;{school.tagline}&quot; · Est. {school.estYear}</p>
        </div>
      </div>
      <div className="w-24 flex-shrink-0" />
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="bg-slate-50 border-b border-slate-200 px-5 py-3 flex items-center gap-2">
        <span className="text-slate-500">{icon}</span>
        <span className="text-sm font-bold text-slate-700" dangerouslySetInnerHTML={{ __html: title }} />
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, children, error, required }: {
  label: string; children: React.ReactNode; error?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}

function Input({ icon, value, onChange, placeholder, type = 'text' }: {
  icon?: React.ReactNode; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string;
}) {
  return (
    <div className="relative">
      {icon && <span className="absolute left-3 top-3">{icon}</span>}
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-sm ${icon ? 'pl-9 pr-3' : 'px-3'}`}
      />
    </div>
  );
}
