'use client';

import { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, Circle } from 'lucide-react';
import { HOMEWORK_ENTRIES } from '../../lib/dummyData';
import type { HomeworkEntry } from '../../lib/types';

const SUBJECT_COLORS: Record<string, string> = {
  Maths:   'bg-blue-100 text-blue-700',
  English: 'bg-green-100 text-green-700',
  EVS:     'bg-yellow-100 text-yellow-700',
  Hindi:   'bg-orange-100 text-orange-700',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function HomeworkPage() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [allEntries, setAllEntries] = useState<HomeworkEntry[]>(HOMEWORK_ENTRIES);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const stored = JSON.parse(localStorage.getItem('teacher_homework') ?? '[]') as HomeworkEntry[];
      if (stored.length > 0) {
        const existing = new Set(HOMEWORK_ENTRIES.map(h => h.id));
        const newOnes  = stored.filter(h => !existing.has(h.id));
        setAllEntries([...newOnes, ...HOMEWORK_ENTRIES]);
      }
    } catch { /* ignore */ }
  }, []);

  function toggle(id: string) {
    setDone(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const pending   = allEntries.filter(h => !done.has(h.id));
  const completed = allEntries.filter(h =>  done.has(h.id));

  return (
    <div className="p-5 md:p-8 max-w-3xl mx-auto space-y-6">

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-indigo-700" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-800">Homework & Diary</h1>
          <p className="text-xs text-slate-400">
            {pending.length} pending · {completed.length} done · By Miss Priya Nair
          </p>
        </div>
      </div>

      {/* Pending */}
      {pending.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending</p>
          {pending.map(hw => (
            <button key={hw.id} onClick={() => toggle(hw.id)}
              className="w-full text-left bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3 hover:border-indigo-300 hover:bg-indigo-50 transition">
              <Circle className="w-5 h-5 text-slate-300 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${SUBJECT_COLORS[hw.subject] ?? 'bg-slate-100 text-slate-600'}`}>
                    {hw.subject}
                  </span>
                  <span className="text-xs text-slate-400">Due: {formatDate(hw.dueDate)}</span>
                </div>
                <p className="text-sm text-slate-700">{hw.description}</p>
                <p className="text-xs text-slate-400 mt-1">{hw.teacherName}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Completed */}
      {completed.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Completed</p>
          {completed.map(hw => (
            <button key={hw.id} onClick={() => toggle(hw.id)}
              className="w-full text-left bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-start gap-3 opacity-60 hover:opacity-80 transition">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${SUBJECT_COLORS[hw.subject] ?? 'bg-slate-100 text-slate-600'}`}>
                    {hw.subject}
                  </span>
                  <span className="text-xs text-slate-400">Due: {formatDate(hw.dueDate)}</span>
                </div>
                <p className="text-sm text-slate-500 line-through">{hw.description}</p>
                <p className="text-xs text-slate-400 mt-1">{hw.teacherName}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {allEntries.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No homework assigned today.</p>
        </div>
      )}
    </div>
  );
}
