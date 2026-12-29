'use client';

import { useState, useEffect } from 'react';
import { IndianRupee, Users, TrendingDown, TrendingUp, Lock, Search, Bell } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/AuthContext';
import { useSchool } from '../../context/SchoolContext';
import StatusCard from '../../components/StatusCard';
import { getStudentFees, getStaffSalaries, updateFeeStatus, updateSalaryStatus } from '../../lib/db/fees';
import type { StudentFeeRow, StaffSalaryRow } from '../../lib/types';

type FeeFilter = 'All' | 'PAID' | 'PENDING';

const inr = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

function AccessDenied() {
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-8">
      <div className="bg-red-100 text-red-600 rounded-full p-5">
        <Lock className="w-10 h-10" />
      </div>
      <h2 className="text-lg font-bold text-slate-800">Access Denied</h2>
      <p className="text-sm text-slate-500 text-center max-w-xs">
        This page is restricted to Admin (Principal) only. Please log in with the correct account.
      </p>
      <button
        onClick={() => router.push('/')}
        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition"
      >
        Go to Login
      </button>
    </div>
  );
}

function StatusBadge({ status }: { status: 'PAID' | 'PENDING' }) {
  return status === 'PAID'
    ? <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700">PAID</span>
    : <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700">PENDING</span>;
}

function ProgressBar({ collected, total, collectedLabel, pendingLabel }: {
  collected: number; total: number; collectedLabel: string; pendingLabel: string;
}) {
  const pct = total > 0 ? Math.round((collected / total) * 100) : 0;
  return (
    <div className="bg-white border border-slate-200 rounded-xl px-5 py-4">
      <div className="flex justify-between text-xs text-slate-500 mb-2">
        <span className="font-medium">Collection Progress</span>
        <span>{pct}% collected</span>
      </div>
      <div className="h-3 bg-red-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-green-500 rounded-full transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-xs mt-2">
        <span className="text-green-700 font-medium">{collectedLabel} collected</span>
        <span className="text-red-600 font-medium">{pendingLabel} pending</span>
      </div>
    </div>
  );
}

const CLASS_OPTIONS = ['All', 'Class 1-A', 'Class 2-A', 'Class 3-A'];

