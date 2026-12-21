import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  MessageSquare,
} from "lucide-react";
import { SUBJECTS } from "../data/learningContent";
import type { NavSection, QuizResult, SubjectId } from "../types";

interface DashboardViewProps {
  quizResults: QuizResult[];
  onNavigate: (section: NavSection) => void;
  onSelectSubject: (subjectId: SubjectId, target: "subjects" | "quiz") => void;
}

/**
 * Main Dashboard View
 * Displays welcome header, SDG 4 description, summary metrics,
 * quick access actions, subject directory, and capstone details.
 */
export function DashboardView({
  quizResults,
  onNavigate,
  onSelectSubject,
}: DashboardViewProps) {
  const totalSubjects = SUBJECTS.length;
  const totalQuizzes = quizResults.length;
  const averageScore =
    totalQuizzes > 0
      ? Math.round(
          quizResults.reduce((acc, item) => acc + item.percentage, 0) / totalQuizzes
        )
      : null;

  return (
    <div className="space-y-8">
      {/* Hero Welcome Card */}
      <section className="rounded-xl border border-sky-200 bg-gradient-to-br from-white via-white to-sky-50 p-6 sm:p-8">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-medium text-sky-700">
            UN SDG 4 – Quality Education · Personalized Learning Assistant
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Welcome to AI SmartLearn.
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            AI SmartLearn is a beginner-friendly educational platform designed to make
            quality learning accessible to college students. Explore core concepts in
            Python Programming, Mathematics, and Science, ask questions to the Gemini AI
            Tutor, and track your quiz progress in one place.
          </p>

          {/* Quick Access Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate("tutor")}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Open AI Tutor</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("quiz")}
              className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-white px-4 py-2.5 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>Take a Quiz</span>
            </button>
          </div>
        </div>
      </section>

      {/* Summary Metrics Strip */}
      <section aria-label="Learning overview metrics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Subjects</p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {totalSubjects}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Python · Mathematics · Science
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">
              Total Quizzes Completed
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-slate-900 tabular-nums">
              {totalQuizzes}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {totalQuizzes === 0
                ? "Complete a quiz to record your score"
                : "Saved automatically in your browser"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Average Quiz Score</p>
            <p className="mt-2 font-display text-3xl font-bold text-sky-700 tabular-nums">
              {averageScore !== null ? `${averageScore}%` : "—"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {averageScore !== null
                ? "Across all completed attempts"
                : "No quiz attempts recorded yet"}
            </p>
          </div>
        </div>
      </section>

      {/* Subject Quick Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Core Learning Subjects
            </h2>
            <p className="text-sm text-slate-500">
              Choose a subject to read topic explanations or start a 5-question quiz.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("subjects")}
            className="text-sm font-medium text-sky-700 hover:text-sky-800 whitespace-nowrap"
          >
            View all topics
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {SUBJECTS.map((subject) => (
            <div
              key={subject.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-sky-700">
                    {subject.topics.length} Topics · 5 Quiz Questions
                  </span>
                  <BookOpen className="h-4 w-4 text-sky-600" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-900">
                  {subject.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {subject.description}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onSelectSubject(subject.id, "subjects")}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 whitespace-nowrap"
                >
                  <span>Study Topics</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onSelectSubject(subject.id, "quiz")}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 whitespace-nowrap"
                >
                  Start Quiz
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project & Student Details Section */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-sm font-semibold text-slate-900">
          Capstone Project Information
        </h2>
        <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <dt className="text-xs text-slate-500">Project Title</dt>
            <dd className="mt-1 font-medium text-slate-900">
              AI SmartLearn – Learning Assistant
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Student Name</dt>
            <dd className="mt-1 font-medium text-slate-900">
              Mishra Ayush Rakesh Kumar
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">College</dt>
            <dd className="mt-1 font-medium text-slate-900">
              Swayam Siddhi Degree Night College
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">UN Goal Alignment</dt>
            <dd className="mt-1 font-medium text-sky-700">
              SDG 4 – Quality Education
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
