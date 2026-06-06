/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Exam, Question, UserAttempt } from '../types';
import { ThumbsUp, Calendar, Clock, RotateCcw, ArrowRight, CheckCircle, XCircle, Award, Lightbulb, BookOpen } from 'lucide-react';

interface ResultViewProps {
  attempt: UserAttempt;
  exams: Exam[];
  questions: Question[];
  onRetake: (examId: string) => void;
  setView: (view: string) => void;
}

export default function ResultView({ attempt, exams, questions, onRetake, setView }: ResultViewProps) {
  const examQuestions = questions.filter(q => q.examId === attempt.examId);
  const exam = exams.find(e => e.id === attempt.examId);

  // Compute breakdown by topic tags
  const tagMetrics: Record<string, { total: number; correct: number }> = {};
  examQuestions.forEach(q => {
    const isCorrect = attempt.answers[q.id] === q.correctOptionIndex;
    q.tags.forEach(tag => {
      if (!tagMetrics[tag]) {
        tagMetrics[tag] = { total: 0, correct: 0 };
      }
      tagMetrics[tag].total++;
      if (isCorrect) {
        tagMetrics[tag].correct++;
      }
    });
  });

  const durationMinutes = Math.floor(attempt.timeSpentSeconds / 60);
  const durationSeconds = attempt.timeSpentSeconds % 60;

  // Grade categorization
  let scoreTheme = {
    bg: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-100 bg-white/5 backdrop-blur-md',
    dial: 'border-emerald-500 text-emerald-400',
    badge: 'bg-emerald-500/20 text-emerald-300',
    title: 'Certified Master of Content',
    desc: 'Spectacular result! You cleared with absolute honors. All system benchmarks passed completely.',
  };

  if (attempt.score < 80 && attempt.score >= 50) {
    scoreTheme = {
      bg: 'from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-100 bg-white/5 backdrop-blur-md',
      dial: 'border-amber-500 text-amber-400',
      badge: 'bg-amber-500/20 text-amber-300',
      title: 'Satisfactory Performance',
      desc: 'Adequate domain control. Good structural concepts, but review the explanations to optimize edge cases.',
    };
  } else if (attempt.score < 50) {
    scoreTheme = {
      bg: 'from-rose-500/20 to-pink-500/20 border-rose-500/30 text-rose-100 bg-white/5 backdrop-blur-md',
      dial: 'border-rose-500 text-rose-400',
      badge: 'bg-rose-500/20 text-rose-300',
      title: 'Evaluation Revision Recommended',
      desc: 'Target score thresholds not cleared. We strongly advise inspecting the solution bank below to fill blanks.',
    };
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      
      {/* SCORE HEADER HERO CARD */}
      <div className={`rounded-3xl border bg-gradient-to-br ${scoreTheme.bg} p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-indigo-500/[0.03] filter blur-[60px] pointer-events-none" />

        <div className="space-y-4 max-w-lg text-center md:text-left font-sans">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-slate-300 font-bold">
            <Award className="w-3.5 h-3.5 text-indigo-400" />
            <span>EXAM COMPLETED DISPATCH</span>
          </div>

          <div className="space-y-1.5 font-sans">
            <h2 className="text-2xl font-extrabold text-white tracking-tight leading-tight uppercase font-sans">
              {scoreTheme.title}
            </h2>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              {scoreTheme.desc}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start text-xs text-slate-400 font-mono font-semibold">
            <span className="flex items-center gap-1.5 bg-black/35 px-3 py-1.5 rounded-lg border border-white/10 shadow-inner">
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{new Date(attempt.createdAt).toLocaleDateString()}</span>
            </span>
            <span className="flex items-center gap-1.5 bg-black/35 px-3 py-1.5 rounded-lg border border-white/10 shadow-inner">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              <span>{durationMinutes}m {durationSeconds}s taken</span>
            </span>
          </div>
        </div>

        {/* ACCURACY CIRCLE */}
        <div className="flex flex-col items-center shrink-0">
          <div className={`w-32 h-32 rounded-full border-[8px] flex flex-col items-center justify-center relative bg-black/40 shadow-inner ${scoreTheme.dial}`}>
            <span className="text-3xl font-extrabold tracking-tight font-mono text-white">{attempt.score}%</span>
            <span className="text-[10px] text-slate-450 font-bold uppercase tracking-wider block">ACCURACY</span>
          </div>
          <span className="text-xs text-slate-400 font-mono mt-3 font-semibold">
            {attempt.correctAnswers} of {attempt.totalQuestions} Correct
          </span>
        </div>
      </div>

      {/* QUICK METRICS & TOPIC BREAKDOWN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* STATS BREAKDOWN */}
        <div className="md:col-span-4 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl space-y-6 shadow-xl">
          <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-indigo-400 border-b border-white/10 pb-2">
            Assessment Analytics
          </h3>

          <div className="space-y-4 font-sans">
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs text-slate-400 font-medium">Target Module</span>
              <span className="text-xs font-bold text-white max-w-[150px] truncate">{attempt.examTitle}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs text-slate-400 font-medium">Enrollment Name</span>
              <span className="text-xs font-bold text-slate-205">{attempt.userName}</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs text-slate-400 font-medium">Total Quiz Questions</span>
              <span className="text-xs font-bold text-slate-205">{attempt.totalQuestions} Units</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs text-slate-400 font-medium">Flagged Queries</span>
              <span className="text-xs font-bold text-amber-400">{attempt.flaggedQuestionIds.length} Mark(s)</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-3 font-sans">
            <button
              id="btn-quiz-retake"
              onClick={() => onRetake(attempt.examId)}
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-95 text-white rounded-xl text-xs font-extrabold uppercase tracking-widest hover:-translate-y-0.5 active:scale-98 transition-all shadow-lg shadow-indigo-500/20 cursor-pointer flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Assessment
            </button>
            <button
              id="btn-quiz-back"
              onClick={() => setView('quiz')}
              className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer font-bold"
            >
              Browse Other Exams
              <ArrowRight className="w-4 h-4 text-indigo-400" />
            </button>
          </div>
        </div>

        {/* TOPIC MATRICES */}
        <div className="md:col-span-8 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl space-y-6 shadow-xl">
          <div className="space-y-1 font-sans">
            <h3 className="text-xs font-bold uppercase tracking-wider font-mono text-indigo-400">
              Topic Tag Competencies
            </h3>
            <p className="text-[11px] text-slate-400">
              Granular inspection of score weight across custom computer science subjects
            </p>
          </div>

          <div className="space-y-4 pt-2 font-sans">
            {Object.entries(tagMetrics).map(([tag, metrics], idx) => {
              const accuracy = Math.round((metrics.correct / metrics.total) * 100);
              
              // Colors based on performance
              let barColor = 'bg-rose-500';
              let textStatus = 'text-rose-400';
              if (accuracy >= 80) {
                barColor = 'bg-emerald-500';
                textStatus = 'text-emerald-400';
              } else if (accuracy >= 50) {
                barColor = 'bg-amber-500';
                textStatus = 'text-amber-400';
              }

              return (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      {tag}
                    </span>
                    <span className={`font-mono text-[11px] font-bold ${textStatus}`}>
                      {metrics.correct}/{metrics.total} Correct ({accuracy}%)
                    </span>
                  </div>

                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden shadow-inner">
                    <div className={`h-full ${barColor} transition-all duration-300`} style={{ width: `${accuracy}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CORE SOLUTIONS REVIEW KEY */}
      <div className="space-y-6 font-sans">
        <div className="border-b border-white/10 pb-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            Assessment Solution Key & Explanations
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Review detailed solutions for all questions compiled during this session attempt.
          </p>
        </div>

        <div className="space-y-6">
          {examQuestions.map((q, qIdx) => {
            const selectedIdx = attempt.answers[q.id];
            const isCorrect = selectedIdx === q.correctOptionIndex;
            const optionCount = q.options.length;

            return (
              <div
                key={q.id}
                className={`p-6 rounded-2xl bg-white/5 backdrop-blur-sm border transition-all ${isCorrect ? 'border-emerald-500/20 hover:border-emerald-500/40 shadow-emerald-500/[0.02]' : 'border-rose-500/20 hover:border-rose-500/40 shadow-rose-500/[0.02]'}`}
              >
                {/* Header status */}
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 font-sans">
                    <span className="font-mono text-xs font-bold text-indigo-300">
                      QUESTION {(qIdx + 1).toString().padStart(2, '0')}
                    </span>
                    <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${q.difficulty === 'hard' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/35' : q.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/35' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35'}`}>
                      {q.difficulty}
                    </span>
                  </div>

                  {selectedIdx === undefined ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                      <XCircle className="w-4 h-4 text-slate-505" />
                      UNATTEMPTED OUT-OF-TIME
                    </span>
                  ) : isCorrect ? (
                    <span className="inline-flex items-center gap-1.5 text-xs text-emerald-450 font-semibold font-mono bg-emerald-500/10 px-2.5 py-0.5 rounded">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      ACCURATE MATCH
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-rose-450 font-semibold font-mono bg-rose-500/10 px-2.5 py-0.5 rounded">
                      <XCircle className="w-4 h-4 text-rose-550" />
                      ERRONEOUS EXAM ENTRY
                    </span>
                  )}
                </div>

                {/* Question title */}
                <h4 className="text-sm font-bold text-slate-200 py-4 leading-relaxed">
                  {q.questionText}
                </h4>

                {/* Option breakdowns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-4">
                  {q.options.map((option, optIdx) => {
                    const isSelected = selectedIdx === optIdx;
                    const isRight = optIdx === q.correctOptionIndex;

                    let borderStyle = 'border-white/10 bg-white/5 text-slate-400';
                    if (isRight) {
                      borderStyle = 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300 font-semibold';
                    } else if (isSelected) {
                      borderStyle = 'border-rose-500/35 bg-rose-500/15 text-rose-300 font-semibold';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-4 ${borderStyle}`}
                      >
                        <div className="flex items-start gap-2.5 font-sans">
                          <span className={`w-5 h-5 rounded flex items-center justify-center font-mono font-bold shrink-0 text-[10px] ${isRight ? 'bg-emerald-500 text-slate-900 shadow' : isSelected ? 'bg-rose-500 text-slate-900 shadow' : 'bg-white/10 text-slate-350'}`}>
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span className="leading-relaxed">{option}</span>
                        </div>

                        {isRight ? (
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : isSelected ? (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                {/* Deep explanations panel */}
                <div className="mt-2 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-indigo-300 font-bold uppercase font-mono">
                    <Lightbulb className="w-4 h-4 text-amber-400 inline" />
                    <span>Educational Explanation & Theory</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pl-5 font-sans">
                    {q.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
