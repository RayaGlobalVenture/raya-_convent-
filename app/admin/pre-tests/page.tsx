'use client';

import { useState, useEffect } from 'react';
import { ClipboardCheck, Plus, X, CheckCircle, AlertCircle, LayoutGrid, List, Play, RotateCcw } from 'lucide-react';
import StatusCard from '../../components/StatusCard';
import PreTestQuizModal from '../../components/PreTestQuizModal';
import { getPreTestRecords, savePreTestRecord } from '../../lib/db/pretests';
import { useSchool } from '../../context/SchoolContext';
import type { PreTestRecord, PreTestCategory, FitnessStatus, PreTestResult, TestCategory } from '../../lib/types';

// ── helpers ──────────────────────────────────────────────────────────────────

const RESULT_STYLES: Record<PreTestResult, string> = {
  PASSED: 'bg-green-100 text-green-700',
  REVIEW: 'bg-amber-100 text-amber-700',
  FAILED: 'bg-red-100 text-red-700',
};

const FITNESS_STYLES: Record<FitnessStatus, string> = {
  'Fit (Cleared)':   'text-green-700',
  'Needs Follow-up': 'text-amber-700',
};

const AVATAR_PALETTE = [
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-teal-100 text-teal-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
];

function avatarColor(name: string): string {
  return AVATAR_PALETTE[name.charCodeAt(0) % AVATAR_PALETTE.length];
}

function iqBarColor(score: number): string {
  return score >= 75 ? 'bg-green-500' : score >= 50 ? 'bg-amber-500' : 'bg-red-500';
}

function deriveTestCat(applyingFor: string, category: PreTestCategory): TestCategory {
  if (category === 'TEACHER') return 'TEACHER';
  const lower = applyingFor.toLowerCase();
  if (lower.includes('nursery') || lower.includes('kg')) return 'NURSERY_KG';
  if (lower.startsWith('class')) return 'PRIMARY';
  return 'NURSERY_KG';
}

const CLASS_FILTER_OPTIONS = ['All', 'Nursery', 'KG-1', 'KG-2', 'Primary (1–5)'];

function matchesClassFilter(r: PreTestRecord, filter: string): boolean {
  if (filter === 'All') return true;
  if (filter === 'Nursery')      return r.applyingFor.toLowerCase() === 'nursery';
  if (filter === 'KG-1')         return r.applyingFor.toLowerCase() === 'kg-1';
  if (filter === 'KG-2')         return r.applyingFor.toLowerCase() === 'kg-2';
  if (filter === 'Primary (1–5)') return r.applyingFor.toLowerCase().startsWith('class');
  return true;
}

// ── form ─────────────────────────────────────────────────────────────────────

const EMPTY_FORM = {
  candidateName:    '',
  category:         'STUDENT' as PreTestCategory,
  applyingFor:      '',
  iqScore:          '',
  fitnessStatus:    'Fit (Cleared)' as FitnessStatus,
  result:           'REVIEW' as PreTestResult,
  scheduledDate:    '',
  testCategory:     'NURSERY_KG' as TestCategory,
  startImmediately: false,
};

// ── component ─────────────────────────────────────────────────────────────────

