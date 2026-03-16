export type SubscriptionTier = 'standard' | 'boost' | 'premium';

export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'student' | 'admin';
  subscription: SubscriptionTier;
  aiQuestionsUsedToday: number;
  papersAccessedToday: number;
  updated_at?: string;
}


export interface Module {
  id: string;
  name: string;
  icon: string;
  color: string;
  lessonsCount: number;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  order: number;
}

export interface PastPaper {
  id: string;
  moduleId: string;
  year: number;
  title: string;
  questions: PaperQuestion[];
}

export interface PaperQuestion {
  id: string;
  question: string;
  options?: string[];
  answer: string;
  marks: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Note {
  id: string;
  moduleId?: string;
  lessonId?: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface AdminModuleCode {
  id: string;
  code: string;
  name: string;
  description: string;
  yearId?: string;
}

export interface AdminYear {
  id: string;
  year: number;
  status: 'active' | 'inactive' | 'archived';
}

export const SUBSCRIPTION_LIMITS: Record<SubscriptionTier, { papers: number; aiQuestions: number; fullAccess: boolean }> = {
  standard: { papers: 2, aiQuestions: 10, fullAccess: false },
  boost: { papers: 20, aiQuestions: 999, fullAccess: true },
  premium: { papers: 999, aiQuestions: 999, fullAccess: true },
};
