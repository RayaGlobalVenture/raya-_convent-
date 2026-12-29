'use client';

import { useState, useEffect, useMemo } from 'react';
import { Search, Phone, Globe, Users, CalendarDays, X } from 'lucide-react';
import { getInquiries } from '../../lib/inquiryStore';
import { useSchool } from '../../context/SchoolContext';
import type { AdmissionInquiry, InquiryStage } from '../../lib/types';

type FilterType = 'ALL' | 'EXAM' | 'INQUIRY' | 'HIGH_INTEREST';

const SOURCE_ICON: Record<string, React.ReactNode> = {
  'Walk-in':     <Users className="w-3 h-3" />,
  'Phone':       <Phone className="w-3 h-3" />,
  'Website':     <Globe className="w-3 h-3" />,
  'Referral':    <Users className="w-3 h-3" />,
  'Social Media':<Globe className="w-3 h-3" />,
  'Exam Poster': <Users className="w-3 h-3" />,
};

const STAGE_STYLE: Record<InquiryStage, string> = {
  NEW_INQUIRY:      'bg-slate-100 text-slate-700',
  CAMPUS_VISIT:     'bg-blue-100 text-blue-700',
  DOC_VERIFICATION: 'bg-amber-100 text-amber-700',
  ENROLLED:         'bg-green-100 text-green-700',
};

const STAGE_LABEL: Record<InquiryStage, string> = {
  NEW_INQUIRY:      'New Inquiry',
  CAMPUS_VISIT:     'Campus Visit',
  DOC_VERIFICATION: 'Doc Verification',
  ENROLLED:         'Enrolled',
};

const INTEREST_STYLE: Record<string, string> = {
  HIGH:      'bg-green-100 text-green-700',
  MEDIUM:    'bg-blue-100 text-blue-700',
  EXPLORING: 'bg-slate-100 text-slate-500',
};

