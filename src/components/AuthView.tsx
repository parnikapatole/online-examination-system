/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Role } from '../types';
import { Lock, Mail, User as UserIcon, ShieldAlert, CheckCircle, GraduationCap, ArrowRight } from 'lucide-react';

interface AuthViewProps {
  onLogin: (user: User) => void;
  currentUser: User | null;
  setView: (v: string) => void;
}

export default function AuthView({ onLogin, currentUser, setView }: AuthViewProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('student');
  const [successMsg, setSuccessMsg] = useState('');

  const [localError, setLocalError] = useState('');

  // Demoware Quick Selection Accounts
  const demoUsers = [
    { name: 'Alice Student', email: 'alice@exam.edu', role: 'student' as Role, desc: 'Student profile. View results, take exams, browse leaderboards.' },
    { name: 'Admin Proctor', email: 'admin@exam.edu', role: 'admin' as Role, desc: 'Administrator. Manage question banks, inspect candidate rosters, seed data.' },
  ];

  const handleDemoClick = (demo: typeof demoUsers[0]) => {
    const freshUser: User = {
      id: demo.role === 'admin' ? 'admin-01' : 'st-01',
      name: demo.name,
      email: demo.email,
      role: demo.role,
      joinedAt: new Date().toISOString(),
    };
    onLogin(freshUser);
    setSuccessMsg(`Welcome authorized ${demo.role}! Re-routing...`);
    setTimeout(() => {
      setSuccessMsg('');
      setView('home');
    }, 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (!email) {
      setLocalError('Please input a valid email address.');
      return;
    }
    if (!isLogin && !name) {
      setLocalError('Please enter your full enrollment name.');
      return;
    }

    const mockId = role === 'admin' ? `admin-${Math.floor(Math.random() * 1000)}` : `student-${Math.floor(Math.random() * 1000)}`;
    const authName = isLogin ? (email.startsWith('admin') ? 'Administrator' : 'Academic Candidate') : name;

    const authenticatedUser: User = {
      id: mockId,
      name: authName,
      email: email,
      role: email.toLowerCase().includes('admin') ? 'admin' : role, // smart override if email contains admin
      joinedAt: new Date().toISOString(),
    };

    onLogin(authenticatedUser);
    setSuccessMsg(`Account established. Certified as ${authenticatedUser.role === 'admin' ? 'Administrator' : 'Student'}!`);
    setTimeout(() => {
      setSuccessMsg('');
      setView('home');
    }, 1200);
  };

  if (currentUser) {
    return (
      <div className="max-w-md mx-auto text-center py-12 space-y-6">
        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mx-auto border border-emerald-500/20">
          <CheckCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">Already Logged In</h2>
          <p className="text-slate-400 text-sm">
            You are enrolled as <span className="text-indigo-400 font-semibold">{currentUser.name}</span> ({currentUser.role}).
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setView('home')}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5"
          >
            Go to Home
          </button>
          <button
            onClick={() => setView('quiz')}
            className="px-6 py-2 bg-white/[0.04] text-slate-300 rounded-xl text-sm hover:bg-white/[0.08] transition-all"
          >
            Browse Exams
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* LEFT COLUMN: FORM */}
      <div className="lg:col-span-7 bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 flex flex-col justify-between space-y-6 shadow-xl">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-sans text-white tracking-tight">Onboard Candidate Engine</h2>
              <p className="text-xs text-slate-400 font-sans">Enter qualifications to evaluate skills</p>
            </div>
          </div>

          {/* Form Switch tabs */}
          <div className="flex bg-white/5 border border-white/10 p-1.5 rounded-2xl shadow-inner shadow-black/20">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${isLogin ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${!isLogin ? 'bg-indigo-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'}`}
            >
              Register Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 font-sans">
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono uppercase tracking-wide text-slate-400 block pb-1">Full Candidate Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Alice Vance"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/5 focus:bg-white/10 border border-white/10 focus:border-indigo-400 rounded-xl pl-10 pr-4 py-3.5 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-600"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wide text-slate-400 block pb-1">Academic Email Node</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="alice@exam.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 focus:bg-white/10 border border-white/10 focus:border-indigo-400 rounded-xl pl-10 pr-4 py-3.5 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wide text-slate-400 block pb-1">Security Credentials (Simulated)</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                <input
                   type="password"
                   required
                   placeholder="••••••••••••"
                   className="w-full bg-white/5 focus:bg-white/10 border border-white/10 focus:border-indigo-400 rounded-xl pl-10 pr-4 py-3.5 text-sm text-slate-100 outline-none transition-all placeholder:text-slate-600"
                />
              </div>
            </div>

            {/* Role switch only when registering */}
            {!isLogin && (
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-mono uppercase tracking-wide text-slate-400 block">Candidate Identity Clearance</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={`p-4 rounded-2xl border text-left text-xs transition-all cursor-pointer flex flex-col gap-1.5 shadow-md ${role === 'student' ? 'border-indigo-500 bg-indigo-500/15' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                  >
                    <span className="font-bold text-white">Student Role</span>
                    <span className="text-[10px] text-slate-400 leading-normal">Take and review standard academic exam catalogs.</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole('admin')}
                    className={`p-4 rounded-2xl border text-left text-xs transition-all cursor-pointer flex flex-col gap-1.5 shadow-md ${role === 'admin' ? 'border-rose-500 bg-rose-500/15' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                  >
                    <span className="font-bold text-white text-rose-300">Admin Role</span>
                    <span className="text-[10px] text-slate-400 leading-normal">Control questions, view analytics, and inspect logs.</span>
                  </button>
                </div>
              </div>
            )}

            {localError && (
              <p className="text-rose-400 text-xs font-semibold pl-1 bg-rose-500/10 p-3 rounded-xl border border-rose-500/15">
                {localError}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-95 text-white font-extrabold tracking-wider uppercase text-xs py-3.5 px-4 rounded-xl shadow-lg shadow-indigo-500/20 hover:-translate-y-0.5 active:scale-98 transition-all mt-2 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{isLogin ? 'Grant Portal Entrance' : 'Conclude Registration'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-3 bg-emerald-500/15 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-semibold text-center flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>{successMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* RIGHT COLUMN: QUICK SELECT DEMO USERS */}
      <div className="lg:col-span-5 bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl flex flex-col justify-between space-y-6 relative overflow-hidden shadow-xl animate-fade-in">
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-indigo-500/5 filter blur-3xl pointer-events-none" />

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-rose-400">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <h3 className="text-sm font-bold uppercase tracking-wider font-mono">Bypass Credentials System</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Click any account category below to immediately bypass manual signup gates. Enables seamless verification of the Student exam taking interface, or Admin question bank manager.
          </p>
        </div>

        <div className="space-y-4 pt-4">
          {demoUsers.map((demo, idx) => (
            <button
              key={idx}
              id={`quick-auth-${demo.role}`}
              onClick={() => handleDemoClick(demo)}
              className="w-full text-left p-4.5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-indigo-500/40 transition-all hover:-translate-y-0.5 cursor-pointer group relative flex items-center justify-between shadow-md backdrop-blur-sm"
            >
              <div className="space-y-1 max-w-[85%]">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-100 text-sm group-hover:text-indigo-300 transition-colors font-sans font-semibold">
                    {demo.name}
                  </span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${demo.role === 'admin' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'}`}>
                    {demo.role}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal font-sans">{demo.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transform group-hover:translate-x-1 transition-all shrink-0" />
            </button>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 text-[10px] text-slate-500 text-center font-mono">
          Strict Telemetry Active • SSL Encryption Secured
        </div>
      </div>
    </div>
  );
}
