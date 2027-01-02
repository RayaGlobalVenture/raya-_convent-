'use client';

import { useState } from 'react';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';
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

export default function TeacherLeavesPage() {
  const [leaves, setLeaves] = useState<LeaveApplication[]>(SAMPLE_LEAVE_HISTORY);

  function updateStatus(id: string, status: 'APPROVED' | 'REJECTED') {
    setLeaves(prev => {
      const updated = prev.map(l => l.id === id ? { ...l, status } : l);
      // Persist to localStorage so attendance page can read it
      if (typeof window !== 'undefined') {
        localStorage.setItem('teacher_leaves', JSON.stringify(updated));
      }
      return updated;
    });
  }

  const pending  = leaves.filter(l => l.status === 'PENDING' || l.status === 'SUBMITTED');
  const resolved = leaves.filter(l => l.status === 'APPROVED' || l.status === 'REJECTED');

  function LeaveCard({ lv }: { lv: LeaveApplication }) {
    const isPending = lv.status === 'PENDING' || lv.status === 'SUBMITTED';
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div>
            <p className="text-sm font-bold text-slate-800">{lv.studentName}</p>
            <p className="text-xs text-slate-500">{lv.className} · Applied by {lv.parentName}</p>
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${STATUS_STYLE[lv.status]}`}>
            {lv.status}
          </span>
        </div>

        <div className="bg-slate-50 rounded-lg px-3 py-2 text-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-slate-500">Dates</span>
            <span className="font-medium text-slate-700">
              {formatDate(lv.fromDate)}{lv.fromDate !== lv.toDate ? ` → ${formatDate(lv.toDate)}` : ''}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Reason</span>
            <span className="font-medium text-slate-700">{lv.reason}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Submitted</span>
            <span className="font-medium text-slate-700">{lv.submittedAt}</span>
          </div>
        </div>

        {isPending && (
          <div className="flex gap-2">
            <button onClick={() => updateStatus(lv.id, 'APPROVED')}
              className="flex-1 flex items-center justify-center gap-1.5 bg-green-700 hover:bg-green-600 text-white text-xs font-semibold py-2 rounded-lg transition">
              <CheckCircle className="w-3.5 h-3.5" /> Approve
            </button>
            <button onClick={() => updateStatus(lv.id, 'REJECTED')}
              className="flex-1 flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold py-2 rounded-lg transition">
              <XCircle className="w-3.5 h-3.5" /> Reject
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-5 md:p-8 max-w-3xl mx-auto space-y-6">

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
          <Calendar className="w-5 h-5 text-amber-700" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-800">Leave Requests</h1>
          <p className="text-xs text-slate-400">{pending.length} pending · {resolved.length} resolved</p>
        </div>
      </div>

      {pending.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Awaiting Review</p>
          {pending.map(lv => <LeaveCard key={lv.id} lv={lv} />)}
        </div>
      )}

      {resolved.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Resolved</p>
          {resolved.map(lv => <LeaveCard key={lv.id} lv={lv} />)}
        </div>
      )}

      {leaves.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No leave requests yet.</p>
        </div>
      )}
    </div>
  );
}
