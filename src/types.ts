/**
 * Shared TypeScript types for AI SmartLearn.
 */

export type NavSection = "dashboard" | "tutor" | "subjects" | "quiz" | "progress";

export type SubjectId = "python" | "mathematics" | "science";

export interface SubjectTopic {
  id: string;
  title: string;
  summary: string;
  explanation: string;
  exampleLabel: string;
  exampleCodeOrFormula: string;
  keyTakeaway: string;
  tutorPrompt: string;
}

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  topics: SubjectTopic[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  completedAt: string; // ISO date string
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
  steps?: unknown[];
}
