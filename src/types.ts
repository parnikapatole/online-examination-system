/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  joinedAt: string;
}

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  examId: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  tags: string[];
  difficulty: Difficulty;
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  category: string;
}

export interface UserAttempt {
  id: string;
  userId: string;
  userName: string;
  examId: string;
  examTitle: string;
  score: number; // percentage scored e.g. 85
  totalQuestions: number;
  correctAnswers: number;
  timeSpentSeconds: number;
  answers: Record<string, number>; // questionId -> chosen index
  flaggedQuestionIds: string[]; // questionId[] marked for review
  createdAt: string;
}

export interface LeaderboardEntry {
  email: string;
  name: string;
  averageScore: number;
  examsTaken: number;
  totalCorrect: number;
}
