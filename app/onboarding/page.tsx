'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { School, ArrowLeft, Upload, Eye, Palette } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { toSlug, type SchoolConfig } from '../lib/schoolConfig';

interface OnboardForm {
  name: string;
  shortName: string;
  shortSubtitle: string;
  tagline: string;
  estYear: string;
  phone: string;
  email: string;
  address: string;
  mapsQuery: string;
  primaryColor: string;
  accentColor: string;
  logoBase64: string;
  studentsEnrolled: string;
  teachingStaff: string;
  classesOffered: string;
  houseTeams: string;
  examHallLabel: string;
}

const EMPTY: OnboardForm = {
  name: '',
  shortName: '',
  shortSubtitle: '',
  tagline: '',
  estYear: '2000',
  phone: '',
  email: '',
  address: '',
  mapsQuery: '',
  primaryColor: '#1e3a5f',
  accentColor: '#f59e0b',
  logoBase64: '',
  studentsEnrolled: '500+',
  teachingStaff: '30+',
  classesOffered: 'Nursery–5',
  houseTeams: '4',
  examHallLabel: '',
};

export default function OnboardingPage() {
  const { addSchool, setActiveSchool } = useSchool();
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<OnboardForm>(EMPTY);
  const [logoError, setLogoError] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof OnboardForm, string>>>({});

  function set(field: keyof OnboardForm, value: string) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  }

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoError('');
    if (file.size > 200 * 1024) {
      setLogoError('Image must be under 200 KB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => set('logoBase64', ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  function validate(): boolean {
    const e: Partial<Record<keyof OnboardForm, string>> = {};
    if (!form.name.trim())         e.name         = 'School name is required.';
    if (!form.shortName.trim())    e.shortName    = 'Short name is required.';
    if (!form.shortSubtitle.trim())e.shortSubtitle= 'Short subtitle is required.';
    if (!form.tagline.trim())      e.tagline      = 'Tagline is required.';
    if (!form.phone.trim())        e.phone        = 'Phone is required.';
    if (!form.email.trim())        e.email        = 'Email is required.';
    if (!form.address.trim())      e.address      = 'Address is required.';
    if (!form.examHallLabel.trim())e.examHallLabel= 'Exam hall label is required.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const config: SchoolConfig = {
      id: toSlug(form.name) || `school-${Date.now()}`,
      name: form.name.trim(),
      shortName: form.shortName.trim(),
      shortSubtitle: form.shortSubtitle.trim(),
      tagline: form.tagline.trim(),
      estYear: parseInt(form.estYear, 10) || 2000,
      logoBase64: form.logoBase64 || undefined,
      contact: {
        phone: form.phone.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        mapsQuery: form.mapsQuery.trim() || form.address.trim().replace(/\s+/g, '+'),
      },
      branding: {
        primaryColor: form.primaryColor,
        accentColor: form.accentColor,
      },
      stats: {
        studentsEnrolled: form.studentsEnrolled.trim() || '500+',
        teachingStaff: form.teachingStaff.trim() || '30+',
        classesOffered: form.classesOffered.trim() || 'Nursery–5',
        houseTeams: form.houseTeams.trim() || '4',
      },
      examHallLabel: form.examHallLabel.trim(),
    };

    addSchool(config);
    setActiveSchool(config.id);
    router.push(`/?schoolCreated=1&phone=${encodeURIComponent(config.contact.phone)}`);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <div className="bg-white border-b border-slate-200 px-5 py-3 flex items-center gap-3 sticky top-0 z-10">
        <Link href="/" className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <span className="text-slate-300">|</span>
        <span className="text-sm font-bold text-slate-800">Add New School</span>
      </div>

      <div className="max-w-6xl mx-auto px-5 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

        {/* ── LEFT: Form ── */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <FormSection title="School Identity">
            <FormField label="School Full Name" error={errors.name} required>
              <input value={form.name} onChange={e => set('name', e.target.value)}
                placeholder="e.g. Holy Cross High School"
                className="input" />
            </FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Short Name (Sidebar Line 1)" error={errors.shortName} required>
                <input value={form.shortName} onChange={e => set('shortName', e.target.value)}
                  placeholder="e.g. Holy Cross"
                  className="input" />
              </FormField>
              <FormField label="Short Subtitle (Sidebar Line 2)" error={errors.shortSubtitle} required>
                <input value={form.shortSubtitle} onChange={e => set('shortSubtitle', e.target.value)}
                  placeholder="e.g. High School"
                  className="input" />
              </FormField>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Tagline / Motto" error={errors.tagline} required>
                <input value={form.tagline} onChange={e => set('tagline', e.target.value)}
                  placeholder="e.g. Faith, Knowledge, Service"
                  className="input" />
              </FormField>
              <FormField label="Established Year">
                <input type="number" min={1900} max={2026}
                  value={form.estYear} onChange={e => set('estYear', e.target.value)}
                  className="input" />
              </FormField>
            </div>
          </FormSection>

          <FormSection title="Contact Information">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Phone" error={errors.phone} required>
                <input value={form.phone} onChange={e => set('phone', e.target.value)}
                  placeholder="+91 98400 22222"
                  className="input" />
              </FormField>
              <FormField label="Email" error={errors.email} required>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)}
                  placeholder="admin@school.edu.in"
                  className="input" />
              </FormField>
            </div>
            <FormField label="Display Address" error={errors.address} required>
              <input value={form.address} onChange={e => set('address', e.target.value)}
                placeholder="e.g. Anna Nagar West, Chennai — 600040"
                className="input" />
            </FormField>
            <FormField label="Google Maps Query" hint="Used in the embedded map — e.g. Anna+Nagar+West,+Chennai">
              <input value={form.mapsQuery} onChange={e => set('mapsQuery', e.target.value)}
                placeholder="Anna+Nagar+West,+Chennai,+Tamil+Nadu"
                className="input" />
            </FormField>
          </FormSection>

          <FormSection title="Branding">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Primary Color">
                <div className="flex items-center gap-2">
                  <input type="color" value={form.primaryColor}
                    onChange={e => set('primaryColor', e.target.value)}
                    className="w-10 h-10 rounded-lg border border-slate-300 cursor-pointer p-0.5" />
                  <input value={form.primaryColor} onChange={e => set('primaryColor', e.target.value)}
                    className="input flex-1" placeholder="#1e3a5f" />
                </div>
              </FormField>
              <FormField label="Accent Color">
                <div className="flex items-center gap-2">
                  <input type="color" value={form.accentColor}
                    onChange={e => set('accentColor', e.target.value)}
                    className="w-10 h-10 rounded-lg border border-slate-300 cursor-pointer p-0.5" />
                  <input value={form.accentColor} onChange={e => set('accentColor', e.target.value)}
                    className="input flex-1" placeholder="#f59e0b" />
                </div>
              </FormField>
            </div>

            <FormField label="School Logo" hint="PNG/JPG under 200 KB. Leave blank to use the default icon.">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition">
                  <Upload className="w-4 h-4" /> Upload Logo
                </button>
                {form.logoBase64 && (
                  <img src={form.logoBase64} alt="logo preview"
                    className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                )}
                <input ref={fileRef} type="file" accept="image/*"
                  onChange={handleLogoUpload} className="hidden" />
              </div>
              {logoError && <p className="text-xs text-red-600 mt-1">{logoError}</p>}
            </FormField>
          </FormSection>

          <FormSection title="Stats & Details">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Students Enrolled">
                <input value={form.studentsEnrolled} onChange={e => set('studentsEnrolled', e.target.value)}
                  placeholder="500+" className="input" />
              </FormField>
              <FormField label="Teaching Staff">
                <input value={form.teachingStaff} onChange={e => set('teachingStaff', e.target.value)}
                  placeholder="30+" className="input" />
              </FormField>
              <FormField label="Classes Offered">
                <input value={form.classesOffered} onChange={e => set('classesOffered', e.target.value)}
                  placeholder="Nursery–5" className="input" />
              </FormField>
              <FormField label="House Teams">
                <input value={form.houseTeams} onChange={e => set('houseTeams', e.target.value)}
                  placeholder="4" className="input" />
              </FormField>
            </div>
            <FormField label="Exam Hall Label" error={errors.examHallLabel} required>
              <input value={form.examHallLabel} onChange={e => set('examHallLabel', e.target.value)}
                placeholder="e.g. Holy Cross Main Auditorium"
                className="input" />
            </FormField>
          </FormSection>

          <button type="submit"
            className="w-full text-white font-bold py-3 rounded-xl transition text-sm shadow-md"
            style={{ background: form.primaryColor }}>
            Add School & Set as Active
          </button>
        </form>

        {/* ── RIGHT: Live Preview ── */}
        <div className="hidden lg:block sticky top-20">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-4 h-4 text-slate-400" />
            <p className="text-sm font-bold text-slate-600">Live Preview</p>
          </div>

          {/* Mini sidebar */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
            <div className="flex" style={{ height: '300px' }}>
              {/* Sidebar strip */}
              <div className="w-40 flex flex-col text-white flex-shrink-0"
                style={{ background: form.primaryColor }}>
                <div className="p-3 border-b border-white/10 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: form.accentColor, color: form.primaryColor }}>
                    {form.logoBase64
                      ? <img src={form.logoBase64} alt="logo" className="w-7 h-7 rounded-full object-cover" />
                      : <School className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold leading-tight truncate">
                      {form.shortName || 'School Name'}
                    </p>
                    <p className="text-[9px] opacity-60 truncate">
                      {form.shortSubtitle || 'Subtitle'}
                    </p>
                  </div>
                </div>
                <div className="px-2 py-1.5 border-b border-white/10">
                  <p className="text-[9px] opacity-40 mb-1">Switch School</p>
                  <div className="w-full h-5 rounded bg-white/10" />
                </div>
                <div className="p-2 space-y-1 flex-1">
                  {['Dashboard', 'Admissions', 'Fees'].map(item => (
                    <div key={item} className="px-2 py-1.5 rounded-lg bg-white/10">
                      <p className="text-[9px] opacity-70">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Page preview */}
              <div className="flex-1 bg-white p-4 overflow-hidden">
                {/* Nav bar */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-full flex-shrink-0"
                    style={{ background: form.primaryColor }} />
                  <div>
                    <p className="text-[9px] font-bold text-slate-800 leading-tight">
                      {form.shortName || 'School Name'}
                    </p>
                    <p className="text-[8px] text-slate-400">{form.shortSubtitle || 'Subtitle'}</p>
                  </div>
                </div>

                {/* Hero strip */}
                <div className="rounded-lg p-3 mb-3" style={{ background: form.primaryColor }}>
                  <p className="text-[9px] font-bold mb-0.5"
                    style={{ color: form.accentColor }}>
                    Est. {form.estYear} · &ldquo;{form.tagline || 'Your Tagline'}&rdquo;
                  </p>
                  <p className="text-[10px] font-extrabold text-white leading-tight">
                    {form.name || 'Full School Name'}
                  </p>
                </div>

                {/* Contact card */}
                <div className="space-y-1">
                  <p className="text-[8px] text-slate-500">{form.phone || '+91 00000 00000'}</p>
                  <p className="text-[8px] text-slate-500">{form.email || 'admin@school.edu.in'}</p>
                  <p className="text-[8px] text-slate-500">{form.address || 'City, State — Pincode'}</p>
                </div>
              </div>
            </div>

            {/* Color swatches */}
            <div className="bg-slate-50 border-t border-slate-200 px-4 py-3 flex items-center gap-3">
              <Palette className="w-3.5 h-3.5 text-slate-400" />
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full border border-white shadow-sm"
                  style={{ background: form.primaryColor }} />
                <span className="text-[10px] text-slate-500">{form.primaryColor}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full border border-white shadow-sm"
                  style={{ background: form.accentColor }} />
                <span className="text-[10px] text-slate-500">{form.accentColor}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .input {
          width: 100%;
          padding: 0.5rem 0.75rem;
          border: 1px solid #cbd5e1;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          outline: none;
          background: white;
        }
        .input:focus {
          ring: 2px solid #1e3a5f;
          border-color: #93c5fd;
        }
      `}</style>
    </div>
  );
}

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      <div className="bg-slate-50 border-b border-slate-200 px-5 py-3">
        <span className="text-sm font-bold text-slate-700">{title}</span>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );
}

function FormField({
  label, children, error, required, hint,
}: {
  label: string; children: React.ReactNode;
  error?: string; required?: boolean; hint?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {hint && <p className="text-xs text-slate-400 mb-1">{hint}</p>}
      {children}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
