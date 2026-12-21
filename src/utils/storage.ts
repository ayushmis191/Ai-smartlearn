import { SUBJECTS } from "../data/learningContent";
import type { QuizResult, SubjectId } from "../types";

/**
 * Local Storage Utilities for AI SmartLearn
 * ------------------------------------------------------------
 * Saves and reads quiz results directly in the browser's localStorage
 * so student progress persists across page reloads without needing a database.
 */

const QUIZ_RESULTS_STORAGE_KEY = "ai_smartlearn_quiz_results_v1";

export function loadQuizResults(): QuizResult[] {
  try {
    const raw = window.localStorage.getItem(QUIZ_RESULTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveQuizResult(result: QuizResult): QuizResult[] {
  const existing = loadQuizResults();
  const updated = [result, ...existing];
  try {
    window.localStorage.setItem(QUIZ_RESULTS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return updated;
}

export function clearQuizResults(): void {
  try {
    window.localStorage.removeItem(QUIZ_RESULTS_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}

export interface LearningRecommendation {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  targetSection: "subjects" | "tutor" | "quiz";
  subjectId?: SubjectId;
  tutorPrompt?: string;
}

/**
 * Builds personalized learning recommendations based on the student's quiz history.
 */
export function buildRecommendations(results: QuizResult[]): LearningRecommendation[] {
  if (results.length === 0) {
    return [
      {
        id: "rec-start-subjects",
        title: "Start with Core Subject Notes",
        description:
          "Read the short beginner guides for Python Programming, Mathematics, or Science before taking your first quiz.",
        actionLabel: "Explore Subjects",
        targetSection: "subjects",
      },
      {
        id: "rec-first-quiz",
        title: "Take Your First 5-Question Quiz",
        description:
          "Test your baseline knowledge in any subject to unlock personalized score tracking and study recommendations.",
        actionLabel: "Start a Quiz",
        targetSection: "quiz",
      },
      {
        id: "rec-ask-tutor",
        title: "Ask the AI Tutor a Question",
        description:
          "Stuck on loops, algebra, or Newton's laws? Ask for a step-by-step explanation anytime.",
        actionLabel: "Open AI Tutor",
        targetSection: "tutor",
        tutorPrompt: "Can you give me a quick study roadmap for Python, Math, and Science?",
      },
    ];
  }

  const recommendations: LearningRecommendation[] = [];

  // Calculate average score per subject
  const statsBySubject: Record<SubjectId, { count: number; totalPct: number }> = {
    python: { count: 0, totalPct: 0 },
    mathematics: { count: 0, totalPct: 0 },
    science: { count: 0, totalPct: 0 },
  };

  for (const item of results) {
    if (statsBySubject[item.subjectId]) {
      statsBySubject[item.subjectId].count += 1;
      statsBySubject[item.subjectId].totalPct += item.percentage;
    }
  }

  // 1. Recommend reviewing any subject with an average below 70%
  for (const subject of SUBJECTS) {
    const stat = statsBySubject[subject.id];
    if (stat.count > 0) {
      const avg = Math.round(stat.totalPct / stat.count);
      if (avg < 70) {
        recommendations.push({
          id: `rec-review-${subject.id}`,
          title: `Strengthen ${subject.name} (Avg ${avg}%)`,
          description: `Your recent ${subject.shortName} quiz average is ${avg}%. Review the core topic notes and ask the AI Tutor to clarify tricky concepts.`,
          actionLabel: `Ask Tutor about ${subject.shortName}`,
          targetSection: "tutor",
          subjectId: subject.id,
          tutorPrompt: `I scored ${avg}% in my ${subject.name} quiz. Can you explain the fundamentals simply and give me 2 practice examples?`,
        });
      }
    }
  }

  // 2. Recommend any subject not attempted yet
  for (const subject of SUBJECTS) {
    if (statsBySubject[subject.id].count === 0) {
      recommendations.push({
        id: `rec-try-${subject.id}`,
        title: `Try the ${subject.name} Quiz`,
        description: `You haven't completed a ${subject.name} quiz yet. Take the 5-question assessment to round out your SDG 4 learning profile.`,
        actionLabel: `Take ${subject.shortName} Quiz`,
        targetSection: "quiz",
        subjectId: subject.id,
      });
    }
  }

  // 3. Encourage strong performers to keep practicing or go deeper
  const overallAvg = Math.round(
    results.reduce((sum, r) => sum + r.percentage, 0) / results.length
  );
  if (overallAvg >= 80 && recommendations.length < 3) {
    recommendations.push({
      id: "rec-advance",
      title: `Great Momentum (${overallAvg}% Overall Average)`,
      description:
        "You are mastering the fundamentals! Ask the AI Tutor for slightly more challenging practice questions to deepen your understanding.",
      actionLabel: "Practice with AI Tutor",
      targetSection: "tutor",
      tutorPrompt:
        "Give me 3 intermediate practice questions across Python, Mathematics, and Science and wait for my answers.",
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      id: "rec-steady",
      title: "Keep Building Consistency",
      description:
        "Review one topic card in Subjects and retake a quiz to push your average score even higher.",
      actionLabel: "Review Subjects",
      targetSection: "subjects",
    });
  }

  return recommendations.slice(0, 3);
}
