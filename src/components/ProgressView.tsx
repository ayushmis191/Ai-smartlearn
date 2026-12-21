import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  TrendingUp,
  Trash2,
} from "lucide-react";
import { SUBJECTS } from "../data/learningContent";
import type { NavSection, QuizResult, SubjectId } from "../types";
import { buildRecommendations } from "../utils/storage";

interface ProgressViewProps {
  quizResults: QuizResult[];
  onClearHistory: () => void;
  onNavigate: (section: NavSection) => void;
  onStartSubjectQuiz: (subjectId: SubjectId) => void;
  onAskTutor: (prompt: string, subjectName: string) => void;
}

function getPerformanceLabel(percentage: number): {
  label: string;
  textClass: string;
} {
  if (percentage >= 80) {
    return { label: "Strong", textClass: "text-emerald-700" };
  }
  if (percentage >= 60) {
    return { label: "Fair", textClass: "text-sky-700" };
  }
  return { label: "Needs Review", textClass: "text-amber-700" };
}

/**
 * My Progress View
 * Displays overall quiz stats, subject averages, previous quiz history,
 * and personalized learning recommendations.
 */
export function ProgressView({
  quizResults,
  onClearHistory,
  onNavigate,
  onStartSubjectQuiz,
  onAskTutor,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const totalQuizzes = quizResults.length;
  const averageScore =
    totalQuizzes > 0
      ? Math.round(
          quizResults.reduce((acc, r) => acc + r.percentage, 0) / totalQuizzes
        )
      : null;

  const recommendations = buildRecommendations(quizResults);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Progress
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your completed quizzes, average scores, and study recommendations.
          </p>
        </div>

        {totalQuizzes > 0 && (
          <div className="flex items-center gap-2 self-start">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset History</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearHistory();
                    setConfirmReset(false);
                  }}
                  className="rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700 whitespace-nowrap"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Top Metrics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">
            Total Quizzes Completed
          </p>
          <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {totalQuizzes}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Average Quiz Score</p>
          <p className="mt-2 font-display text-3xl font-bold text-sky-700 tabular-nums">
            {averageScore !== null ? `${averageScore}%` : "—"}
          </p>
        </div>

        {SUBJECTS.slice(0, 2).map((subject) => {
          const subjectItems = quizResults.filter(
            (r) => r.subjectId === subject.id
          );
          const avg =
            subjectItems.length > 0
              ? Math.round(
                  subjectItems.reduce((sum, item) => sum + item.percentage, 0) /
                    subjectItems.length
                )
              : null;

          return (
            <div
              key={subject.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <p className="text-xs font-medium text-slate-500">
                {subject.shortName} Average
              </p>
              <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
                {avg !== null ? `${avg}%` : "—"}
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                {subjectItems.length}{" "}
                {subjectItems.length === 1 ? "attempt" : "attempts"}
              </p>
            </div>
          );
        })}
      </section>

      {/* Personalized Learning Recommendations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-sky-600" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-slate-900">
            Learning Recommendations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className="flex flex-col justify-between rounded-xl border border-sky-200 bg-sky-50/60 p-5"
            >
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {rec.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {rec.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-sky-200/70">
                <button
                  type="button"
                  onClick={() => {
                    if (rec.targetSection === "tutor" && rec.tutorPrompt) {
                      const subjName =
                        SUBJECTS.find((s) => s.id === rec.subjectId)?.name ?? "All";
                      onAskTutor(rec.tutorPrompt, subjName);
                    } else if (rec.targetSection === "quiz" && rec.subjectId) {
                      onStartSubjectQuiz(rec.subjectId);
                    } else {
                      onNavigate(rec.targetSection);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap"
                >
                  <span>{rec.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Previous Quiz Results Table */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Previous Quiz Results
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("quiz")}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 whitespace-nowrap"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Take New Quiz</span>
          </button>
        </div>

        {totalQuizzes === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-base font-medium text-slate-900">
              No quiz results recorded yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Complete a 5-question quiz in Python, Mathematics, or Science to see
              your scores and progress history here.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("quiz")}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 whitespace-nowrap"
            >
              <span>Start Your First Quiz</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                <tr>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Score</th>
                  <th className="px-5 py-3 text-right">Percentage</th>
                  <th className="px-5 py-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quizResults.map((result) => {
                  const status = getPerformanceLabel(result.percentage);
                  const dateFormatted = new Date(
                    result.completedAt
                  ).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  });

                  return (
                    <tr key={result.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-medium text-slate-900">
                        {result.subjectName}
                      </td>
                      <td className="px-5 py-3.5 text-slate-500 tabular-nums">
                        {dateFormatted}
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-slate-700 tabular-nums">
                        {result.score} / {result.totalQuestions}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-slate-900 tabular-nums">
                        {result.percentage}%
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium ${status.textClass}`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{status.label}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