export default function AllRegistrationsPage() {
  const { school } = useSchool();
  const [all, setAll] = useState<AdmissionInquiry[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [stageFilter, setStageFilter] = useState<InquiryStage | 'ALL'>('ALL');

  useEffect(() => {
    getInquiries(school.id).then(setAll);
  }, [school.id]);

  const filtered = useMemo(() => {
    let list = [...all];

    if (filter === 'EXAM')          list = list.filter(i => i.inquiryType === 'EXAM_REGISTRATION');
    if (filter === 'INQUIRY')       list = list.filter(i => !i.inquiryType || i.inquiryType === 'ADMISSION_INQUIRY');
    if (filter === 'HIGH_INTEREST') list = list.filter(i => i.interestLevel === 'HIGH');

    if (stageFilter !== 'ALL') list = list.filter(i => i.stage === stageFilter);

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(i =>
        i.childName.toLowerCase().includes(q) ||
        i.parentName.toLowerCase().includes(q) ||
        (i.registrationId ?? '').toLowerCase().includes(q) ||
        (i.locality ?? '').toLowerCase().includes(q)
      );
    }

    return list;
  }, [all, filter, stageFilter, search]);

  const stats = {
    total:    all.length,
    exam:     all.filter(i => i.inquiryType === 'EXAM_REGISTRATION').length,
    high:     all.filter(i => i.interestLevel === 'HIGH').length,
    enrolled: all.filter(i => i.stage === 'ENROLLED').length,
  };

  function clearFilters() {
    setSearch('');
    setFilter('ALL');
    setStageFilter('ALL');
  }

  const hasActiveFilters = search || filter !== 'ALL' || stageFilter !== 'ALL';

  return (
    <div className="p-5 md:p-8 space-y-6">

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl font-bold text-slate-800">All Registrations</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Academic Year 2026 – 2027 · Sister Mary ·{' '}
            <span className="font-semibold text-blue-700">{all.length} total</span>
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Registrations', value: stats.total,    color: 'text-slate-700'  },
          { label: 'Exam Registrations',  value: stats.exam,     color: 'text-purple-700' },
          { label: 'High Interest',       value: stats.high,     color: 'text-green-700'  },
          { label: 'Enrolled',            value: stats.enrolled, color: 'text-blue-700'   },
        ].map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Search + Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by child name, parent, registration ID, or locality…"
            className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-sm"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-3 text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Type pills */}
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'ALL',           label: 'All' },
              { id: 'EXAM',          label: 'Exam' },
              { id: 'INQUIRY',       label: 'Inquiry' },
              { id: 'HIGH_INTEREST', label: 'High Interest' },
            ] as { id: FilterType; label: string }[]).map(p => (
              <button key={p.id} onClick={() => setFilter(p.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                  filter === p.id
                    ? 'bg-blue-950 border-blue-950 text-white'
                    : 'border-slate-300 text-slate-600 hover:border-slate-400 bg-white'
                }`}>
                {p.label}
              </button>
            ))}
          </div>

          {/* Stage dropdown */}
          <select
            value={stageFilter}
            onChange={e => setStageFilter(e.target.value as InquiryStage | 'ALL')}
            className="ml-auto text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-white text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-900">
            <option value="ALL">All Stages</option>
            <option value="NEW_INQUIRY">New Inquiry</option>
            <option value="CAMPUS_VISIT">Campus Visit</option>
            <option value="DOC_VERIFICATION">Doc Verification</option>
            <option value="ENROLLED">Enrolled</option>
          </select>

          {hasActiveFilters && (
            <button onClick={clearFilters}
              className="flex items-center gap-1 text-xs text-red-600 hover:text-red-700 font-medium ml-1">
              <X className="w-3 h-3" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Table — desktop */}
      <div className="hidden md:block bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-left">
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Reg ID</th>
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Child</th>
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Parent</th>
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Type</th>
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Interest</th>
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Source</th>
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Stage</th>
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Exam Date</th>
              <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wide">Submitted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="text-center py-14 text-slate-400 text-sm">
                  No registrations found.{' '}
                  {hasActiveFilters && (
                    <button onClick={clearFilters} className="text-blue-700 hover:underline">Clear filters</button>
                  )}
                </td>
              </tr>
            ) : filtered.map(inq => (
              <tr key={inq.id} className="hover:bg-slate-50 transition">
                <td className="px-4 py-3">
                  {inq.registrationId
                    ? <span className="text-xs font-bold text-blue-800 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">{inq.registrationId}</span>
                    : <span className="text-xs text-slate-400">—</span>}
                </td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-800">{inq.childName}</p>
                  <p className="text-xs text-slate-500">{inq.applyingClass}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-slate-700">{inq.parentName}</p>
                  <p className="text-xs text-slate-400">{inq.parentPhone}</p>
                  {inq.locality && <p className="text-xs text-slate-400">{inq.locality}</p>}
                </td>
                <td className="px-4 py-3">
                  {inq.inquiryType === 'EXAM_REGISTRATION'
                    ? <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">Exam</span>
                    : <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">Inquiry</span>}
                </td>
                <td className="px-4 py-3">
                  {inq.interestLevel
                    ? <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${INTEREST_STYLE[inq.interestLevel]}`}>
                        {inq.interestLevel.charAt(0) + inq.interestLevel.slice(1).toLowerCase()}
                      </span>
                    : <span className="text-xs text-slate-400">—</span>}
                </td>
                <td className="px-4 py-3">
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    {SOURCE_ICON[inq.source]} {inq.source}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STAGE_STYLE[inq.stage]}`}>
                    {STAGE_LABEL[inq.stage]}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {inq.examDate
                    ? <span className="flex items-center gap-1 text-xs text-slate-600"><CalendarDays className="w-3 h-3" />{inq.examDate}</span>
                    : <span className="text-xs text-slate-400">—</span>}
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">{inq.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length > 0 && (
          <div className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-400">
            Showing {filtered.length} of {all.length} registrations
          </div>
        )}
      </div>

      {/* Cards — mobile */}
      <div className="md:hidden space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-400">
            No registrations found.{' '}
            {hasActiveFilters && (
              <button onClick={clearFilters} className="text-blue-700 hover:underline">Clear filters</button>
            )}
          </div>
        ) : filtered.map(inq => (
          <div key={inq.id} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-slate-800">{inq.childName}</p>
                <p className="text-xs text-slate-500">{inq.applyingClass}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                {inq.registrationId && (
                  <span className="text-xs font-bold text-blue-800 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">{inq.registrationId}</span>
                )}
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STAGE_STYLE[inq.stage]}`}>
                  {STAGE_LABEL[inq.stage]}
                </span>
              </div>
            </div>

            <div className="text-sm text-slate-700">
              <p>{inq.parentName} · {inq.parentPhone}</p>
              {inq.locality && <p className="text-xs text-slate-400">{inq.locality}</p>}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {inq.inquiryType === 'EXAM_REGISTRATION'
                ? <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">Exam</span>
                : <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">Inquiry</span>}
              {inq.interestLevel && (
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${INTEREST_STYLE[inq.interestLevel]}`}>
                  {inq.interestLevel.charAt(0) + inq.interestLevel.slice(1).toLowerCase()} Interest
                </span>
              )}
              <span className="flex items-center gap-1 text-xs text-slate-500 px-2 py-0.5 rounded-full border border-slate-200">
                {SOURCE_ICON[inq.source]} {inq.source}
              </span>
            </div>

            {inq.examDate && (
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <CalendarDays className="w-3 h-3" /> {inq.examDate}
              </p>
            )}

            <p className="text-xs text-slate-400">Submitted: {inq.date}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
