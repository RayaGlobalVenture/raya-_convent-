'use client';

import { useState } from 'react';
import { ClipboardCheck, Download } from 'lucide-react';
import { CLASS_1A_STUDENTS } from '../../lib/dummyData';

const SUBJECTS = ['Maths', 'English', 'EVS', 'Hindi'];

type MarksGrid = Record<string, Record<string, string>>;

const initMarks = (): MarksGrid =>
  Object.fromEntries(CLASS_1A_STUDENTS.map(s => [s.id, Object.fromEntries(SUBJECTS.map(sub => [sub, '']))]));

export default function MarksPage() {
  const [marks, setMarks] = useState<MarksGrid>(initMarks);

  function setMark(studentId: string, subject: string, value: string) {
    setMarks(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], [subject]: value },
    }));
  }

  function downloadCSV() {
    const header = ['Roll No', 'Student Name', ...SUBJECTS].join(',');
    const rows = CLASS_1A_STUDENTS.map(s =>
      [s.rollNo, `"${s.name}"`, ...SUBJECTS.map(sub => marks[s.id]?.[sub] ?? '')].join(',')
    );
    const csv = [header, ...rows].join('\n');
    const a   = document.createElement('a');
    a.href    = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
    a.download = 'class-marks.csv';
    a.click();
  }

  return (
    <div className="p-5 md:p-8 max-w-4xl mx-auto space-y-6">

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
            <ClipboardCheck className="w-5 h-5 text-purple-700" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800">Marks & Exams</h1>
            <p className="text-xs text-slate-400">Class 1-A · Term 1 Assessment</p>
          </div>
        </div>
        <button onClick={downloadCSV}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition">
          <Download className="w-4 h-4" /> Download CSV
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase w-8">#</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Student</th>
              {SUBJECTS.map(sub => (
                <th key={sub} className="text-center px-3 py-3 text-xs font-semibold text-slate-500 uppercase w-24">{sub}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CLASS_1A_STUDENTS.map((s, i) => (
              <tr key={s.id} className={`border-b border-slate-100 last:border-0 ${i % 2 === 0 ? '' : 'bg-slate-50/50'}`}>
                <td className="px-4 py-2.5 text-xs text-slate-400">{String(s.rollNo).padStart(2, '0')}</td>
                <td className="px-4 py-2.5 font-medium text-slate-800">{s.name}</td>
                {SUBJECTS.map(sub => (
                  <td key={sub} className="px-3 py-2">
                    <input
                      type="number" min={0} max={100}
                      value={marks[s.id]?.[sub] ?? ''}
                      onChange={e => setMark(s.id, sub, e.target.value)}
                      placeholder="—"
                      className="w-full text-center px-2 py-1 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-slate-400 text-center">Marks are out of 100. Click Download CSV to export.</p>
    </div>
  );
}
