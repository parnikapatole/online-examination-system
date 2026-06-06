/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BookOpen, Clock, AlertTriangle, ShieldCheck, Trophy, Sparkles, ChevronRight, GraduationCap, ArrowRight } from 'lucide-react';
import { Exam, Question, User, UserAttempt } from '../types';

interface HomeViewProps {
  exams: Exam[];
  questions: Question[];
  attempts: UserAttempt[];
  currentUser: User | null;
  setView: (v: string) => void;
  onSelectExam: (examId: string) => void;
}

export default function HomeView({ exams, questions, attempts, currentUser, setView, onSelectExam }: HomeViewProps) {
  // Compute analytics
  const totalStudents = new Set(attempts.map(a => a.userId)).size + 4; // base students + extra
  const totalQuestions = questions.length;
  const totalActiveExams = exams.length;
  const totalSubmissions = attempts.length;

  const quickStats = [
    { label: 'Active Curriculums', value: totalActiveExams, icon: BookOpen, color: 'text-indigo-400 bg-indigo-500/10' },
    { label: 'Comprehensive Questions', value: totalQuestions, icon: GraduationCap, color: 'text-emerald-400 bg-emerald-500/10' },
    { label: 'Evaluations Completed', value: totalSubmissions, icon: ShieldCheck, color: 'text-purple-400 bg-purple-500/10' },
    { label: 'Enrolled Academic Candidates', value: totalStudents, icon: Trophy, color: 'text-amber-400 bg-amber-500/10' },
  ];

  return (
    <div className="space-y-12 py-4">
      {/* HERO HERO SECTION */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-lg p-8 md:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-indigo-500/10 filter blur-[80px] -z-10 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-purple-500/10 filter blur-[80px] -z-10 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/25 border border-indigo-500/35 text-indigo-200 text-xs font-mono font-semibold shadow-md shadow-indigo-500/5">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-indigo-300" />
              <span>Next-Gen Examination Hub v2.1</span>
            </div>

            <h1 className="font-sans font-extrabold text-3xl md:text-5xl leading-tight text-white tracking-tight">
              Enterprise Online <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300">
                Evaluation Ecosystem
              </span>
            </h1>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl">
              Conduct academic assessments under strict, secure, and performant virtual telemetry. 
              Features precision count-down timers, dynamic analytical reports of student errors, leaderboards, and administrative design modules.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                id="cta-select-exam"
                onClick={() => {
                  const element = document.getElementById('examination-deck');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setView('quiz');
                  }
                }}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-95 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer"
              >
                Launch Assessments
                <ArrowRight className="w-4 h-4" />
              </button>

              {!currentUser && (
                <button
                  id="cta-enroll"
                  onClick={() => setView('auth')}
                  className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-bold text-sm px-6 py-3.5 rounded-xl border border-white/15 shadow-lg transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  Join as Candidate
                </button>
              )}
            </div>
          </div>

          {/* RIGHT HERO DECORATION */}
          <div className="lg:col-span-5 hidden lg:flex justify-center relative">
            <div className="w-72 h-72 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md rotate-6 p-6 shadow-xl relative group flex flex-col justify-between">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-purple-500/5 transition-opacity opacity-0 group-hover:opacity-100 rounded-3xl" />
              
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-300">TELEMETRY KEY</span>
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
              </div>

              <div className="space-y-3">
                <div className="h-2 w-16 bg-white/10 rounded" />
                <div className="h-4 w-40 bg-indigo-500/30 rounded animate-pulse" />
                <div className="h-2 w-32 bg-white/10 rounded" />
                <div className="h-2 w-20 bg-white/10 rounded" />
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Real-time Active</span>
                </div>
                <span className="font-mono text-[10px] text-cyan-400">Secure TLS</span>
              </div>
            </div>

            {/* A second slightly shifted background card to give depth */}
            <div className="absolute top-4 left-1/4 w-72 h-72 rounded-3xl border border-white/5 bg-white/3 backdrop-blur-sm -rotate-6 -z-10 shadow-lg" />
          </div>
        </div>
      </div>

      {/* QUICK SYSTEM STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="flex items-center justify-between p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl hover:bg-white/10 hover:border-white/15 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-medium tracking-wide text-slate-400 font-sans block">{stat.label}</span>
                <span className="text-2xl md:text-3xl font-extrabold text-white block tracking-tight">{stat.value}</span>
              </div>
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* COMPACT TERMS / EXAM PROTOCOL RULES */}
      <div className="p-6 rounded-2xl bg-amber-500/10 backdrop-blur-md border border-amber-500/20 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-lg shadow-amber-500/5">
        <div className="md:col-span-1 flex justify-center">
          <div className="p-3 bg-amber-500/15 rounded-xl border border-amber-500/20">
            <AlertTriangle className="w-6 h-6 text-amber-300 animate-bounce" />
          </div>
        </div>
        <div className="md:col-span-8 space-y-1">
          <h4 className="text-sm font-bold text-amber-300 font-sans">Mandatory Assessment Conduct & Anti-Cheat Protocols</h4>
          <p className="text-xs text-slate-350 leading-relaxed">
            All quizzes operate on zero-tolerance client telemetry bounds:
            Once triggered, closing or switching tabs, refreshing, or exiting the fullscreen panel registers the session attempt immediately. Keep a stable network connection.
          </p>
        </div>
        <div className="md:col-span-3 flex justify-end">
          <button 
            onClick={() => setView('leaderboard')}
            className="w-full md:w-auto text-center px-4 py-2.5 bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 font-semibold text-xs rounded-xl border border-amber-500/30 transition-all cursor-pointer"
          >
            Review Active Ranks
          </button>
        </div>
      </div>

      {/* AVAILABLE EXAMS */}
      <div id="examination-deck" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white font-sans">
              Available Standard Academic Evaluations
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Select an exam target below. Enrolled students can preview content and trigger active testing.
            </p>
          </div>
          <span className="text-xs text-slate-300 font-mono bg-white/5 border border-white/10 backdrop-blur-sm px-3 py-1 rounded-full shrink-0">
            Current Filter: All Topics ({exams.length})
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => {
            const examQuestionsCount = questions.filter(q => q.examId === exam.id).length;
            
            return (
              <div
                key={exam.id}
                className="group flex flex-col justify-between p-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-white/15 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-300 relative overflow-hidden"
              >
                {/* Glowing subtle hover indicator */}
                <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-gradient-to-b from-indigo-500 to-purple-500 transition-all duration-300" />
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/20 border border-indigo-500/30 px-2 py-0.5 rounded-md">
                      {exam.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-slate-450" />
                      <span>{exam.durationMinutes} minutes</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-indigo-300 transition-colors duration-200">
                      {exam.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {exam.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium font-mono">
                    {examQuestionsCount} Structured Questions
                  </span>

                  <button
                    id={`btn-exam-select-${exam.id}`}
                    onClick={() => onSelectExam(exam.id)}
                    className="flex items-center gap-1 font-bold text-indigo-300 hover:text-indigo-200 transition-colors bg-white/5 hover:bg-white/10 px-3.5 py-1.5 rounded-lg border border-white/10 group-hover:border-indigo-500/30 cursor-pointer"
                  >
                    Select Exam
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
