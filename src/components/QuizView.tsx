/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Exam, Question, User, UserAttempt } from '../types';
import { Clock, Flag, ChevronLeft, ChevronRight, CheckSquare, AlertTriangle, Play, HelpCircle, FileText, Ban } from 'lucide-react';

interface QuizViewProps {
  examId: string;
  exams: Exam[];
  questions: Question[];
  currentUser: User | null;
  onSubmitAttempt: (attempt: UserAttempt) => void;
  onCancel: () => void;
}

export default function QuizView({ examId, exams, questions, currentUser, onSubmitAttempt, onCancel }: QuizViewProps) {
  const currentExam = exams.find(e => e.id === examId);
  const examQuestions = questions.filter(q => q.examId === examId);

  // Fallback if no exam or no questions
  if (!currentExam || examQuestions.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-12 space-y-4">
        <Ban className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold text-white">Assessment Blank</h2>
        <p className="text-slate-400 text-sm">This examination is empty or has not been configured in the secure proctor system yet.</p>
        <button onClick={onCancel} className="px-5 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold">
          Return to Deck
        </button>
      </div>
    );
  }

  // Quiz states
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);

  // Time left in seconds
  const [timeLeft, setTimeLeft] = useState(currentExam.durationMinutes * 60);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Track if user was warned about exiting focus
  const [focusWarnings, setFocusWarnings] = useState(0);

  // Timer run effect
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          // Auto submit!
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Simulated browser split/focus watch
  useEffect(() => {
    const handleBlur = () => {
      setFocusWarnings(w => w + 1);
    };
    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, []);

  const activeQuestion = examQuestions[currentIdx];

  const handleSelectOption = (qId: string, optionIdx: number) => {
    setAnswers(prev => ({
      ...prev,
      [qId]: optionIdx,
    }));
  };

  const clearAnswer = (qId: string) => {
    setAnswers(prev => {
      const copy = { ...prev };
      delete copy[qId];
      return copy;
    });
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds(prev => 
      prev.includes(qId) ? prev.filter(id => id !== qId) : [...prev, qId]
    );
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const handleAutoSubmit = () => {
    triggerSubmit(true);
  };

  const triggerSubmit = (wasAuto = false) => {
    if (timerRef.current) clearInterval(timerRef.current);

    // Calculate score
    let correctCount = 0;
    examQuestions.forEach(q => {
      if (answers[q.id] === q.correctOptionIndex) {
        correctCount++;
      }
    });

    const percentScore = Math.round((correctCount / examQuestions.length) * 100);
    const timeSpent = (currentExam.durationMinutes * 60) - timeLeft;

    // Compile secure user submission
    const attempt: UserAttempt = {
      id: `attempt-${Math.floor(Math.random() * 100000)}`,
      userId: currentUser?.id || 'anonymous-id',
      userName: currentUser?.name || 'Anonymous Learner',
      examId: currentExam.id,
      examTitle: currentExam.title,
      score: percentScore,
      totalQuestions: examQuestions.length,
      correctAnswers: correctCount,
      timeSpentSeconds: timeSpent,
      answers: answers,
      flaggedQuestionIds: flaggedIds,
      createdAt: new Date().toISOString(),
    };

    onSubmitAttempt(attempt);
  };

  // Status check for index board
  const getQuestionStatus = (idx: number) => {
    const q = examQuestions[idx];
    const isCurrent = idx === currentIdx;
    const isAnswered = answers[q.id] !== undefined;
    const isFlagged = flaggedIds.includes(q.id);

    if (isCurrent) return 'ring-2 ring-indigo-400 scale-105 z-10 bg-white/15 text-white border border-white/30';
    if (isFlagged) return 'bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-sm';
    if (isAnswered) return 'bg-indigo-500/30 text-indigo-200 border border-indigo-500/40 backdrop-blur-sm';
    return 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10 hover:text-white backdrop-blur-sm';
  };

  const answeredPercent = Math.round((Object.keys(answers).length / examQuestions.length) * 100);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pt-2 select-none">
      {/* HEADER BAR WITH PROGRESS */}
      <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div>
          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-indigo-300 bg-indigo-500/25 border border-indigo-500/35 px-2.5 py-0.5 rounded-md">Security-Monitored Assessment</span>
          <h2 className="text-xl font-bold text-white mt-2 font-sans">{currentExam.title}</h2>
        </div>

        <div className="flex items-center gap-6">
          {/* Answered meter */}
          <div className="hidden sm:block text-right">
            <span className="text-[10px] text-slate-400 block font-mono">Completion Gauge</span>
            <span className="font-bold text-slate-200 text-sm">
              {Object.keys(answers).length} of {examQuestions.length} Checked
            </span>
            <div className="w-28 h-1.5 bg-white/10 rounded-full mt-1 overflow-hidden">
              <div className="bg-indigo-400 h-full transition-all duration-300" style={{ width: `${answeredPercent}%` }} />
            </div>
          </div>

          {/* COUNTDOWN TIMER RING */}
          <div className={`p-3.5 rounded-2xl border flex items-center gap-3 transition-colors backdrop-blur-sm ${timeLeft < 60 ? 'bg-rose-500/20 border-rose-500/30 text-rose-300' : 'bg-white/5 border-white/10 text-slate-300'}`}>
            <Clock className={`w-5 h-5 ${timeLeft < 60 ? 'animate-spin text-rose-400' : 'text-indigo-300'}`} />
            <div>
              <span className="text-[9px] font-mono tracking-wider block uppercase opacity-70">TELEMETRY TIME REMAINING</span>
              <span className={`text-xl font-mono font-bold tracking-tight block ${timeLeft < 60 ? 'animate-pulse text-rose-300' : 'text-white'}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {focusWarnings > 0 && (
        <div className="bg-rose-500/20 backdrop-blur-sm border border-rose-500/30 text-rose-200 text-xs px-4 py-3 rounded-2xl flex items-center gap-2 shadow-lg">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>
            <strong>Tab focus warning:</strong> The client logged {focusWarnings} focal shift window triggers during this session. Stay on the tab to guarantee score certification.
          </span>
        </div>
      )}

      {/* CORE WORK AREA CONTROLLERS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COMPONENT: MAIN BOARD */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-white/10 space-y-6 shadow-2xl relative overflow-hidden">
            
            {/* Question Heading */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-indigo-500/25 text-indigo-300 rounded-full text-xs font-bold border border-indigo-500/35">
                  Question {currentIdx + 1} of {examQuestions.length}
                </span>

                <div className="flex items-center gap-1.5">
                  <span className={`text-[10px] uppercase tracking-wider font-bold font-mono px-2 py-0.5 rounded border ${activeQuestion.difficulty === 'hard' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : activeQuestion.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-300 border-amber-500/20' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/25'}`}>
                    {activeQuestion.difficulty}
                  </span>
                  {activeQuestion.tags.map((tag, idx) => (
                    <span key={idx} className="text-[9px] font-mono text-slate-400 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <h2 className="text-xl md:text-2xl font-semibold text-slate-100 leading-relaxed font-sans mt-2">
                {activeQuestion.questionText}
              </h2>
            </div>

            {/* Answer choice cards - Matches designer options schema */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 pt-2">
              {activeQuestion.options.map((option, idx) => {
                const isChecked = answers[activeQuestion.id] === idx;
                
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(activeQuestion.id, idx)}
                    className={`w-full text-left p-6 rounded-2xl border text-sm transition-all focus:outline-none flex items-center justify-between group cursor-pointer ${
                      isChecked 
                        ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-200 shadow-lg shadow-indigo-500/10' 
                        : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300 hover:text-white active:scale-[0.98]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 rounded-lg font-bold font-mono text-xs flex items-center justify-center shrink-0 border transition-all ${
                        isChecked 
                          ? 'bg-indigo-500 border-indigo-400 text-white shadow-md' 
                          : 'bg-white/10 border-white/10 text-slate-400 group-hover:bg-indigo-500 group-hover:border-indigo-400 group-hover:text-white'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className="leading-relaxed font-medium">{option}</span>
                    </div>

                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all shrink-0 ${
                      isChecked ? 'border-indigo-400 bg-indigo-500' : 'border-white/25'
                    }`}>
                      {isChecked && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Actions panel */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-8 border-t border-white/10">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleFlag(activeQuestion.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold border transition-all ${flaggedIds.includes(activeQuestion.id) ? 'bg-amber-500/20 border-amber-500/45 text-amber-300' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-amber-300'}`}
                >
                  <Flag className={`w-3.5 h-3.5 ${flaggedIds.includes(activeQuestion.id) ? 'fill-amber-400 text-amber-400' : ''}`} />
                  <span>Flag for Review</span>
                </button>

                {answers[activeQuestion.id] !== undefined && (
                  <button
                    onClick={() => clearAnswer(activeQuestion.id)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-all font-sans"
                  >
                    Clear Choice
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 disabled:opacity-20 transition-all cursor-pointer"
                >
                  Previous
                </button>

                <button
                  onClick={() => setCurrentIdx(prev => Math.min(examQuestions.length - 1, prev + 1))}
                  disabled={currentIdx === examQuestions.length - 1}
                  className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 disabled:opacity-20 transition-all cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-indigo-400" />
              Progress auto-cached in local memory.
            </span>
            <button
              onClick={() => {
                if (confirm('Exit examination? Active telemetry states will be discarded!')) {
                  onCancel();
                }
              }}
              className="text-rose-400 hover:text-rose-300 hover:underline cursor-pointer"
            >
              Forgo Session
            </button>
          </div>
        </div>

        {/* RIGHT COMPONENT: NAVIGATION GRID */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Question Navigation Drawer */}
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 space-y-6 shadow-xl">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider">Evaluation Index</h3>
              <p className="text-[11px] text-slate-400 font-sans">Quickly toggle or flag question coordinates</p>
            </div>

            {/* Grid layout of questions */}
            <div className="grid grid-cols-5 gap-2.5">
              {examQuestions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono text-xs font-bold transition-all cursor-pointer ${getQuestionStatus(idx)}`}
                >
                  {(idx + 1).toString().padStart(2, '0')}
                </button>
              ))}
            </div>

            {/* Quick Map Legend */}
            <div className="border-t border-white/10 pt-4 grid grid-cols-2 gap-3 text-[10px] text-slate-400 font-mono">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-white/5 border border-white/10 rounded block" />
                <span>Unattempted</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-indigo-500/30 border border-indigo-500/40 rounded block" />
                <span>Attempted</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-amber-500/20 border border-amber-500/30 rounded block" />
                <span>Bookmarks</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 border-2 border-indigo-400 rounded block" />
                <span>Active Target</span>
              </div>
            </div>
          </div>

          {/* Secure Submission Card */}
          <div className="p-6 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-indigo-300 flex items-center gap-1.5 font-sans">
                <FileText className="w-4 h-4" />
                Conclude Evaluation
              </h4>
              <p className="text-xs text-slate-350 leading-normal font-sans">
                Finish review of answered queries and dispatch scores back to the educational records.
              </p>
            </div>

            <button
              id="btn-quiz-submit"
              onClick={() => setShowConfirm(true)}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            >
              Submit Standard Exam
            </button>
          </div>
        </div>
      </div>

      {/* CONFIRMATION SUBMISSION DIALOG */}
      <AnimatePresence>
        {showConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0f1d]/90 backdrop-blur-sm transition-all duration-300 animate-fade-in">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-8 max-w-md w-full space-y-6 text-center shadow-2xl relative"
            >
              <div className="w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 mx-auto">
                <HelpCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white leading-tight">Submit Answers Now?</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  You have recorded answers for <strong className="text-indigo-400">{Object.keys(answers).length} of {examQuestions.length}</strong> questions. Once dispatched, files undergo immediate automated static compilation and grades cannot be modified.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="py-3 bg-white/5 hover:bg-white/10 text-slate-350 font-bold text-xs rounded-xl border border-white/10 transition-all cursor-pointer"
                >
                  Continue Evaluating
                </button>
                <button
                  id="btn-confirm-submit"
                  onClick={() => {
                    setShowConfirm(false);
                    triggerSubmit();
                  }}
                  className="py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-95 text-white font-bold text-xs uppercase tracking-wide rounded-xl shadow-lg shadow-indigo-500/20 transition-all cursor-pointer active:scale-95"
                >
                  Confirm dispatch
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
