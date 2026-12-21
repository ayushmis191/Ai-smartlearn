import { useState } from "react";
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { QUIZZES_BY_SUBJECT, SUBJECTS } from "../data/learningContent";
import type { NavSection, QuizResult, SubjectId } from "../types";

interface QuizViewProps {
  selectedSubjectId: SubjectId;
  onSelectSubjectId: (id: SubjectId) => void;
  onQuizComplete: (result: QuizResult) => void;
  onNavigate: (section: NavSection) => void;
  onAskTutor: (prompt: string, subjectName: string) => void;
}

function getFriendlyResultMessage(percentage: number): string {
  if (percentage === 100) {
    return "Outstanding work! You answered all 5 questions correctly.";
  }
  if (percentage >= 80) {
    return "Great job! You have a strong understanding of these fundamentals.";
  }
  if (percentage >= 60) {
    return "Good effort! Review the explanations below to strengthen a few concepts.";
  }
  return "Keep practicing! Read each explanation below or ask the AI Tutor to walk through these topics.";
}

/**
 * Interactive 5-Question Multiple-Choice Quiz View
 * Automatically scores answers, highlights correct and incorrect selections,
 * displays final percentage & friendly message, and saves results to localStorage.
 */
export function QuizView({
  selectedSubjectId,
  onSelectSubjectId,
  onQuizComplete,
  onNavigate,
  onAskTutor,
}: QuizViewProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [lastScore, setLastScore] = useState<{
    score: number;
    total: number;
    percentage: number;
  } | null>(null);

  const currentSubject =
    SUBJECTS.find((s) => s.id === selectedSubjectId) ?? SUBJECTS[0];
  const questions = QUIZZES_BY_SUBJECT[currentSubject.id];

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;

  const handleSubjectSwitch = (subjectId: SubjectId) => {
    onSelectSubjectId(subjectId);
    setAnswers({});
    setSubmitted(false);
    setValidationError(null);
    setLastScore(null);
  };

  const handleOptionSelect = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setValidationError(null);
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = (e: React.FormEvent) => {
    e.preventDefault();

    if (answeredCount < questions.length) {
      setValidationError(
        `Please answer all ${questions.length} questions before submitting (${answeredCount} of ${questions.length} answered).`
      );
      return;
    }

    let correctCount = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    }

    const total = questions.length;
    const percentage = Math.round((correctCount / total) * 100);

    const newResult: QuizResult = {
      id: `quiz-${Date.now()}`,
      subjectId: currentSubject.id,
      subjectName: currentSubject.name,
      score: correctCount,
      totalQuestions: total,
      percentage,
      completedAt: new Date().toISOString(),
    };

    setLastScore({ score: correctCount, total, percentage });
    setSubmitted(true);
    setValidationError(null);
    onQuizComplete(newResult);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    setValidationError(null);
    setLastScore(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Practice Quiz
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Choose a subject, answer all 5 multiple-choice questions, and submit to see
          your score.
        </p>
      </div>

      {/* Subject Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
          role="tablist"
          aria-label="Quiz subject selector"
        >
          {SUBJECTS.map((subject) => {
            const isSelected = subject.id === currentSubject.id;
            return (
              <button
                key={subject.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSubjectSwitch(subject.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  isSelected
                    ? "bg-sky-600 text-white"
                    : "text-slate-600 hover:bg-sky-50 hover:text-slate-900"
                }`}
              >
                {subject.name}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-medium text-slate-500 tabular-nums">
          {submitted
            ? `Completed · ${questions.length} Questions`
            : `Answered ${answeredCount} of ${questions.length}`}
        </p>
      </div>

      {/* Result Banner (Shown after submitting) */}
      {submitted && lastScore && (
        <section
          aria-live="polite"
          className="rounded-xl border border-sky-200 bg-sky-50 p-6 space-y-4"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-sky-800">
                {currentSubject.name} · Quiz Result
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                Score: {lastScore.score} / {lastScore.total} ({lastScore.percentage}%)
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                {getFriendlyResultMessage(lastScore.percentage)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("progress")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-sky-700 whitespace-nowrap"
              >
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>My Progress</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onAskTutor(
                    `I just scored ${lastScore.percentage}% on the ${currentSubject.name} quiz. Can you help me review the key topics?`,
                    currentSubject.name
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-white px-3.5 py-2 text-xs font-medium text-sky-700 hover:bg-sky-100 whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ask AI Tutor</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Quiz Questions Form */}
      <form onSubmit={handleSubmitQuiz} className="space-y-5">
        {questions.map((q, qIndex) => {
          const selectedOption = answers[q.id];
          const isCorrect = submitted && selectedOption === q.correctIndex;

          return (
            <fieldset
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <legend className="text-base font-semibold text-slate-900">
                  <span className="text-sky-700 tabular-nums mr-2">
                    Q{qIndex + 1}.
                  </span>
                  {q.question}
                </legend>

                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                      isCorrect ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Correct</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Incorrect</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              {/* 4 Answer Options */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {q.options.map((optionText, optIdx) => {
                  const isChosen = selectedOption === optIdx;
                  const isCorrectOption = q.correctIndex === optIdx;

                  let optionStyle =
                    "border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50/50";

                  if (!submitted && isChosen) {
                    optionStyle =
                      "border-sky-600 bg-sky-50 text-sky-900 font-medium";
                  } else if (submitted) {
                    if (isCorrectOption) {
                      optionStyle =
                        "border-emerald-500 bg-emerald-50 text-emerald-900 font-medium";
                    } else if (isChosen && !isCorrectOption) {
                      optionStyle =
                        "border-red-400 bg-red-50 text-red-900 font-medium";
                    } else {
                      optionStyle = "border-slate-200 bg-slate-50/60 text-slate-500";
                    }
                  }

                  const optionLetter = String.fromCharCode(65 + optIdx);

                  return (
                    <label
                      key={optIdx}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${optionStyle} ${
                        submitted ? "cursor-default" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <input
                          type="radio"
                          name={q.id}
                          value={optIdx}
                          checked={isChosen}
                          disabled={submitted}
                          onChange={() => handleOptionSelect(q.id, optIdx)}
                          className="h-4 w-4 accent-sky-600 shrink-0"
                        />
                        <span className="truncate whitespace-normal">
                          <span className="font-mono text-xs text-slate-400 mr-2">
                            {optionLetter}.
                          </span>
                          {optionText}
                        </span>
                      </div>

                      {submitted && isCorrectOption && (
                        <span className="text-xs font-medium text-emerald-700 shrink-0">
                          Answer
                        </span>
                      )}
                      {submitted && isChosen && !isCorrectOption && (
                        <span className="text-xs font-medium text-red-700 shrink-0">
                          Your pick
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>

              {/* Explanation shown after submission */}
              {submitted && (
                <p className="text-xs leading-relaxed text-slate-600 pt-1">
                  <span className="font-semibold text-slate-800">Explanation: </span>
                  {q.explanation}
                </p>
              )}
            </fieldset>
          );
        })}

        {/* Validation Warning */}
        {validationError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
          >
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-700" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Submit Action */}
        {!submitted && (
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sky-700 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              Submit Quiz
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
