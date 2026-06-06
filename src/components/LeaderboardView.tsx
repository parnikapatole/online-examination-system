/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Exam, UserAttempt, LeaderboardEntry } from '../types';
import { Award, Search, Filter, Trophy, Star, Medal, User, TrendingUp, HelpCircle } from 'lucide-react';

interface LeaderboardViewProps {
  attempts: UserAttempt[];
  exams: Exam[];
}

export default function LeaderboardView({ attempts, exams }: LeaderboardViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [examFilter, setExamFilter] = useState('all');

  // Compute aggregated scores
  const leaderboardData = useMemo(() => {
    // Group records by user
    const userGroups: Record<string, { name: string; totalScore: number; attemptsCount: number; correctCount: number }> = {};

    // Filter attempts by exam if selected
    const targetedAttempts = examFilter === 'all' 
      ? attempts 
      : attempts.filter(att => att.examId === examFilter);

    targetedAttempts.forEach(att => {
      const key = att.userId; // Group or compute by ID
      if (!userGroups[key]) {
        userGroups[key] = {
          name: att.userName,
          totalScore: 0,
          attemptsCount: 0,
          correctCount: 0,
        };
      }
      userGroups[key].totalScore += att.score;
      userGroups[key].attemptsCount += 1;
      userGroups[key].correctCount += att.correctAnswers;
    });

    // Translate to sorted entry list
    const entries: LeaderboardEntry[] = Object.entries(userGroups).map(([userId, stats]) => ({
      email: userId, // utilizing id as unique identifier
      name: stats.name,
      averageScore: Math.round(stats.totalScore / stats.attemptsCount),
      examsTaken: stats.attemptsCount,
      totalCorrect: stats.correctCount,
    }));

    // Sort entry descending by average score, then count
    return entries.sort((a, b) => {
      if (b.averageScore !== a.averageScore) {
        return b.averageScore - a.averageScore;
      }
      return b.examsTaken - a.examsTaken;
    });
  }, [attempts, examFilter]);

  // Handle Search Input
  const filteredLeaderboard = useMemo(() => {
    return leaderboardData.filter(entry => 
      entry.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [leaderboardData, searchQuery]);

  return (
    <div className="space-y-8 py-4">
      
      {/* HEADER BANNER INTRO */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-md text-xs font-mono text-indigo-300 font-bold">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>GLOBAL HALL OF ACHIEVEMENTS</span>
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-snug font-sans">
            Candidate Analytics & Ranks
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed max-w-xl font-sans">
            Live ranks calculated automatically based on score indexes, correct answers, and exam counts. Complete assessments to submit your rank.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {/* SEARCH COMPONENT */}
          <div className="relative w-full sm:w-60">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search candidate..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 hover:bg-white/10 border border-white/10 focus:border-indigo-400 focus:bg-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 outline-none transition-all placeholder:text-slate-550"
            />
          </div>

          {/* FILTER BY SPECIFIC EXAM */}
          <div className="relative w-full sm:w-56 flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl px-3 hover:bg-white/10 transition-colors">
            <Filter className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <select
              value={examFilter}
              onChange={(e) => setExamFilter(e.target.value)}
              className="w-full bg-transparent text-slate-300 text-xs py-2.5 outline-none border-none cursor-pointer font-sans font-medium"
            >
              <option value="all" className="bg-[#12182b] text-slate-300">All Exam Curriculums</option>
              {exams.map(ex => (
                <option key={ex.id} value={ex.id} className="bg-[#12182b] text-slate-300">
                  {ex.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* TOP THREE PODIUM CARDS */}
      {filteredLeaderboard.length >= 1 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {filteredLeaderboard.slice(0, 3).map((entry, idx) => {
            // Colors and medals depending on exact place
            let theme = {
              card: 'from-amber-500/25 to-transparent border-amber-500/35 shadow-lg shadow-amber-500/10 bg-white/5 backdrop-blur-md hover:bg-white/10',
              medal: 'text-amber-400 bg-amber-500/20 border-amber-500/30',
              label: 'Gold Medalist • 1st Place',
              textColor: 'text-amber-300',
            };
            if (idx === 1) {
              theme = {
                card: 'from-slate-400/20 to-transparent border-slate-400/35 shadow-lg shadow-slate-400/5 bg-white/5 backdrop-blur-md hover:bg-white/10',
                medal: 'text-slate-200 bg-slate-350/20 border-slate-300/30',
                label: 'Silver Medalist • 2nd Place',
                textColor: 'text-slate-200',
              };
            } else if (idx === 2) {
              theme = {
                card: 'from-orange-500/20 to-transparent border-orange-500/35 shadow-lg shadow-orange-500/10 bg-white/5 backdrop-blur-md hover:bg-white/10',
                medal: 'text-orange-400 bg-orange-500/20 border-orange-500/30',
                label: 'Bronze Medalist • 3rd Place',
                textColor: 'text-orange-300',
              };
            }

            return (
              <motion.div
                key={entry.email}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`rounded-2xl border bg-gradient-to-br ${theme.card} p-6 flex flex-col justify-between space-y-4 hover:scale-[1.02] transition-all relative overflow-hidden`}
              >
                {/* Background ambient logo */}
                <Trophy className="absolute -bottom-6 -right-6 w-24 h-24 text-white/[0.01]" />

                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-slate-400">{theme.label}</span>
                    <h3 className="font-bold text-base text-slate-100 font-sans tracking-tight leading-none block">
                      {entry.name}
                    </h3>
                  </div>

                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs border ${theme.medal}`}>
                    {idx === 0 ? <Trophy className="w-4 h-4" /> : <Medal className="w-4 h-4" />}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 font-sans">
                  <div>
                    <span className="text-[10px] text-slate-500 font-mono block">ACCURACY RATE</span>
                    <span className={`text-xl font-extrabold tracking-tight font-mono ${theme.textColor}`}>
                      {entry.averageScore}%
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-mono block">EXAMS SUBMITTED</span>
                    <span className="text-sm font-bold text-slate-300 block pt-1.5">
                      {entry.examsTaken} Evaluation(s)
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* DETAILED LEADERBOARD GRID */}
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-300 font-mono uppercase tracking-wider block">
            Rankings Ledger
          </span>
          <span className="text-[10px] text-slate-400 font-mono text-right">
            Showing {filteredLeaderboard.length} candidates
          </span>
        </div>

        {filteredLeaderboard.length === 0 ? (
          <div className="text-center py-16 space-y-3 font-sans">
            <HelpCircle className="w-8 h-8 text-slate-600 mx-auto" />
            <h4 className="text-sm font-bold text-slate-400">No Ranks Formulated</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Our active queries did not match any student accounts under the current exam segment filters.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-white/5 border-b border-white/10 text-[10px] uppercase font-mono text-slate-400 tracking-wider">
                  <th className="py-3.5 px-6 text-center w-20">Rank</th>
                  <th className="py-3.5 px-4">Candidate Identity</th>
                  <th className="py-3.5 px-4 text-center">Score Ratio</th>
                  <th className="py-3.5 px-4 text-center">Correct Answers</th>
                  <th className="py-3.5 px-4 text-center">Completed Modules</th>
                  <th className="py-3.5 px-6 text-right">Status Badge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 font-sans">
                {filteredLeaderboard.map((entry, idx) => {
                  const isTopThree = idx < 3;
                  const isGold = idx === 0;

                  return (
                    <tr
                      key={entry.email}
                      className="hover:bg-white/5 transition-colors duration-250 group"
                    >
                      {/* RANK PIN */}
                      <td className="py-4 px-6 text-center">
                        {idx === 0 ? (
                          <span className="w-6 h-6 rounded bg-amber-500/20 text-amber-400 font-mono text-[11px] font-extrabold flex items-center justify-center mx-auto border border-amber-500/30">
                            01
                          </span>
                        ) : idx === 1 ? (
                          <span className="w-6 h-6 rounded bg-slate-400/20 text-slate-300 font-mono text-[11px] font-extrabold flex items-center justify-center mx-auto border border-slate-400/30">
                            02
                          </span>
                        ) : idx === 2 ? (
                          <span className="w-6 h-6 rounded bg-orange-500/20 text-orange-400 font-mono text-[11px] font-extrabold flex items-center justify-center mx-auto border border-orange-500/30">
                            03
                          </span>
                        ) : (
                          <span className="text-xs font-mono font-semibold text-slate-500 group-hover:text-slate-300">
                            {(idx + 1).toString().padStart(2, '0')}
                          </span>
                        )}
                      </td>

                      {/* USER INFO */}
                      <td className="py-4 px-4 font-medium text-slate-200">
                        <div className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs text-white ${isTopThree ? 'bg-indigo-600 shadow-md shadow-indigo-500/20 animate-pulse' : 'bg-white/5 border border-white/10'}`}>
                            {entry.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span className="block text-slate-100 font-bold tracking-tight text-sm">
                              {entry.name}
                            </span>
                            <span className="block text-[10px] text-slate-500 font-mono">
                              candidate-{entry.email.slice(0, 5)}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* RATIO percentage */}
                      <td className="py-4 px-4 text-center font-mono font-extrabold text-slate-100 text-sm">
                        <span className={`${entry.averageScore >= 80 ? 'text-emerald-400' : entry.averageScore >= 50 ? 'text-amber-400' : 'text-rose-450'}`}>
                          {entry.averageScore}%
                        </span>
                      </td>

                      {/* CORRECT ANSWERS COUNT */}
                      <td className="py-4 px-4 text-center font-mono text-slate-300 text-xs">
                        <span>{entry.totalCorrect} Cleared</span>
                      </td>

                      {/* TOTAL TAKEN */}
                      <td className="py-4 px-4 text-center">
                        <span className="bg-white/5 border border-white/10 text-[11px] text-slate-300 px-2.5 py-1 rounded-lg font-bold font-sans">
                          {entry.examsTaken} Submitted
                        </span>
                      </td>

                      {/* STATUS ACCREDITATION */}
                      <td className="py-4 px-6 text-right">
                        <span className={`inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full border ${entry.averageScore >= 80 ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' : 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300'}`}>
                          {entry.averageScore >= 80 ? 'Distinguished Graduate' : 'Academic Candidate'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
