'use client';

import { useState, useEffect } from 'react';
import { Phone, Globe, Users, ArrowRight, CheckCircle, UserPlus } from 'lucide-react';
import { getInquiries } from '../../lib/inquiryStore';
import { updateInquiryStage } from '../../lib/db/inquiries';
import { useSchool } from '../../context/SchoolContext';
import type { AdmissionInquiry, InquiryStage } from '../../lib/types';

type FilterPill = 'ALL' | 'EXAM' | 'HIGH_INTEREST';

const STAGES: { id: InquiryStage; label: string; color: string; border: string; header: string }[] = [
  { id: 'NEW_INQUIRY',      label: '1. New Inquiry',         color: 'bg-slate-50',  border: 'border-slate-200',  header: 'bg-slate-100 text-slate-700'  },
  { id: 'CAMPUS_VISIT',     label: '2. Campus Visit',        color: 'bg-blue-50',   border: 'border-blue-200',   header: 'bg-blue-100 text-blue-800'    },
  { id: 'DOC_VERIFICATION', label: '3. Doc Verification',    color: 'bg-amber-50',  border: 'border-amber-200',  header: 'bg-amber-100 text-amber-800'  },
  { id: 'ENROLLED',         label: '4. Enrolled',            color: 'bg-green-50',  border: 'border-green-200',  header: 'bg-green-100 text-green-800'  },
];

const STAGE_ORDER: InquiryStage[] = ['NEW_INQUIRY', 'CAMPUS_VISIT', 'DOC_VERIFICATION', 'ENROLLED'];

const SOURCE_ICON: Record<string, React.ReactNode> = {
  'Walk-in':     <Users className="w-3 h-3" />,
  'Phone':       <Phone className="w-3 h-3" />,
  'Website':     <Globe className="w-3 h-3" />,
  'Referral':    <Users className="w-3 h-3" />,
  'Social Media':<Globe className="w-3 h-3" />,
  'Exam Poster': <Users className="w-3 h-3" />,
};

