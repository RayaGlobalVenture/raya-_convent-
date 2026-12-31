'use client';

import { useState } from 'react';
import { CheckCircle, IndianRupee, Bus, Trophy, QrCode, FileText, Calendar } from 'lucide-react';
import StatusCard from '../components/StatusCard';
import GatePassModal from '../components/GatePassModal';
import LeaveModal from '../components/LeaveModal';
import FeeReceiptModal from '../components/FeeReceiptModal';
import { LITTLE_STEPS_LOGS, FEE_RECORD } from '../lib/dummyData';

const HOUSE_COLORS: Record<string, string> = {
  Blue:   'bg-blue-100 text-blue-800',
  Red:    'bg-red-100 text-red-800',
  Green:  'bg-green-100 text-green-800',
  Yellow: 'bg-yellow-100 text-yellow-800',
};

export default function ParentDashboard() {
  const [showGatePass, setShowGatePass]       = useState(false);
  const [showLeaveModal, setShowLeaveModal]   = useState(false);
  const [showFeeReceipt, setShowFeeReceipt]   = useState(false);

  const totalHousePoints = LITTLE_STEPS_LOGS.reduce((s, l) => s + l.housePointsAwarded, 0);

  return (
    <>
      <div className="p-5 md:p-8 max-w-3xl mx-auto space-y-6">

        {/* Student Banner */}
        <div className="bg-blue-950 text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold">Aarav Sharma</h1>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${HOUSE_COLORS['Blue']}`}>Blue House</span>
            </div>
            <p className="text-blue-200 text-sm mt-1">Class 1-A · Roll No. 04 · Adm. STM-2026-001</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-blue-300">Academic Year</p>
            <p className="text-sm font-semibold">2026 – 2027</p>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-2 gap-3">
          <StatusCard icon={CheckCircle}  label="Today's Attendance" value="PRESENT"      sub="Marked at 8:25 AM"       variant="green"  />
          <StatusCard icon={IndianRupee}  label="Term 1 Fee"         value="PAID ✓"       sub="₹15,000 · 5 Apr 2026"   variant="blue"   />
          <StatusCard icon={Bus}          label="Bus Route"           value="Route 4"      sub="Stop: Sector 12 Gate"    variant="amber"  />
          <StatusCard icon={Trophy}       label="House Points (Week)" value={`${totalHousePoints} pts`} sub="Blue House · Class 1-A" variant="purple" />
        </div>

        {/* Little Steps Diary */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="text-lg">📓</span> Today&apos;s Little Steps Diary
            <span className="text-xs text-slate-400 font-normal ml-auto">By Miss Priya Nair</span>
          </h2>
          <div className="relative pl-5">
            <div className="absolute left-1.5 top-0 bottom-0 w-px bg-slate-200" />
            {LITTLE_STEPS_LOGS.map((log, i) => (
              <div key={log.id} className={`relative ${i < LITTLE_STEPS_LOGS.length - 1 ? 'mb-5' : ''}`}>
                <div className="absolute -left-[13px] w-3 h-3 rounded-full border-2 border-blue-400 bg-white" />
                <p className="text-xs text-slate-400 mb-0.5">{log.time}</p>
                <p className="text-sm font-semibold text-slate-800">{log.tagTitle}</p>
                <p className="text-xs text-slate-500">{log.description}</p>
                {log.housePointsAwarded > 0 && (
                  <span className="inline-block mt-1 text-xs bg-blue-100 text-blue-700 font-bold px-2 py-0.5 rounded-full">
                    +{log.housePointsAwarded} Blue House Points
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <button onClick={() => setShowGatePass(true)}
            className="flex flex-col items-center gap-2 p-4 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition text-center">
            <QrCode className="w-6 h-6 text-blue-800" />
            <span className="text-xs font-medium text-slate-700">Generate Gate Pass</span>
          </button>
          <button onClick={() => setShowLeaveModal(true)}
            className="flex flex-col items-center gap-2 p-4 bg-white border border-slate-200 rounded-xl hover:border-amber-300 hover:bg-amber-50 transition text-center">
            <Calendar className="w-6 h-6 text-amber-700" />
            <span className="text-xs font-medium text-slate-700">Apply for Leave</span>
          </button>
          <button onClick={() => setShowFeeReceipt(true)}
            className="flex flex-col items-center gap-2 p-4 bg-white border border-slate-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition text-center">
            <FileText className="w-6 h-6 text-green-700" />
            <span className="text-xs font-medium text-slate-700">Fee Receipt</span>
          </button>
        </div>

        {/* Fee Receipt Card */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <h2 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-green-600" /> Fee Record
          </h2>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-sm font-medium text-slate-700">{FEE_RECORD.term}</p>
              <p className="text-xs text-slate-400 mt-0.5">Receipt #{FEE_RECORD.receiptNo}</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-slate-800">₹{FEE_RECORD.amountInr.toLocaleString('en-IN')}</p>
              <span className="text-xs bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded-full">PAID</span>
            </div>
          </div>
        </div>

      </div>

      {showGatePass && (
        <GatePassModal
          studentName="Aarav Sharma"
          className="Class 1-A"
          onClose={() => setShowGatePass(false)}
        />
      )}

      <LeaveModal
        isOpen={showLeaveModal}
        onClose={() => setShowLeaveModal(false)}
        studentName="Aarav Sharma"
        className="Class 1-A"
        teacherName="Miss Priya Nair"
        parentName="Mrs. Anjali Sharma"
      />

      <FeeReceiptModal
        isOpen={showFeeReceipt}
        onClose={() => setShowFeeReceipt(false)}
      />
    </>
  );
}
