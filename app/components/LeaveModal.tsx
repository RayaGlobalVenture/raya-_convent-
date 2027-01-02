'use client';

import { useState } from 'react';
import { X, Calendar, CheckCircle } from 'lucide-react';

interface LeaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  className: string;
  teacherName: string;
  parentName: string;
  onSubmitCallback?: (fromDate: string, toDate: string, reason: string) => void;
}

export default function LeaveModal({
  isOpen, onClose, studentName, className: cls, teacherName, parentName, onSubmitCallback,
}: LeaveModalProps) {
  const [fromDate, setFromDate]   = useState('');
  const [toDate, setToDate]       = useState('');
  const [reason, setReason]       = useState('');
  const [guardian, setGuardian]   = useState(parentName);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    onSubmitCallback?.(fromDate, toDate, reason);
  }

  function handleClose() {
    setSubmitted(false);
    setFromDate('');
    setToDate('');
    setReason('');
    setGuardian(parentName);
    onClose();
  }

  const formatDate = (d: string) =>
    d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '';

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden">

        {/* Header */}
        <div className="bg-amber-700 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-200" />
            <span className="font-bold text-sm">Apply for Leave</span>
          </div>
          <button onClick={handleClose} className="text-amber-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Student info — read only */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-800 space-y-1">
                <p><span className="font-medium">Student:</span> {studentName}</p>
                <p><span className="font-medium">Class:</span> {cls}</p>
                <p><span className="font-medium">Class Teacher:</span> {teacherName}</p>
              </div>

              {/* From Date */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">From Date <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  required
                  value={fromDate}
                  onChange={e => setFromDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              {/* To Date */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">To Date <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  required
                  min={fromDate}
                  value={toDate}
                  onChange={e => setToDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              {/* Reason */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Reason for Leave <span className="text-red-500">*</span></label>
                <textarea
                  required
                  rows={3}
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  placeholder="e.g. Family function, medical appointment..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none resize-none"
                />
              </div>

              {/* Parent Name */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Parent / Guardian Name</label>
                <input
                  value={guardian}
                  onChange={e => setGuardian(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-700 hover:bg-amber-600 text-white font-semibold py-2.5 rounded-xl transition text-sm"
              >
                Submit Leave Application
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-2">
              <CheckCircle className="w-14 h-14 text-green-500 mx-auto" />
              <div>
                <p className="font-bold text-slate-800 text-base">Leave Application Submitted</p>
                <p className="text-xs text-slate-500 mt-1">Sent to <span className="font-semibold text-amber-700">{teacherName}</span> · {cls}</p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-left text-xs space-y-1.5">
                <p><span className="text-slate-500">Student:</span> <strong>{studentName}</strong></p>
                <p><span className="text-slate-500">From:</span> {formatDate(fromDate)}</p>
                <p><span className="text-slate-500">To:</span> {formatDate(toDate)}</p>
                <p><span className="text-slate-500">Reason:</span> {reason}</p>
                <p><span className="text-slate-500">Applied by:</span> {guardian}</p>
              </div>

              <p className="text-xs text-slate-400">The teacher will review and approve your request.</p>

              <button
                onClick={handleClose}
                className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 rounded-xl transition text-sm"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