export default function FeesPayrollPage() {
  const { currentUser } = useAuth();
  const { school } = useSchool();
  const [tab, setTab] = useState<'fees' | 'salaries'>('fees');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FeeFilter>('All');
  const [classFilter, setClassFilter] = useState('All');
  const [reminderToast, setReminderToast] = useState<string | null>(null);
  const [studentFees, setStudentFees] = useState<StudentFeeRow[]>([]);
  const [staffSalaries, setStaffSalaries] = useState<StaffSalaryRow[]>([]);

  useEffect(() => {
    getStudentFees(school.id).then(setStudentFees);
    getStaffSalaries(school.id).then(setStaffSalaries);
  }, [school.id]);

  useEffect(() => {
    if (!reminderToast) return;
    const t = setTimeout(() => setReminderToast(null), 3000);
    return () => clearTimeout(t);
  }, [reminderToast]);

  if (!currentUser || currentUser.role !== 'ADMIN') {
    return <AccessDenied />;
  }

  // ── Student Fees ──────────────────────────────────────────────
  const filteredFees: StudentFeeRow[] = studentFees
    .filter(r => classFilter === 'All' || r.className === classFilter)
    .filter(r => r.studentName.toLowerCase().includes(search.toLowerCase()))
    .filter(r => filter === 'All' ? true : r.status === filter);

  const totalFees     = studentFees.reduce((s, r) => s + r.totalFees, 0);
  const collectedFees = studentFees.reduce((s, r) => s + (r.totalFees - r.pendingAmount), 0);
  const pendingFees   = studentFees.reduce((s, r) => s + r.pendingAmount, 0);

  // ── Staff Salaries ────────────────────────────────────────────
  const filteredSalaries: StaffSalaryRow[] = staffSalaries
    .filter(r => r.staffName.toLowerCase().includes(search.toLowerCase()))
    .filter(r => filter === 'All' ? true : r.status === filter);

  const totalSalaries   = staffSalaries.reduce((s, r) => s + r.monthlySalary, 0);
  const paidSalaries    = staffSalaries.filter(r => r.status === 'PAID').reduce((s, r) => s + r.monthlySalary, 0);
  const pendingSalaries = staffSalaries.filter(r => r.status === 'PENDING').reduce((s, r) => s + r.monthlySalary, 0);

  return (
    <div className="p-5 md:p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800">Fees &amp; Payroll</h1>
        <p className="text-sm text-slate-500 mt-0.5">Academic Year 2026 – 2027 · Sister Mary</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        <button onClick={() => { setTab('fees'); setSearch(''); setFilter('All'); setClassFilter('All'); }}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
            tab === 'fees' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}>
          Student Fees
        </button>
        <button onClick={() => { setTab('salaries'); setSearch(''); setFilter('All'); }}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
            tab === 'salaries' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}>
          Staff Salaries
        </button>
      </div>

      {/* ── STUDENT FEES TAB ── */}
      {tab === 'fees' && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatusCard icon={Users}        label="Total Students" value={String(studentFees.length)} variant="blue"  />
            <StatusCard icon={IndianRupee}  label="Total Fees"     value={inr(totalFees)}              variant="blue"  />
            <StatusCard icon={TrendingUp}   label="Collected"      value={inr(collectedFees)}          variant="green" />
            <StatusCard icon={TrendingDown} label="Pending"        value={inr(pendingFees)}            variant="red"   />
          </div>

          {/* Progress Bar */}
          <ProgressBar
            collected={collectedFees}
            total={totalFees}
            collectedLabel={inr(collectedFees)}
            pendingLabel={inr(pendingFees)}
          />

          {/* Class Filter Chips */}
          <div className="flex flex-wrap gap-2">
            {CLASS_OPTIONS.map(cls => (
              <button key={cls} onClick={() => setClassFilter(cls)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                  classFilter === cls
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                }`}>
                {cls}
              </button>
            ))}
          </div>

          {/* Search + Status Filter */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="relative flex-1 max-w-xs">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search student..."
                className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
              {(['All', 'PAID', 'PENDING'] as FeeFilter[]).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                    filter === f ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Fees Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Student Name</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Class</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Total Fees</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Paid</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Pending</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFees.length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-center text-slate-400 py-8 text-sm">No records found.</td>
                    </tr>
                  )}
                  {filteredFees.map(r => (
                    <tr key={r.id} className="border-b border-slate-50 hover:bg-blue-50/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-slate-800">{r.studentName}</td>
                      <td className="px-4 py-3 text-slate-600">{r.className}</td>
                      <td className="px-4 py-3 text-slate-700">{inr(r.totalFees)}</td>
                      <td className="px-4 py-3 text-green-700 font-medium">{inr(r.totalFees - r.pendingAmount)}</td>
                      <td className="px-4 py-3 text-red-600 font-medium">{inr(r.pendingAmount)}</td>
                      <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                      <td className="px-4 py-3">
                        {r.status === 'PENDING' && (
                          <button
                            onClick={() => setReminderToast(r.studentName)}
                            className="text-xs font-medium text-blue-600 hover:text-blue-800 border border-blue-200 hover:bg-blue-50 px-2.5 py-1 rounded-lg transition"
                          >
                            Send Reminder
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ── STAFF SALARIES TAB ── */}
      {tab === 'salaries' && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatusCard icon={Users}        label="Total Staff"   value={String(staffSalaries.length)} variant="blue"  />
            <StatusCard icon={IndianRupee}  label="Total Payroll" value={inr(totalSalaries)}            variant="blue"  />
            <StatusCard icon={TrendingUp}   label="Paid"          value={inr(paidSalaries)}             variant="green" />
            <StatusCard icon={TrendingDown} label="Pending"       value={inr(pendingSalaries)}          variant="red"   />
          </div>

          {/* Progress Bar */}
          <ProgressBar
            collected={paidSalaries}
            total={totalSalaries}
            collectedLabel={inr(paidSalaries)}
            pendingLabel={inr(pendingSalaries)}
          />

          {/* Search + Status Filter */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="relative flex-1 max-w-xs">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search staff..."
                className="w-full border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
              {(['All', 'PAID', 'PENDING'] as FeeFilter[]).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                    filter === f ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                  }`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Salaries Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Staff Name</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Role</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Monthly Salary</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Payment Date</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSalaries.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center text-slate-400 py-8 text-sm">No records found.</td>
                    </tr>
                  )}
                  {filteredSalaries.map(r => (
                    <tr key={r.id} className="border-b border-slate-50 hover:bg-blue-50/50 transition-colors">
                      <td className="px-4 py-3 font-medium text-slate-800">{r.staffName}</td>
                      <td className="px-4 py-3 text-slate-600">{r.role}</td>
                      <td className="px-4 py-3 text-slate-700 font-medium">{inr(r.monthlySalary)}</td>
                      <td className="px-4 py-3 text-xs text-slate-500">{r.paymentDate}</td>
                      <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Reminder Toast */}
      {reminderToast && (
        <div className="fixed bottom-6 right-6 flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg z-50">
          <Bell className="w-4 h-4" /> Fee reminder sent to {reminderToast}&apos;s parent!
        </div>
      )}
    </div>
  );
}
