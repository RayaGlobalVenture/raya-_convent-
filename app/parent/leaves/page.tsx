'use client';

import { useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import LeaveModal from '../../components/LeaveModal';
import { SAMPLE_LEAVE_HISTORY } from '../../lib/dummyData';
import type { LeaveApplication } from '../../lib/types';

const STATUS_STYLE: Record<string, string> = {
  APPROVED:  'bg-green-100 text-green-700',
  PENDING:   'bg-amber-100 text-amber-700',
  SUBMITTED: 'bg-amber-100 text-amber-700',
  REJECTED:  'bg-red-100 text-red-700',
};

function formatDate(iso: string) {
  if (!iso.includes('-')) return iso;
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function LeavesPage() {
  const [leaves, setLeaves]           = useState<LeaveApplication[]>(SAMPLE_LEAVE_HISTORY);
  const [showModal, setShowModal]     = useState(false);
  const [pendingLeave, setPending]    = useState<Omit<LeaveApplication, 'id' | 'status' | 'submittedAt'> | null>(null);

  function handleModalSubmit(from: string, to: string, reason: string) {
    if (!pendingLeave) return;
    const newLeave: LeaveApplication = {
      id:          `lv-${Date.now()}`,
      studentId:   'stu-01',
      studentName: 'Aarav Sharma',
      className:   'Class 1-A',
      teacherName: 'Miss Priya Nair',
      fromDate:    from,
      toDate:      to,
      reason,
      parentName:  'Mrs. Anjali Sharma',
      submittedAt: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      status:      'SUBMITTED',
    };
    setLeaves(prev => [newLeave, ...prev]);
    setPending(null);
  }

  return (
    <div className="p-5 md:p-8 max-w-3xl mx-auto space-y-6">

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
            <Calendar className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800">Leave Requests</h1>
            <p className="text-xs text-slate-400">{leaves.length} request{leaves.length !== 1 ? 's' : ''} submitted</p>
          </div>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold px-4 py-2 rounded-xl transition">
          <Plus className="w-4 h-4" /> Apply for Leave
        </button>
      </div>

      {leaves.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No leave requests yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {leaves.map(lv => (
            <div key={lv.id} className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    {formatDate(lv.fromDate)}
                    {lv.fromDate !== lv.toDate && <> &rarr; {formatDate(lv.toDate)}</>}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{lv.reason}</p>
                </div>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_STYLE[lv.status]}`}>
                  {lv.status}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-400">
                <span>Sent to {lv.teacherName}</span>
                <span>·</span>
                <span>Submitted {lv.submittedAt}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <LeaveModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        studentName="Aarav Sharma"
        className="Class 1-A"
        teacherName="Miss Priya Nair"
        parentName="Mrs. Anjali Sharma"
        onSubmitCallback={handleModalSubmit}
      />
    </div>
  );
}
