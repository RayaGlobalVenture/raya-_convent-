'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, CheckCircle, Award } from 'lucide-react';
import { PRE_TEST_QUESTIONS } from '../lib/dummyData';
import type { TestCategory, PreTestResult } from '../lib/types';

const CATEGORY_LABELS: Record<TestCategory, string> = {
  NURSERY_KG: 'Nursery / KG',
  PRIMARY:    'Primary (Class 1–5)',
  TEACHER:    'Teacher',
};

const RESULT_CONFIG: Record<PreTestResult, { badge: string; label: string }> = {
  PASSED: { badge: 'bg-green-100 text-green-700 border border-green-200', label: 'PASSED' },
  REVIEW: { badge: 'bg-amber-100 text-amber-700 border border-amber-200', label: 'REVIEW' },
  FAILED: { badge: 'bg-red-100 text-red-700 border border-red-200',       label: 'FAILED' },
};

interface Props {
  candidateName: string;
  initialCategory: TestCategory;
  onClose: () => void;
  onSubmit: (score: number, result: PreTestResult) => void;
}

export default function PreTestQuizModal({ candidateName, initialCategory, onClose, onSubmit }: Props) {
  const [category, setCategory]       = useState<TestCategory>(initialCategory);
  const [currentIdx, setCurrentIdx]   = useState(0);
  const [answers, setAnswers]         = useState<(number | null)[]>(() => Array(PRE_TEST_QUESTIONS[initialCategory].length).fill(null));
  const [submitted, setSubmitted]     = useState(false);
  const [finalScore, setFinalScore]   = useState(0);
  const [finalResult, setFinalResult] = useState<PreTestResult>('REVIEW');

  const questions    = PRE_TEST_QUESTIONS[category];
  const isNurseryKG  = category === 'NURSERY_KG';
  const currentQ     = questions[currentIdx];
  const isLast       = currentIdx === questions.length - 1;
  const isFirst      = currentIdx === 0;
  const answeredCount = answers.filter(a => a !== null).length;

  function handleCategoryChange(newCat: TestCategory) {
    setCategory(newCat);
    setCurrentIdx(0);
    setAnswers(Array(PRE_TEST_QUESTIONS[newCat].length).fill(null));
    setSubmitted(false);
  }

  function handleSelect(optionIdx: number) {
    if (submitted) return;
    setAnswers(prev => {
      const next = [...prev];
      next[currentIdx] = optionIdx;
      return next;
    });
  }

  function handleSubmit() {
    const correct = questions.filter((q, i) => answers[i] === q.correctIndex).length;
    const score   = Math.round((correct / questions.length) * 100);
    const result: PreTestResult = score >= 75 ? 'PASSED' : score >= 50 ? 'REVIEW' : 'FAILED';
    setFinalScore(score);
    setFinalResult(result);
    setSubmitted(true);
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col overflow-hidden max-h-[90vh]">

        {/* Navy header */}
        <div className="bg-blue-900 text-white px-5 py-4 flex items-start justify-between gap-3 flex-shrink-0">
          <div className="min-w-0">
            <p className="text-xs font-medium text-blue-200">Category-Wise Pre-IQ Test</p>
            <h2 className="text-base font-bold truncate">{candidateName}</h2>
          </div>
          <button onClick={onClose} className="text-blue-200 hover:text-white transition mt-0.5 flex-shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sub-header: category dropdown + progress */}
        <div className="border-b border-slate-100 px-5 py-3 space-y-2 flex-shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-medium text-slate-500">Category:</label>
            <select
              value={category}
              onChange={e => handleCategoryChange(e.target.value as TestCategory)}
              disabled={submitted}
              className="border border-slate-200 rounded-lg px-2 py-1 text-xs font-medium text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:opacity-60"
            >
              {(Object.keys(CATEGORY_LABELS) as TestCategory[]).map(c => (
                <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
              ))}
            </select>
            {isNurseryKG && (
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                👩‍🏫 Assisted / Examiner Mode
              </span>
            )}
          </div>
          {!submitted && (
            <>
              <div className="flex justify-between text-xs text-slate-400">
                <span>Question {currentIdx + 1} of {questions.length}</span>
                <span>{answeredCount} answered</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-900 rounded-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>
            </>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {submitted ? (
            /* ── Result Summary ── */
            <div className="space-y-5 text-center py-2">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${RESULT_CONFIG[finalResult].badge}`}>
                <Award className="w-4 h-4" />
                {RESULT_CONFIG[finalResult].label}
              </div>
              <div>
                <p className="text-5xl font-black text-blue-900">{finalScore}</p>
                <p className="text-xs text-slate-400 mt-1">IQ / Aptitude Score (out of 100)</p>
              </div>
              <p className="text-sm text-slate-600">
                {candidateName} answered{' '}
                <span className="font-bold text-slate-800">
                  {questions.filter((q, i) => answers[i] === q.correctIndex).length} of {questions.length}
                </span>{' '}
                questions correctly.
              </p>

              {/* Answer review */}
              <div className="text-left space-y-2 mt-1">
                {questions.map((q, i) => {
                  const correct = answers[i] === q.correctIndex;
                  return (
                    <div key={q.id} className={`p-3 rounded-xl border text-xs ${correct ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                      <p className="font-medium text-slate-700 mb-1">{i + 1}. {q.question}</p>
                      <p className={correct ? 'text-green-700' : 'text-red-600'}>
                        Your answer: {answers[i] !== null ? q.options[answers[i] as number].text : 'Not answered'}
                      </p>
                      {!correct && (
                        <p className="text-green-700 mt-0.5">Correct: {q.options[q.correctIndex].text}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* ── Quiz ── */
            <div className="space-y-4">
              <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                {currentQ.skill}
              </span>

              <p className={`font-semibold text-slate-800 leading-relaxed ${isNurseryKG ? 'text-xl' : 'text-base'}`}>
                {currentQ.question}
              </p>

              {isNurseryKG ? (
                /* 2×2 large cards for Nursery/KG assisted mode */
                <div className="grid grid-cols-2 gap-3">
                  {currentQ.options.map((opt, idx) => (
                    <button
                      key={opt.label}
                      onClick={() => handleSelect(idx)}
                      className={`p-5 rounded-xl border-2 text-center transition-all ${
                        answers[currentIdx] === idx
                          ? 'border-blue-900 bg-blue-900 text-white shadow-md'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                      }`}
                    >
                      <span className="block text-xs font-bold mb-2 opacity-60">{opt.label}</span>
                      <span className="text-2xl font-bold">{opt.text}</span>
                    </button>
                  ))}
                </div>
              ) : (
                /* List options for Primary / Teacher */
                <div className="space-y-2">
                  {currentQ.options.map((opt, idx) => (
                    <button
                      key={opt.label}
                      onClick={() => handleSelect(idx)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                        answers[currentIdx] === idx
                          ? 'border-blue-900 bg-blue-900/5 ring-1 ring-blue-900'
                          : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/50'
                      }`}
                    >
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition ${
                        answers[currentIdx] === idx ? 'bg-blue-900 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {opt.label}
                      </span>
                      <span className={`text-sm ${answers[currentIdx] === idx ? 'text-blue-900 font-medium' : 'text-slate-700'}`}>
                        {opt.text}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 px-5 py-3 flex gap-2 flex-shrink-0">
          {submitted ? (
            <button
              onClick={() => onSubmit(finalScore, finalResult)}
              className="flex-1 py-2.5 bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg transition flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" /> Save Result &amp; Close
            </button>
          ) : (
            <>
              <button
                onClick={() => setCurrentIdx(i => i - 1)}
                disabled={isFirst}
                className="flex items-center gap-1 px-4 py-2.5 border border-slate-200 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-50 disabled:opacity-40 transition"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <div className="flex-1" />
              {isLast ? (
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-1 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition"
                >
                  Submit Test
                </button>
              ) : (
                <button
                  onClick={() => setCurrentIdx(i => i + 1)}
                  className="flex items-center gap-1 px-4 py-2.5 bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg transition"
                >
                  Next Question <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
