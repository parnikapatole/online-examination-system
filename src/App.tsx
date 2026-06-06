/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import ThreeDBackground from './components/ThreeDBackground';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import AuthView from './components/AuthView';
import QuizView from './components/QuizView';
import ResultView from './components/ResultView';
import LeaderboardView from './components/LeaderboardView';
import AdminDashboard from './components/AdminDashboard';

import { DEFAULT_EXAMS, DEFAULT_QUESTIONS, DEFAULT_MOCK_ATTEMPTS } from './questionsData';
import { User, Exam, Question, UserAttempt } from './types';
import { ShieldAlert, LogIn, ChevronRight, Sparkles } from 'lucide-react';

export default function App() {
  // PERSISTENCE STATE LOADERS
  const [exams, setExams] = useState<Exam[]>(() => {
    const saved = localStorage.getItem('edu_exams');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.length >= DEFAULT_EXAMS.length) {
        return parsed;
      }
    }
    return DEFAULT_EXAMS;
  });

  const [questions, setQuestions] = useState<Question[]>(() => {
    const saved = localStorage.getItem('edu_questions');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.length >= DEFAULT_QUESTIONS.length) {
        return parsed;
      }
    }
    return DEFAULT_QUESTIONS;
  });

  const [attempts, setAttempts] = useState<UserAttempt[]>(() => {
    const saved = localStorage.getItem('edu_attempts');
    return saved ? JSON.parse(saved) : DEFAULT_MOCK_ATTEMPTS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('edu_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Navigation states
  const [currentView, setCurrentView] = useState<string>('home'); // home | quiz | auth | leaderboard | admin | result
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
  const [lastAttempt, setLastAttempt] = useState<UserAttempt | null>(null);

  // Buffer state to hold selected exam if user triggers login gate halfway
  const [intendedExamId, setIntendedExamId] = useState<string | null>(null);

  // SAVE STATES TO LOCAL STORAGE ON MUTATION
  useEffect(() => {
    localStorage.setItem('edu_exams', JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem('edu_questions', JSON.stringify(questions));
  }, [questions]);

  useEffect(() => {
    localStorage.setItem('edu_attempts', JSON.stringify(attempts));
  }, [attempts]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('edu_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('edu_current_user');
    }
  }, [currentUser]);

  // LOGIN CALLBACKS
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (intendedExamId) {
      setActiveExamId(intendedExamId);
      setIntendedExamId(null);
      setCurrentView('quiz-active');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('home');
  };

  // EXAM PRE-SELECTION WITH SECURITY CHECK
  const handleSelectExam = (examId: string) => {
    if (!currentUser) {
      // Force registration or seamless temporary enrollment to avoid UI gating
      setIntendedExamId(examId);
      setCurrentView('auth');
      return;
    }
    setActiveExamId(examId);
    setCurrentView('quiz-active');
  };

  // QUIZ DISPATCH ENGINE
  const handleSubmitAttempt = (newAttempt: UserAttempt) => {
    const updatedAttempts = [newAttempt, ...attempts];
    setAttempts(updatedAttempts);
    setLastAttempt(newAttempt);
    setCurrentView('result');
    setActiveExamId(null);
  };

  const handleRetakeExam = (examId: string) => {
    setActiveExamId(examId);
    setCurrentView('quiz-active');
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col font-sans relative antialiased selection:bg-indigo-500 selection:text-white">
      {/* GLOWING SMOOTH 3D GRID BACKGROUND */}
      <ThreeDBackground />

      {/* CORE NAVBAR NAVIGATION */}
      <Navbar
        currentView={currentView}
        setView={setCurrentView}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* PRIMARY TRANSITION WORKSPACE */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8 md:py-12">
        {currentView === 'home' && (
          <HomeView
            exams={exams}
            questions={questions}
            attempts={attempts}
            currentUser={currentUser}
            setView={setCurrentView}
            onSelectExam={handleSelectExam}
          />
        )}

        {currentView === 'quiz' && (
          <div className="space-y-8 animate-fade-in">
            <div className="border-b border-white/[0.05] pb-4">
              <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Curriculum Library
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Trigger active examinations under official timer bounds. Select from computer science, web technologies, or systems design.
              </p>
            </div>

            <HomeView
              exams={exams}
              questions={questions}
              attempts={attempts}
              currentUser={currentUser}
              setView={setCurrentView}
              onSelectExam={handleSelectExam}
            />
          </div>
        )}

        {currentView === 'auth' && (
          <AuthView
            onLogin={handleLogin}
            currentUser={currentUser}
            setView={setCurrentView}
          />
        )}

        {currentView === 'quiz-active' && activeExamId && (
          <QuizView
            examId={activeExamId}
            exams={exams}
            questions={questions}
            currentUser={currentUser}
            onSubmitAttempt={handleSubmitAttempt}
            onCancel={() => {
              setActiveExamId(null);
              setCurrentView('home');
            }}
          />
        )}

        {currentView === 'result' && (
          lastAttempt ? (
            <ResultView
              attempt={lastAttempt}
              exams={exams}
              questions={questions}
              onRetake={handleRetakeExam}
              setView={setCurrentView}
            />
          ) : (
            <div className="text-center py-16 space-y-4">
              <ShieldAlert className="w-12 h-12 text-indigo-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">No active attempts recorded in this runtime.</h3>
              <button onClick={() => setCurrentView('home')} className="px-5 py-2 bg-indigo-600 text-slate-100 rounded-xl text-xs font-semibold">
                Go back Home
              </button>
            </div>
          )
        )}

        {currentView === 'leaderboard' && (
          <LeaderboardView
            attempts={attempts}
            exams={exams}
          />
        )}

        {currentView === 'admin' && (
          <AdminDashboard
            exams={exams}
            questions={questions}
            attempts={attempts}
            onUpdateQuestions={setQuestions}
            onUpdateExams={setExams}
            onUpdateAttempts={setAttempts}
            currentUser={currentUser}
            setView={setCurrentView}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="w-full bg-[#070b15]/40 border-t border-white/[0.05] py-6 text-center text-xs text-slate-500 font-mono mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>EduSphere Academic Assessment Portal • 2026</span>
          <span className="flex items-center gap-1.5 text-[10px] text-slate-600">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            Clearance Protocol TLS v1.3 • Web Security Grade A+
          </span>
        </div>
      </footer>
    </div>
  );
}
