/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Exam, Question, UserAttempt, User, Difficulty } from '../types';
import { DEFAULT_QUESTIONS, DEFAULT_EXAMS, DEFAULT_MOCK_ATTEMPTS } from '../questionsData';
import { ShieldCheck, Plus, Trash2, Edit, Save, RefreshCw, Layers, Database, FileText, CheckCircle, AlertOctagon, HelpCircle, X, Terminal, ChevronDown, Search } from 'lucide-react';

interface AdminDashboardProps {
  exams: Exam[];
  questions: Question[];
  attempts: UserAttempt[];
  onUpdateQuestions: (qs: Question[]) => void;
  onUpdateExams: (es: Exam[]) => void;
  onUpdateAttempts: (atts: UserAttempt[]) => void;
  currentUser: User | null;
  setView: (view: string) => void;
}

export default function AdminDashboard({
  exams,
  questions,
  attempts,
  onUpdateQuestions,
  onUpdateExams,
  onUpdateAttempts,
  currentUser,
  setView
}: AdminDashboardProps) {

  // Security Gate
  const isAdmin = currentUser?.role === 'admin';

  // State managers
  const [activeTab, setActiveTab] = useState<'overview' | 'questions' | 'students'>('overview');
  const [selectedExamId, setSelectedExamId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Editing Question State
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [showUpsertModal, setShowUpsertModal] = useState(false);

  // Form States for adding/editing questions
  const [formExamId, setFormExamId] = useState('web-dev');
  const [formText, setFormText] = useState('');
  const [formOptions, setFormOptions] = useState<string[]>(['', '', '', '']);
  const [formCorrectIndex, setFormCorrectIndex] = useState<number>(0);
  const [formExplanation, setFormExplanation] = useState('');
  const [formTags, setFormTags] = useState('');
  const [formDifficulty, setFormDifficulty] = useState<Difficulty>('medium');

  // Success message state
  const [notif, setNotif] = useState('');

  // Statistics Computations
  const stats = useMemo(() => {
    const totalExams = exams.length;
    const totalQCount = questions.length;
    const totalAttempts = attempts.length;
    
    let sumScore = 0;
    attempts.forEach(a => sumScore += a.score);
    const avgScore = totalAttempts > 0 ? Math.round(sumScore / totalAttempts) : 0;

    return { totalExams, totalQCount, totalAttempts, avgScore };
  }, [exams, questions, attempts]);

  // Restricted Access Screen
  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto text-center p-8 md:p-10 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl space-y-6 my-12 animate-scale-up">
        <div className="w-16 h-16 bg-rose-500/15 border border-rose-500/25 text-rose-400 rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-rose-500/15">
          <AlertOctagon className="w-8 h-8 text-rose-400 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-snug font-sans">Secure Clearance Required</h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto font-sans">
            You are currently unsigned or authorized under a standard student node credential. Secure administration coordinates require role permissions.
          </p>
        </div>

        <div className="p-4 bg-black/40 border border-white/10 rounded-2xl text-[11px] text-rose-300 font-mono text-left space-y-1.5 leading-relaxed shadow-inner shadow-black/20">
          <span className="font-bold uppercase tracking-wider block text-rose-400">Bypass Instructions:</span>
          <span>1. Click the "Sign In / Enroll" button in the upper right.</span>
          <span>2. Down in the right panel, select "Admin Proctor" to instantly inherit key access.</span>
        </div>

        <button
          onClick={() => setView('auth')}
          className="px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 hover:opacity-95 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:-translate-y-0.5 cursor-pointer shadow-rose-500/20 active:scale-95"
        >
          Transfer to Gate / Sign In
        </button>
      </div>
    );
  }

  // Pre-fill fields for editing or creation
  const handleOpenUpsert = (q: Question | null = null) => {
    if (q) {
      setEditingQuestion(q);
      setFormExamId(q.examId);
      setFormText(q.questionText);
      setFormOptions([...q.options]);
      setFormCorrectIndex(q.correctOptionIndex);
      setFormExplanation(q.explanation);
      setFormTags(q.tags.join(', '));
      setFormDifficulty(q.difficulty);
    } else {
      setEditingQuestion(null);
      setFormExamId(exams[0]?.id || 'web-dev');
      setFormText('');
      setFormOptions(['', '', '', '']);
      setFormCorrectIndex(0);
      setFormExplanation('');
      setFormTags('');
      setFormDifficulty('medium');
    }
    setShowUpsertModal(true);
  };

  // Submit Upsert Question Form
  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formText.trim()) return;
    if (formOptions.some(opt => !opt.trim())) {
      alert('Please fill out all option parameters.');
      return;
    }

    const questionTags = formTags
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const targetQuestion: Question = {
      id: editingQuestion?.id || `custom-q-${Math.floor(Math.random() * 100000)}`,
      examId: formExamId,
      questionText: formText,
      options: formOptions,
      correctOptionIndex: formCorrectIndex,
      explanation: formExplanation,
      tags: questionTags.length > 0 ? questionTags : ['Database'],
      difficulty: formDifficulty,
    };

    let updatedList: Question[] = [];
    if (editingQuestion) {
      // Edit mode
      updatedList = questions.map(q => q.id === editingQuestion.id ? targetQuestion : q);
      showNotification('Question coordinates updated successfully!');
    } else {
      // Add mode
      updatedList = [targetQuestion, ...questions];
      showNotification('New question injected successfully!');
    }

    onUpdateQuestions(updatedList);
    setShowUpsertModal(false);
  };

  // Delete Question
  const handleDeleteQuestion = (qId: string) => {
    if (confirm('Permanently wipe this question from core database arrays? Students attempting this active curriculum will skip this ID.')) {
      const remaining = questions.filter(q => q.id !== qId);
      onUpdateQuestions(remaining);
      showNotification('Question evicted from ledger.');
    }
  };

  // Reset/Seed Database To Default Factory Configurations
  const handleResetDatabase = () => {
    if (confirm('Wipe current modifications and seed database with standard exams, mock questions, and historical attempts?')) {
      onUpdateExams(DEFAULT_EXAMS);
      onUpdateQuestions(DEFAULT_QUESTIONS);
      onUpdateAttempts(DEFAULT_MOCK_ATTEMPTS);
      showNotification('System databases reset to default profiles.');
    }
  };

  const showNotification = (msg: string) => {
    setNotif(msg);
    setTimeout(() => setNotif(''), 2500);
  };

  // Filter questions for display
  const filteredQuestions = questions.filter(q => {
    const matchExam = selectedExamId === 'all' || q.examId === selectedExamId;
    const matchSearch = q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        q.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchExam && matchSearch;
  });

  return (
    <div className="space-y-8 py-4">
      
      {/* SECURE HEADER PANEL */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-400 flex items-center justify-center">
            <ShieldCheck className="w-5.5 h-5.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white font-sans tracking-tight">Security Operation Control</h2>
              <span className="text-[9px] font-mono font-bold bg-rose-500/25 text-rose-300 border border-rose-500/35 px-1.5 py-0.5 rounded uppercase">ROOT</span>
            </div>
            <p className="text-xs text-slate-400">Manage curriculum question banks and active student files</p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleResetDatabase}
            className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-indigo-200 bg-white/5 border border-white/10 hover:border-indigo-500/30 px-4 py-2.5 rounded-xl transition-all font-bold cursor-pointer backdrop-blur-sm"
          >
            <RefreshCw className="w-4 h-4 text-slate-400 animate-spin-slow" />
            Seed / Factory Reset
          </button>

          <button
            onClick={() => handleOpenUpsert()}
            className="flex items-center gap-1.5 text-xs text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-95 px-4 py-2.5 rounded-xl transition-all font-bold cursor-pointer shadow-lg shadow-indigo-500/20 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Inject Question
          </button>
        </div>
      </div>

      {notif && (
        <div className="p-3 bg-emerald-500/15 border border-emerald-500/20 rounded-xl text-emerald-400 font-semibold text-xs text-center flex items-center justify-center gap-2 animate-scale-up">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          <span>{notif}</span>
        </div>
      )}

      {/* CORE STATS TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Exams Loaded', value: stats.totalExams, icon: Layers, color: 'text-indigo-400 bg-indigo-500/15 border-indigo-500/25' },
          { label: 'Compiled Questions', value: stats.totalQCount, icon: Database, color: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/25' },
          { label: 'Candidate Attempts', value: stats.totalAttempts, icon: FileText, color: 'text-purple-400 bg-purple-500/15 border-purple-500/25' },
          { label: 'Aggregate Score Ratio', value: `${stats.avgScore}%`, icon: ShieldCheck, color: 'text-rose-400 bg-rose-500/15 border-rose-500/25' },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-between shadow-xl hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="space-y-1">
                <span className="text-[11px] text-slate-400 block font-sans tracking-wide">{item.label}</span>
                <span className="text-xl md:text-2xl font-extrabold text-white block tracking-tight">{item.value}</span>
              </div>
              <div className={`p-2.5 rounded-xl border ${item.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* CONTROL SWITCH TABS */}
      <div className="flex bg-white/5 backdrop-blur-md border border-white/10 p-1.5 rounded-2xl shadow-inner shadow-black/20">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${activeTab === 'overview' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
        >
          Operation Terminal
        </button>
        <button
          onClick={() => setActiveTab('questions')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${activeTab === 'questions' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
        >
          Question Bank Manager
        </button>
        <button
          onClick={() => setActiveTab('students')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${activeTab === 'students' ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
        >
          Compiled Attempts database
        </button>
      </div>

      {/* CONTENT DECISION */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* SECURE TERMINAL STATS */}
          <div className="lg:col-span-7 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl space-y-4 shadow-xl">
            <h3 className="text-xs font-bold text-indigo-300 uppercase font-mono tracking-widest flex items-center gap-1.5 border-b border-white/10 pb-2">
              <Terminal className="w-4 h-4" />
              Operations System Log
            </h3>

            <div className="font-mono text-[11px] text-slate-300 space-y-2 bg-black/50 border border-white/10 p-4 rounded-xl shadow-inner shadow-black/40">
              <p className="text-emerald-400">{"$ bin/telemetry --verify --status"}</p>
              <p className="text-slate-500">{"[2026-06-06 07:17:15] PORT 3000 Active, TLS/SSL bounds online."}</p>
              <p className="text-slate-500">{`[2026-06-06 07:20:00] SQL Mock Engine loaded ${questions.length} question nodes.`}</p>
              <p className="text-slate-400">{`[2026-06-06 07:21:00] Syncing telemetry results for Alice, Devon, Clara, Marcus.`}</p>
              <p className="text-emerald-500">{"✓ System operational: 0 memory leaks flagged."}</p>
            </div>

            <div className="space-y-2 font-sans text-xs">
              <h4 className="text-xs font-bold text-slate-300">Administrative Capabilities:</h4>
              <p className="text-slate-450 leading-relaxed">
                As administrative clearance, you maintain direct, absolute custody of the standard curiculums. Modify parameters inside the "Question Bank Manager" or wipe databases using the seed controllers to inspect original mock properties.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl space-y-4 flex flex-col justify-between shadow-xl">
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-indigo-300 uppercase font-mono tracking-widest border-b border-white/10 pb-2">
                Active Assessment Curriculums
              </h3>
              <p className="text-xs text-slate-400 leading-normal font-sans">
                Check active curricula listings and their loaded components inside the system.
              </p>
            </div>

            <div className="space-y-2.5">
              {exams.map(ex => {
                const qCount = questions.filter(q => q.examId === ex.id).length;
                return (
                  <div key={ex.id} className="flex items-center justify-between p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs backdrop-blur-sm hover:bg-white/10 transition-colors duration-200">
                    <div>
                      <span className="font-bold text-white block">{ex.title}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{ex.category}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 font-mono text-[10px]">
                      {qCount} unit(s)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'questions' && (
        <div className="space-y-4">
          
          {/* SEARCH & SELECT SECTION */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search queries by keywords or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 focus:border-indigo-400 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-200 outline-none transition-all placeholder:text-slate-500"
              />
            </div>

            <select
              value={selectedExamId}
              onChange={(e) => setSelectedExamId(e.target.value)}
              className="w-full sm:w-56 bg-white/5 border border-white/10 text-slate-300 text-xs p-3 rounded-xl outline-none cursor-pointer focus:border-indigo-400 transition-all font-medium"
            >
              <option value="all" className="bg-[#12182b]">Display All Exams</option>
              {exams.map(ex => (
                <option key={ex.id} value={ex.id} className="bg-[#12182b]">{ex.title}</option>
              ))}
            </select>
          </div>

          {/* QUESTIONS LIST */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-4 bg-white/5 border-b border-white/10 text-[10px] uppercase font-mono text-slate-400 tracking-wider font-bold">
              Ledger Units ({filteredQuestions.length})
            </div>

            {filteredQuestions.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs font-sans">
                No matching question sets recorded. Select another filter or click "Inject Question" to expand database tables.
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {filteredQuestions.map((q) => {
                  const targetExam = exams.find(e => e.id === q.examId);
                  
                  return (
                    <div key={q.id} className="p-5 flex flex-col md:flex-row md:items-start justify-between gap-4 hover:bg-white/5 transition-all">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${q.difficulty === 'hard' ? 'bg-rose-500/20 text-rose-300 border-rose-500/10' : q.difficulty === 'medium' ? 'bg-amber-500/20 text-amber-300 border-amber-500/10' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/10'}`}>
                            {q.difficulty}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            Exam: {targetExam?.title || 'Unknown Module'}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-slate-100 leading-relaxed font-sans">
                          {q.questionText}
                        </h4>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {q.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="text-[9px] font-mono text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded border border-indigo-500/25">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                        <button
                          onClick={() => handleOpenUpsert(q)}
                          className="p-2 bg-white/5 hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-200 border border-white/5 hover:border-indigo-550/30 rounded-lg transition-all cursor-pointer"
                          title="Edit question coordinates"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteQuestion(q.id)}
                          className="p-2 bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 border border-white/5 hover:border-rose-550/30 rounded-lg transition-all cursor-pointer"
                          title="Erase question ID"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 bg-white/5 border-b border-white/10 text-[10px] uppercase font-mono text-slate-400 tracking-wider font-bold flex items-center justify-between">
            <span>SUBMISSIONS INDEX</span>
            <button
              onClick={() => {
                if (confirm('Clear ALL attempts logs? Ranks on the leaderboard will reset completely!')) {
                  onUpdateAttempts([]);
                  showNotification('All attempt logs truncated.');
                }
              }}
              className="text-rose-300 hover:text-rose-200 px-2.5 py-1 rounded-lg font-mono text-[10px] lowercase bg-rose-500/20 border border-rose-500/30 transition-all cursor-pointer"
            >
              Truncate Ledgers
            </button>
          </div>

          {attempts.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No historical student submissions registered. Complete quizzes as a Student to generate analytical files.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-[10px] uppercase font-mono text-slate-400 tracking-wider">
                    <th className="py-3.5 px-6">ID Code</th>
                    <th className="py-3.5 px-4">Candidate Name</th>
                    <th className="py-3.5 px-4">Module Target</th>
                    <th className="py-3.5 px-4 text-center">Score Ratio</th>
                    <th className="py-3.5 px-4 text-center">Duration</th>
                    <th className="py-3.5 px-6 text-right">Erase Record</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 font-sans">
                  {attempts.map((att) => (
                    <tr key={att.id} className="hover:bg-white/5 transition-colors duration-250">
                      <td className="py-3.5 px-6 text-slate-500 font-mono text-[10px]">
                        #{att.id.slice(0, 10)}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-200">
                        {att.userName}
                      </td>
                      <td className="py-3.5 px-4 text-slate-350">
                        {att.examTitle}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-bold">
                        <span className={`${att.score >= 80 ? 'text-cyan-400' : 'text-slate-300'}`}>
                          {att.score}%
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center text-slate-400 font-mono">
                        {Math.floor(att.timeSpentSeconds / 60)}m {att.timeSpentSeconds % 60}s
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <button
                          onClick={() => {
                            if (confirm('Erase this exact attempt? This removes cumulative scores from the leaderboards.')) {
                              onUpdateAttempts(attempts.filter(a => a.id !== att.id));
                              showNotification('Submission removed.');
                            }
                          }}
                          className="text-rose-400 hover:text-rose-350 p-2 rounded-lg bg-white/5 border border-white/5 hover:border-rose-500/20 md:inline-flex cursor-pointer transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* UPSERT (CREATE/EDIT) MODAL PANEL */}
      <AnimatePresence>
        {showUpsertModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#12182b]/85 border border-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 max-w-2xl w-full space-y-6 shadow-2xl overflow-y-auto my-8 max-h-[90vh]"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-indigo-300" />
                  <h3 className="text-base font-bold text-white font-sans">
                    {editingQuestion ? 'Edit Question Record' : 'Incorporate Question Spec'}
                  </h3>
                </div>
                <button
                  onClick={() => setShowUpsertModal(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveQuestion} className="space-y-4 font-sans">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase">Exam Target Curriculum</label>
                    <select
                      value={formExamId}
                      onChange={(e) => setFormExamId(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-slate-200 text-xs p-3.5 rounded-xl outline-none focus:border-indigo-400 focus:bg-[#12182b] transition-all cursor-pointer font-medium"
                    >
                      {exams.map(ex => (
                        <option key={ex.id} value={ex.id} className="bg-[#12182b]">{ex.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase">Difficulty Setting</label>
                    <select
                      value={formDifficulty}
                      onChange={(e) => setFormDifficulty(e.target.value as Difficulty)}
                      className="w-full bg-white/5 border border-white/10 text-slate-200 text-xs p-3.5 rounded-xl outline-none focus:border-indigo-400 focus:bg-[#12182b] transition-all cursor-pointer font-medium"
                    >
                      <option value="easy" className="bg-[#12182b]">Easy</option>
                      <option value="medium" className="bg-[#12182b]">Medium</option>
                      <option value="hard" className="bg-[#12182b]">Hard</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase">Question Main Text</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Enter the core text for this examination question..."
                    value={formText}
                    onChange={(e) => setFormText(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs text-white outline-none focus:border-indigo-400 focus:bg-[#12182b] transition-all"
                  />
                </div>

                {/* Option text blocks */}
                <div className="space-y-3">
                  <label className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase block pb-1">Response Options Configuration</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {formOptions.map((opt, idx) => (
                      <div key={idx} className="space-y-1">
                        <label className="text-[9px] font-mono text-slate-500">Option {String.fromCharCode(65 + idx)}</label>
                        <input
                          type="text"
                          required
                          placeholder={`Specify Option ${String.fromCharCode(65 + idx)}`}
                          value={opt}
                          onChange={(e) => {
                            const copy = [...formOptions];
                            copy[idx] = e.target.value;
                            setFormOptions(copy);
                          }}
                          className="w-full bg-white/5 border border-white/10 text-slate-200 p-3 rounded-xl text-xs outline-none focus:border-indigo-400 focus:bg-[#12182b] transition-all"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase">CORRECT ANSWER VALUE</label>
                    <select
                      value={formCorrectIndex}
                      onChange={(e) => setFormCorrectIndex(Number(e.target.value))}
                      className="w-full bg-white/5 border border-white/10 text-slate-200 text-xs p-3.5 rounded-xl outline-none focus:border-indigo-400 focus:bg-[#12182b] transition-all cursor-pointer font-medium"
                    >
                      <option value={0} className="bg-[#12182b]">Option A</option>
                      <option value={1} className="bg-[#12182b]">Option B</option>
                      <option value={2} className="bg-[#12182b]">Option C</option>
                      <option value={3} className="bg-[#12182b]">Option D</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase">Subject Tags (Comma Separated)</label>
                    <input
                      type="text"
                      placeholder="React Hooks, Performance, Databases"
                      value={formTags}
                      onChange={(e) => setFormTags(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 text-slate-200 p-3.5 rounded-xl text-xs outline-none focus:border-indigo-400 focus:bg-[#12182b] transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono tracking-wider font-bold text-slate-500 uppercase">Dynamic Solution Explanation (Shown in review)</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Provide academic reasoning explaining why the correct options are accurate and other indices fail..."
                    value={formExplanation}
                    onChange={(e) => setFormExplanation(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3.5 text-xs text-white outline-none focus:border-indigo-400 focus:bg-[#12182b] transition-all"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowUpsertModal(false)}
                    className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-slate-400 rounded-xl text-xs font-bold border border-white/10 cursor-pointer transition-colors"
                  >
                    Discard Changes
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-500/20 hover:opacity-95 active:scale-95 transition-all"
                  >
                    <Save className="w-4 h-4" />
                    Save question
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
