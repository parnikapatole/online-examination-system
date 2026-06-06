/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Landmark, GraduationCap, ShieldAlert, LogIn, LogOut, Award, ClipboardCheck } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
  currentUser: User | null;
  onLogout: () => void;
}

export default function Navbar({ currentView, setView, currentUser, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Landmark },
    { id: 'quiz', label: 'Examinations', icon: ClipboardCheck },
    { id: 'leaderboard', label: 'Leaderboard', icon: Award },
    { id: 'admin', label: 'Admin Dashboard', icon: ShieldAlert, adminOnly: true },
  ];

  const handleNavClick = (viewId: string) => {
    setView(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/5 backdrop-blur-xl border-b border-white/10 px-4 md:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* LOGO */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 cursor-pointer group"
          id="nav-logo"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <span className="font-sans font-bold text-lg tracking-tight text-white block">
              Edu<span className="text-indigo-300">Sphere</span>
            </span>
            <span className="font-mono text-[9px] text-indigo-300/60 block -mt-1 tracking-widest uppercase">
              EXAM PORTAL
            </span>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            // If it's adminOnly and current user is not admin, we skip showing it to look pristine
            // or we show it disabled/accented so they know it exists to test!
            const isSelected = currentView === item.id || (item.id === 'quiz' && currentView.startsWith('exam-'));
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border
                  ${isSelected 
                    ? 'bg-white/10 text-indigo-300 border-white/10 shadow-lg shadow-indigo-500/5' 
                    : item.adminOnly 
                      ? 'border-transparent text-rose-400 hover:bg-white/5 hover:text-rose-300' 
                      : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                  }
                `}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-indigo-300' : item.adminOnly ? 'text-rose-400' : 'text-slate-400'}`} />
                {item.label}
                {item.adminOnly && (
                  <span className="text-[10px] bg-rose-500/20 text-rose-300 px-1.5 py-0.5 rounded border border-rose-500/30">
                    Secured
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* USER CONFIG & LOGOUT */}
        <div className="hidden md:flex items-center gap-4">
          {currentUser ? (
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 py-1.5 pl-3 pr-3 rounded-full">
              <div className="flex flex-col text-right">
                <span className="text-xs font-semibold text-white max-w-[120px] truncate">
                  {currentUser.name}
                </span>
                <span className="text-[10px] text-slate-400 flex items-center justify-end gap-1">
                  {currentUser.role === 'admin' ? (
                    <span className="text-rose-400 font-bold uppercase tracking-wider text-[8px] bg-rose-500/10 px-1 rounded">
                      ADMIN
                    </span>
                  ) : (
                    <span className="text-indigo-400 font-semibold uppercase tracking-wider text-[8px]">
                      STUDENT
                    </span>
                  )}
                </span>
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white ${currentUser.role === 'admin' ? 'bg-gradient-to-tr from-rose-500 to-amber-500' : 'bg-gradient-to-tr from-indigo-500 to-purple-500'}`}>
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <button
                id="btn-logout"
                onClick={onLogout}
                title="Log Out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-white/5 transition-all"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              id="btn-login"
              onClick={() => handleNavClick('auth')}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 active:scale-95 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 transition-all cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Sign In / Enroll
            </button>
          )}
        </div>

        {/* MOBILE BURGER */}
        <div className="flex md:hidden items-center gap-3">
          {currentUser && (
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white ${currentUser.role === 'admin' ? 'bg-gradient-to-tr from-rose-500 to-orange-500' : 'bg-gradient-to-tr from-indigo-500 to-purple-500'}`}>
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
          )}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 bg-white/5 border border-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-slate-300" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-white/10 flex flex-col gap-2 bg-[#090d1a]/90 backdrop-blur-3xl p-4 rounded-2xl shadow-2xl border border-white/10 animate-scale-up">
          {navItems.map((item) => {
            const isSelected = currentView === item.id || (item.id === 'quiz' && currentView.startsWith('exam-'));
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                id={`mob-nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`
                  flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all border
                  ${isSelected 
                    ? 'bg-white/15 text-indigo-300 border-white/10 shadow-lg' 
                    : item.adminOnly 
                      ? 'border-transparent text-rose-400 hover:bg-white/5' 
                      : 'border-transparent text-slate-300 hover:bg-white/5'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.adminOnly && (
                  <span className="text-[9px] bg-rose-500/20 text-rose-400 px-1.5 py-0.5 rounded uppercase font-bold">
                    Admin
                  </span>
                )}
              </button>
            );
          })}

          <div className="h-px bg-white/10 my-2" />

          {currentUser ? (
            <div className="flex items-center justify-between p-2">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">{currentUser.name}</span>
                <span className="text-[10px] text-slate-400 font-mono">{currentUser.email}</span>
              </div>
              <button
                id="btn-logout-mob"
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs px-3 py-1.5 rounded-lg border border-rose-500/20"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          ) : (
            <button
              id="btn-login-mob"
              onClick={() => handleNavClick('auth')}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-semibold py-3 rounded-xl hover:opacity-90 transition-all border border-white/10"
            >
              <LogIn className="w-4 h-4" />
              Enroll / Sign In
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