export default function AdmissionsBoard() {
  const { school } = useSchool();
  const [inquiries, setInquiries] = useState<AdmissionInquiry[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<FilterPill>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getInquiries(school.id).then(data => {
      setInquiries(data);
      setLoading(false);
    });
  }, [school.id]);

  function moveForward(id: string) {
    setInquiries(prev => prev.map(inq => {
      if (inq.id !== id) return inq;
      const idx = STAGE_ORDER.indexOf(inq.stage);
      if (idx >= STAGE_ORDER.length - 1) return inq;
      const nextStage = STAGE_ORDER[idx + 1];
      updateInquiryStage(id, nextStage);
      return { ...inq, stage: nextStage };
    }));
  }

  function convertToStudent(id: string) {
    setEnrolledIds(prev => new Set([...prev, id]));
    moveForward(id);
  }

  const filteredInquiries = inquiries.filter(i => {
    if (filter === 'EXAM')          return i.inquiryType === 'EXAM_REGISTRATION';
    if (filter === 'HIGH_INTEREST') return i.interestLevel === 'HIGH';
    return true;
  });

  const byStage = (stage: InquiryStage) => filteredInquiries.filter(i => i.stage === stage);

  const stats = {
    total:    inquiries.length,
    visit:    inquiries.filter(i => i.stage === 'CAMPUS_VISIT').length,
    verified: inquiries.filter(i => i.stage === 'DOC_VERIFICATION').length,
    enrolled: inquiries.filter(i => i.stage === 'ENROLLED').length,
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[40vh]">
        <p className="text-slate-400 text-sm animate-pulse">Loading inquiries…</p>
      </div>
    );
  }

  return (
    <div className="p-5 md:p-8 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">Admissions CRM — Inquiry Pipeline</h1>
        <p className="text-sm text-slate-500 mt-0.5">Academic Year 2026 – 2027 · {school.shortName}</p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Inquiries',  value: stats.total,    color: 'text-slate-700'  },
          { label: 'Campus Visits',    value: stats.visit,    color: 'text-blue-700'   },
          { label: 'Docs Verified',    value: stats.verified, color: 'text-amber-700'  },
          { label: 'Enrolled',         value: stats.enrolled, color: 'text-green-700'  },
        ].map(s => (
          <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4 text-center">
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {([
          { id: 'ALL',           label: `All (${inquiries.length})` },
          { id: 'EXAM',          label: `Exam Registered (${inquiries.filter(i => i.inquiryType === 'EXAM_REGISTRATION').length})` },
          { id: 'HIGH_INTEREST', label: `High Interest (${inquiries.filter(i => i.interestLevel === 'HIGH').length})` },
        ] as { id: FilterPill; label: string }[]).map(p => (
          <button key={p.id} onClick={() => setFilter(p.id)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition ${
              filter === p.id
                ? 'bg-blue-950 border-blue-950 text-white'
                : 'border-slate-300 text-slate-600 hover:border-slate-400 bg-white'
            }`}>
            {p.label}
          </button>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto">
        {STAGES.map(stage => {
          const cards = byStage(stage.id);
          return (
            <div key={stage.id} className={`${stage.color} ${stage.border} border rounded-2xl overflow-hidden min-w-[220px]`}>
              {/* Column Header */}
              <div className={`${stage.header} px-4 py-2.5 flex items-center justify-between`}>
                <span className="text-xs font-bold">{stage.label}</span>
                <span className="text-xs font-bold bg-white/60 px-2 py-0.5 rounded-full">{cards.length}</span>
              </div>

              {/* Cards */}
              <div className="p-3 space-y-3">
                {cards.length === 0 && (
                  <p className="text-xs text-slate-400 text-center py-6">No inquiries</p>
                )}
                {cards.map(inq => (
                  <div key={inq.id} className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-800">{inq.childName}</p>
                        <p className="text-xs text-slate-500">{inq.applyingClass}</p>
                      </div>
                      <span className="flex items-center gap-1 text-xs text-slate-400 flex-shrink-0">
                        {SOURCE_ICON[inq.source]} {inq.source}
                      </span>
                    </div>

                    {/* Type & Interest Badges */}
                    <div className="flex flex-wrap gap-1">
                      {inq.inquiryType === 'EXAM_REGISTRATION' ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 border border-purple-200">Exam</span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 border border-blue-200">Inquiry</span>
                      )}
                      {inq.interestLevel === 'HIGH' && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-200">High Interest</span>
                      )}
                      {inq.registrationId && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">{inq.registrationId}</span>
                      )}
                    </div>

                    <div className="text-xs text-slate-600">
                      <p>{inq.parentName}</p>
                      <p className="text-slate-400">{inq.parentPhone}</p>
                    </div>

                    <p className="text-xs text-slate-400">{inq.date}</p>

                    {inq.docsVerified && (
                      <span className="flex items-center gap-1 text-xs text-green-700 font-medium">
                        <CheckCircle className="w-3 h-3" /> Docs Verified
                      </span>
                    )}

                    {/* Actions */}
                    <div className="pt-1 space-y-1.5">
                      {inq.stage !== 'ENROLLED' && (
                        <button onClick={() => moveForward(inq.id)}
                          className="w-full flex items-center justify-center gap-1 text-xs font-medium py-1.5 rounded-lg border border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100 transition">
                          Move Forward <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                      {inq.stage === 'DOC_VERIFICATION' && inq.docsVerified && !enrolledIds.has(inq.id) && (
                        <button onClick={() => convertToStudent(inq.id)}
                          className="w-full flex items-center justify-center gap-1 text-xs font-bold py-1.5 rounded-lg bg-green-600 hover:bg-green-700 text-white transition">
                          <UserPlus className="w-3 h-3" /> Convert to Student
                        </button>
                      )}
                      {enrolledIds.has(inq.id) && (
                        <span className="flex items-center justify-center gap-1 text-xs font-bold text-green-600 py-1">
                          <CheckCircle className="w-3 h-3" /> Student Profile Created
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
