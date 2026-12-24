'use client';

import { useState } from 'react';
import { Phone, Globe, Users, ArrowRight, CheckCircle, UserPlus } from 'lucide-react';
import { ADMISSION_INQUIRIES } from '../../lib/dummyData';
import type { AdmissionInquiry, InquiryStage } from '../../lib/types';

const STAGES: { id: InquiryStage; label: string; color: string; border: string; header: string }[] = [
  { id: 'NEW_INQUIRY',      label: '1. New Inquiry',         color: 'bg-slate-50',  border: 'border-slate-200',  header: 'bg-slate-100 text-slate-700'  },
  { id: 'CAMPUS_VISIT',     label: '2. Campus Visit',        color: 'bg-blue-50',   border: 'border-blue-200',   header: 'bg-blue-100 text-blue-800'    },
  { id: 'DOC_VERIFICATION', label: '3. Doc Verification',    color: 'bg-amber-50',  border: 'border-amber-200',  header: 'bg-amber-100 text-amber-800'  },
  { id: 'ENROLLED',         label: '4. Enrolled',            color: 'bg-green-50',  border: 'border-green-200',  header: 'bg-green-100 text-green-800'  },
];

const STAGE_ORDER: InquiryStage[] = ['NEW_INQUIRY', 'CAMPUS_VISIT', 'DOC_VERIFICATION', 'ENROLLED'];

const SOURCE_ICON: Record<string, React.ReactNode> = {
  'Walk-in':  <Users className="w-3 h-3" />,
  'Phone':    <Phone className="w-3 h-3" />,
  'Website':  <Globe className="w-3 h-3" />,
  'Referral': <Users className="w-3 h-3" />,
};

export default function AdmissionsBoard() {
  const [inquiries, setInquiries] = useState<AdmissionInquiry[]>(ADMISSION_INQUIRIES);
  const [enrolledIds, setEnrolledIds] = useState<Set<string>>(new Set());

  function moveForward(id: string) {
    setInquiries(prev => prev.map(inq => {
      if (inq.id !== id) return inq;
      const idx = STAGE_ORDER.indexOf(inq.stage);
      if (idx >= STAGE_ORDER.length - 1) return inq;
      return { ...inq, stage: STAGE_ORDER[idx + 1] };
    }));
  }

  function convertToStudent(id: string) {
    setEnrolledIds(prev => new Set([...prev, id]));
    moveForward(id);
  }

  const byStage = (stage: InquiryStage) => inquiries.filter(i => i.stage === stage);

  const stats = {
    total:    inquiries.length,
    visit:    byStage('CAMPUS_VISIT').length,
    verified: byStage('DOC_VERIFICATION').length,
    enrolled: byStage('ENROLLED').length,
  };

  return (
    <div className="p-5 md:p-8 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">Admissions CRM — Inquiry Pipeline</h1>
        <p className="text-sm text-slate-500 mt-0.5">Academic Year 2026 – 2027 · Sister Mary</p>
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
