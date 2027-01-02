'use client';

import { useState } from 'react';
import { CheckCircle, IndianRupee, Bus, Trophy, QrCode, FileText, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import StatusCard from '../components/StatusCard';
import GatePassModal from '../components/GatePassModal';
import LeaveModal from '../components/LeaveModal';
import FeeReceiptModal from '../components/FeeReceiptModal';
import BusRouteModal from '../components/BusRouteModal';
import { useSchool } from '../context/SchoolContext';
import { LITTLE_STEPS_LOGS, FEE_RECORD } from '../lib/dummyData';

const HOUSE_COLORS: Record<string, string> = {
  Blue:   'bg-blue-100 text-blue-800',
  Red:    'bg-red-100 text-red-800',
  Green:  'bg-green-100 text-green-800',
  Yellow: 'bg-yellow-100 text-yellow-800',
};

type DiaryDay = 'yesterday' | 'today' | 'tomorrow';

export default function ParentDashboard() {
  const { school } = useSchool();
  const [showGatePass, setShowGatePass]     = useState(false);
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [showFeeReceipt, setShowFeeReceipt] = useState(false);
  const [showBusModal, setShowBusModal]     = useState(false);
  const [diaryDay, setDiaryDay]             = useState<DiaryDay>('today');

  const totalHousePoints = LITTLE_STEPS_LOGS.reduce((s, l) => s + l.housePointsAwarded, 0);

  const diaryDays: DiaryDay[] = ['yesterday', 'today', 'tomorrow'];
  const diaryLabels: Record<DiaryDay, string> = { yesterday: 'Yesterday', today: 'Today', tomorrow: 'Tomorrow' };

  return (
    <>
      <div className="p-5 md:p-8 max-w-3xl mx-auto space-y-6">

        {/* Student Banner — multi-tenant color */}
        <div className="text-white rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ background: school.branding.primaryColor }}>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold">Aarav Sharma</h1>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${HOUSE_COLORS['Blue']}`}>Blue House</span>
            </div>
            <p className="text-sm mt-1" style={{ color: `${school.branding.accentColor}cc` }}>
              Class 1-A · Roll No. 04 · Adm. {school.admissionPrefix ?? 'STM'}-2026-001
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-60">Academic Year</p>
            <p className="text-sm font-semibold">2026 – 2027</p>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-2 gap-3">
          <StatusCard icon={CheckCircle} label="Today's Attendance" value="PRESENT"      sub="Marked at 8:25 AM"       variant="green"  />
          <StatusCard icon={IndianRupee} label="Term 1 Fee"         value="PAID ✓"       sub="₹15,000 · 5 Apr 2026"   variant="blue"   />
          <button onClick={() => setShowBusModal(true)} className="text-left w-full focus:outline-none rounded-2xl">
            <StatusCard icon={Bus}       label="Bus Route"           value="Route 4"      sub="Stop: Sector 12 Gate"    variant="amber"  />
          </button>
          <StatusCard icon={Trophy}      label="House Points (Week)" value={`${totalHousePoints} pts`} sub="Blue House · Class 1-A" variant="purple" />
        </div>

        {/* Little Steps Diary */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
              <span className="text-lg">📓</span> Little Steps Diary
            </h2>
            <span className="text-xs text-slate-400">By Miss Priya Nair</span>
          </div>

          {/* Date switcher */}
          <div className="flex items-center justify-center gap-1 mb-4">
            <button
              onClick={() => setDiaryDay(d => diaryDays[Math.max(0, diaryDays.indexOf(d) - 1)])}
              disabled={diaryDay === 'yesterday'}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 disabled:opacity-30 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {diaryDays.map(d => (
              <button key={d} onClick={() => setDiaryDay(d)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition ${
                  diaryDay === d ? 'bg-blue-950 text-white' : 'text-slate-500 hover:bg-slate-100'
                }`}>
                {diaryLabels[d]}
              </button>
            ))}
            <button
              onClick={() => setDiaryDay(d => diaryDays[Math.min(2, diaryDays.indexOf(d) + 1)])}
              disabled={diaryDay === 'tomorrow'}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 disabled:opacity-30 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {diaryDay === 'today' ? (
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
          ) : (
            <div className="text-center py-8 text-slate-400">
              <span className="text-3xl">📭</span>
              <p className="text-sm mt-2">No diary entries for {diaryLabels[diaryDay].toLowerCase()}.</p>
            </div>
          )}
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

        {/* Fee Record Card */}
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

      <BusRouteModal
        isOpen={showBusModal}
        onClose={() => setShowBusModal(false)}
      />
    </>
  );
}
