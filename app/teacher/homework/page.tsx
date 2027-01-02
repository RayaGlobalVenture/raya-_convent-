'use client';

import { useState } from 'react';
import { BookOpen, Send, Star } from 'lucide-react';
import { CLASS_1A_STUDENTS, HOMEWORK_ENTRIES } from '../../lib/dummyData';
import type { HomeworkEntry, LittleStepsLog } from '../../lib/types';

const SUBJECTS = ['Maths', 'English', 'EVS', 'Hindi', 'Art', 'PE'];

const SUBJECT_COLORS: Record<string, string> = {
  Maths: 'bg-blue-100 text-blue-700', English: 'bg-green-100 text-green-700',
  EVS: 'bg-yellow-100 text-yellow-700', Hindi: 'bg-orange-100 text-orange-700',
  Art: 'bg-pink-100 text-pink-700', PE: 'bg-purple-100 text-purple-700',
};

type Tab = 'homework' | 'diary';

export default function TeacherHomeworkPage() {
  const [tab, setTab]           = useState<Tab>('homework');

  // Homework form
  const [hwSubject, setHwSubject]       = useState('Maths');
  const [hwDesc, setHwDesc]             = useState('');
  const [hwDue, setHwDue]               = useState('');
  const [homeworkList, setHomeworkList] = useState<HomeworkEntry[]>(HOMEWORK_ENTRIES);

  // Diary form
  const [diaryStudent, setDiaryStudent] = useState('all');
  const [diaryTitle, setDiaryTitle]     = useState('');
  const [diaryDesc, setDiaryDesc]       = useState('');
  const [diaryPoints, setDiaryPoints]   = useState(0);
  const [diaryLogs, setDiaryLogs]       = useState<LittleStepsLog[]>([]);

  function submitHomework(e: React.FormEvent) {
    e.preventDefault();
    const entry: HomeworkEntry = {
      id:           `hw-${Date.now()}`,
      subject:      hwSubject,
      description:  hwDesc,
      teacherName:  'Miss Priya Nair',
      assignedDate: new Date().toISOString().slice(0, 10),
      dueDate:      hwDue,
    };
    const updated = [entry, ...homeworkList];
    setHomeworkList(updated);
    // Persist so parent homework page can merge
    if (typeof window !== 'undefined') {
      localStorage.setItem('teacher_homework', JSON.stringify(updated));
    }
    setHwDesc(''); setHwDue('');
  }

  function submitDiary(e: React.FormEvent) {
    e.preventDefault();
    const studentId = diaryStudent === 'all' ? 'stu-01' : diaryStudent;
    const log: LittleStepsLog = {
      id:                 `ls-${Date.now()}`,
      studentId,
      time:               new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      tagTitle:           diaryTitle,
      description:        diaryDesc,
      housePointsAwarded: diaryPoints,
    };
    setDiaryLogs(prev => [log, ...prev]);
    setDiaryTitle(''); setDiaryDesc(''); setDiaryPoints(0);
  }

  return (
    <div className="p-5 md:p-8 max-w-3xl mx-auto space-y-6">

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-indigo-700" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-800">Homework & Diary</h1>
          <p className="text-xs text-slate-400">Post assignments and Little Steps diary notes</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {(['homework', 'diary'] as Tab[]).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition capitalize ${
              tab === t ? 'bg-white shadow text-slate-800' : 'text-slate-500 hover:text-slate-700'
            }`}>
            {t === 'homework' ? 'Post Homework' : 'Diary Note'}
          </button>
        ))}
      </div>

      {/* Homework form */}
      {tab === 'homework' && (
        <form onSubmit={submitHomework} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Subject</label>
              <select value={hwSubject} onChange={e => setHwSubject(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none">
                {SUBJECTS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Due Date <span className="text-red-500">*</span></label>
              <input type="date" required value={hwDue} onChange={e => setHwDue(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Description <span className="text-red-500">*</span></label>
            <textarea required rows={3} value={hwDesc} onChange={e => setHwDesc(e.target.value)}
              placeholder="e.g. Page 14, Q1–Q6…"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none resize-none" />
          </div>
          <button type="submit"
            className="flex items-center gap-2 bg-blue-950 hover:bg-blue-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition">
            <Send className="w-4 h-4" /> Post Homework
          </button>
        </form>
      )}

      {/* Diary note form */}
      {tab === 'diary' && (
        <form onSubmit={submitDiary} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Student</label>
              <select value={diaryStudent} onChange={e => setDiaryStudent(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none">
                <option value="all">Whole Class</option>
                {CLASS_1A_STUDENTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">House Points</label>
              <input type="number" min={0} max={10} value={diaryPoints} onChange={e => setDiaryPoints(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Tag Title <span className="text-red-500">*</span></label>
            <input required value={diaryTitle} onChange={e => setDiaryTitle(e.target.value)}
              placeholder="e.g. Morning Assembly, Neat Handwriting…"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Description <span className="text-red-500">*</span></label>
            <textarea required rows={2} value={diaryDesc} onChange={e => setDiaryDesc(e.target.value)}
              placeholder="What happened?"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none resize-none" />
          </div>
          <button type="submit"
            className="flex items-center gap-2 bg-blue-950 hover:bg-blue-900 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition">
            <Send className="w-4 h-4" /> Post Diary Note
          </button>
        </form>
      )}

      {/* Recent homework */}
      {tab === 'homework' && homeworkList.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Recent Homework</p>
          {homeworkList.slice(0, 8).map(hw => (
            <div key={hw.id} className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-start gap-3">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 mt-0.5 ${SUBJECT_COLORS[hw.subject] ?? 'bg-slate-100 text-slate-600'}`}>
                {hw.subject}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-700">{hw.description}</p>
                <p className="text-xs text-slate-400 mt-0.5">Due: {new Date(hw.dueDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recent diary logs */}
      {tab === 'diary' && diaryLogs.length > 0 && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Posted Today</p>
          {diaryLogs.map(log => (
            <div key={log.id} className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-start gap-3">
              {log.housePointsAwarded > 0 && (
                <Star className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800">{log.tagTitle}</p>
                <p className="text-xs text-slate-500">{log.description}</p>
                <p className="text-xs text-slate-400 mt-0.5">{log.time}</p>
              </div>
              {log.housePointsAwarded > 0 && (
                <span className="text-xs font-bold text-amber-700 flex-shrink-0">+{log.housePointsAwarded}pts</span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