export default function PreTestsPage() {
  const { school } = useSchool();
  const [records, setRecords]         = useState<PreTestRecord[]>([]);
  const [tab, setTab]                 = useState<PreTestCategory>('STUDENT');

  useEffect(() => {
    getPreTestRecords(school.id).then(setRecords);
  }, [school.id]);
  const [viewMode, setViewMode]       = useState<'table' | 'grid'>('table');
  const [showModal, setShowModal]     = useState(false);
  const [form, setForm]               = useState(EMPTY_FORM);
  const [classFilter, setClassFilter] = useState('All');
  const [quizTarget, setQuizTarget]   = useState<PreTestRecord | null>(null);
  const [resultToast, setResultToast] = useState<string | null>(null);

  useEffect(() => {
    if (!resultToast) return;
    const t = setTimeout(() => setResultToast(null), 4000);
    return () => clearTimeout(t);
  }, [resultToast]);

  // ── derived ──────────────────────────────────────────────────────────────

  const filtered = records
    .filter(r => r.category === tab)
    .filter(r => tab === 'STUDENT' ? matchesClassFilter(r, classFilter) : true);

  const clearedCount = records.filter(r => r.fitnessStatus === 'Fit (Cleared)').length;
  const reviewCount  = records.filter(r => r.result === 'REVIEW').length;

  // ── handlers ─────────────────────────────────────────────────────────────

  function handleApplyingForChange(value: string) {
    const derived = form.category === 'TEACHER' ? 'TEACHER' as TestCategory : deriveTestCat(value, form.category);
    setForm(f => ({ ...f, applyingFor: value, testCategory: derived }));
  }

  function handlePreTestCategoryChange(cat: PreTestCategory) {
    setForm(f => ({
      ...f,
      category: cat,
      testCategory: cat === 'TEACHER' ? 'TEACHER' : f.testCategory === 'TEACHER' ? 'NURSERY_KG' : f.testCategory,
    }));
  }

  function handleAdd() {
    if (!form.candidateName.trim() || !form.applyingFor.trim() || !form.scheduledDate) return;
    const newRecord: PreTestRecord = {
      id:            `pt-${Date.now()}`,
      candidateName: form.candidateName.trim(),
      category:      form.category,
      applyingFor:   form.applyingFor.trim(),
      iqScore:       form.startImmediately ? 0 : (Number(form.iqScore) || 0),
      fitnessStatus: form.fitnessStatus,
      result:        form.startImmediately ? 'REVIEW' : form.result,
      scheduledDate: form.scheduledDate,
      testCategory:  form.testCategory,
    };
    setRecords(prev => [newRecord, ...prev]);
    savePreTestRecord(newRecord, school.id);
    setShowModal(false);
    setForm(EMPTY_FORM);
    if (form.startImmediately) {
      setQuizTarget(newRecord);
    }
  }

  function handleQuizComplete(score: number, result: PreTestResult) {
    if (!quizTarget) return;
    const name = quizTarget.candidateName;
    setRecords(prev => prev.map(r => r.id === quizTarget.id ? { ...r, iqScore: score, result } : r));
    setResultToast(`${name} scored ${score}/100 — ${result}`);
    setQuizTarget(null);
  }

  function openQuiz(record: PreTestRecord) {
    setQuizTarget(record);
  }

  // ── action button ────────────────────────────────────────────────────────

  function ActionBtn({ record }: { record: PreTestRecord }) {
    if (record.result === 'PASSED') {
      return (
        <button
          onClick={() => openQuiz(record)}
          className="flex items-center gap-1 text-xs font-medium text-blue-700 border border-blue-600 hover:bg-blue-50 px-2.5 py-1 rounded-lg transition"
        >
          <RotateCcw className="w-3 h-3" /> Retake
        </button>
      );
    }
    return (
      <button
        onClick={() => openQuiz(record)}
        className="flex items-center gap-1 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-2.5 py-1 rounded-lg transition"
      >
        <Play className="w-3 h-3" /> Start Test
      </button>
    );
  }

  // ── render ───────────────────────────────────────────────────────────────

  return (
    <div className="p-5 md:p-8 space-y-6">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Pre-Tests &amp; Assessments</h1>
          <p className="text-sm text-slate-500 mt-0.5">Academic Year 2026 – 2027 · Sister Mary</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <button onClick={() => setViewMode('table')} title="Table view"
              className={`p-1.5 rounded-md transition ${viewMode === 'table' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}>
              <List className="w-4 h-4" />
            </button>
            <button onClick={() => setViewMode('grid')} title="Grid view"
              className={`p-1.5 rounded-md transition ${viewMode === 'grid' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400 hover:text-slate-600'}`}>
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition"
          >
            <Plus className="w-4 h-4" /> Schedule Pre-Test
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatusCard icon={ClipboardCheck} label="Total Scheduled" value={String(records.length)} variant="blue"  />
        <StatusCard icon={CheckCircle}    label="Cleared"          value={String(clearedCount)}  variant="green" />
        <StatusCard icon={AlertCircle}    label="Review Pending"   value={String(reviewCount)}   variant="amber" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {(['STUDENT', 'TEACHER'] as PreTestCategory[]).map(t => (
          <button key={t} onClick={() => { setTab(t); setClassFilter('All'); }}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition ${
              tab === t ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}>
            {t === 'STUDENT' ? 'Student Pre-Tests' : 'Teacher Assessments'}
          </button>
        ))}
      </div>

      {/* Category Filter Pills (Student tab only) */}
      {tab === 'STUDENT' && (
        <div className="flex flex-wrap gap-2">
          {CLASS_FILTER_OPTIONS.map(opt => (
            <button key={opt} onClick={() => setClassFilter(opt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                classFilter === opt
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
              }`}>
              {opt}
            </button>
          ))}
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-slate-400 py-8 text-sm">No records found.</p>
          )}
          {filtered.map(r => (
            <div key={r.id} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 hover:shadow-md transition flex flex-col">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${avatarColor(r.candidateName)}`}>
                  {r.candidateName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-800 truncate">{r.candidateName}</p>
                  <p className="text-xs text-slate-500 truncate">{r.applyingFor}</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>IQ Score</span>
                  <span className="font-medium">{r.iqScore}/100</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-500 ${iqBarColor(r.iqScore)}`} style={{ width: `${r.iqScore}%` }} />
                </div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className={`text-xs font-medium ${FITNESS_STYLES[r.fitnessStatus]}`}>{r.fitnessStatus}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${RESULT_STYLES[r.result]}`}>{r.result}</span>
              </div>
              <p className="text-xs text-slate-400">{r.scheduledDate}</p>
              <div className="pt-1 mt-auto">
                <ActionBtn record={r} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Candidate Name</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Applying For</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">IQ / Aptitude Score</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Fitness Test</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Result</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr><td colSpan={7} className="text-center text-slate-400 py-8 text-sm">No records found.</td></tr>
                )}
                {filtered.map(r => (
                  <tr key={r.id} className="border-b border-slate-50 hover:bg-blue-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${avatarColor(r.candidateName)}`}>
                          {r.candidateName.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-slate-800">{r.candidateName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{r.applyingFor}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-100 rounded-full h-1.5 max-w-[80px]">
                          <div className={`h-1.5 rounded-full transition-all duration-500 ${iqBarColor(r.iqScore)}`} style={{ width: `${r.iqScore}%` }} />
                        </div>
                        <span className="text-xs text-slate-600 font-medium">{r.iqScore}/100</span>
                      </div>
                    </td>
                    <td className={`px-4 py-3 text-xs font-medium ${FITNESS_STYLES[r.fitnessStatus]}`}>{r.fitnessStatus}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${RESULT_STYLES[r.result]}`}>{r.result}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">{r.scheduledDate}</td>
                    <td className="px-4 py-3">
                      <ActionBtn record={r} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Schedule Pre-Test Modal ── */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md space-y-4 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-800">Schedule Pre-Test</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 transition">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Candidate Name */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Candidate Name</p>
                <input
                  value={form.candidateName}
                  onChange={e => setForm(f => ({ ...f, candidateName: e.target.value }))}
                  placeholder="Full name"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              {/* Category */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Category</p>
                <div className="flex gap-2">
                  {(['STUDENT', 'TEACHER'] as PreTestCategory[]).map(c => (
                    <button key={c} onClick={() => handlePreTestCategoryChange(c)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition ${
                        form.category === c
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                      }`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Applying For */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Applying For</p>
                <input
                  value={form.applyingFor}
                  onChange={e => handleApplyingForChange(e.target.value)}
                  placeholder={form.category === 'STUDENT' ? 'e.g. Nursery, KG-1, Class 2' : 'e.g. Primary Math Teacher'}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              {/* Test Category */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Test Category</p>
                <select
                  value={form.testCategory}
                  onChange={e => setForm(f => ({ ...f, testCategory: e.target.value as TestCategory }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                >
                  <option value="NURSERY_KG">Nursery / KG (Visual Mode)</option>
                  <option value="PRIMARY">Primary — Class 1 to 5</option>
                  <option value="TEACHER">Teacher Aptitude</option>
                </select>
              </div>

              {/* Scheduled Date */}
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Scheduled Date</p>
                <input
                  type="date"
                  value={form.scheduledDate}
                  onChange={e => setForm(f => ({ ...f, scheduledDate: e.target.value }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              {/* Start Immediately checkbox */}
              <label className="flex items-center gap-2.5 cursor-pointer select-none py-1">
                <input
                  type="checkbox"
                  checked={form.startImmediately}
                  onChange={e => setForm(f => ({ ...f, startImmediately: e.target.checked }))}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-200 cursor-pointer"
                />
                <span className="text-sm font-medium text-slate-700">Start Test Immediately</span>
                <span className="text-xs text-slate-400">(launch quiz right after adding)</span>
              </label>

              {/* IQ Score + Fitness + Result — hidden when starting immediately */}
              {!form.startImmediately && (
                <>
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-1">IQ Score (0–100)</p>
                    <input
                      type="number" min={0} max={100}
                      value={form.iqScore}
                      onChange={e => setForm(f => ({ ...f, iqScore: e.target.value }))}
                      placeholder="e.g. 75"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-1">Fitness Status</p>
                      <select
                        value={form.fitnessStatus}
                        onChange={e => setForm(f => ({ ...f, fitnessStatus: e.target.value as FitnessStatus }))}
                        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                      >
                        <option value="Fit (Cleared)">Fit (Cleared)</option>
                        <option value="Needs Follow-up">Needs Follow-up</option>
                      </select>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500 mb-1">Result</p>
                      <select
                        value={form.result}
                        onChange={e => setForm(f => ({ ...f, result: e.target.value as PreTestResult }))}
                        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-200"
                      >
                        <option value="PASSED">PASSED</option>
                        <option value="REVIEW">REVIEW</option>
                        <option value="FAILED">FAILED</option>
                      </select>
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-2 pt-1">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2 border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAdd}
                disabled={!form.candidateName.trim() || !form.applyingFor.trim() || !form.scheduledDate}
                className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-sm font-semibold rounded-lg transition"
              >
                {form.startImmediately ? 'Add & Start Test →' : 'Add Record'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Quiz Modal ── */}
      {quizTarget && (
        <PreTestQuizModal
          candidateName={quizTarget.candidateName}
          initialCategory={quizTarget.testCategory ?? deriveTestCat(quizTarget.applyingFor, quizTarget.category)}
          onClose={() => setQuizTarget(null)}
          onSubmit={handleQuizComplete}
        />
      )}

      {/* ── Result Toast ── */}
      {resultToast && (
        <div className="fixed bottom-6 right-6 flex items-center gap-2 bg-blue-900 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg z-50">
          <CheckCircle className="w-4 h-4 text-green-300" /> Test saved — {resultToast}
        </div>
      )}
    </div>
  );
}
