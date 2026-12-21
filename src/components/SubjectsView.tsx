import { ClipboardCheck, MessageSquare } from "lucide-react";
import { SUBJECTS } from "../data/learningContent";
import type { SubjectId } from "../types";

interface SubjectsViewProps {
  selectedSubjectId: SubjectId;
  onSelectSubjectId: (id: SubjectId) => void;
  onAskTutor: (prompt: string, subjectName: string) => void;
  onStartSubjectQuiz: (subjectId: SubjectId) => void;
}

/**
 * Subject Learning View
 * Lets students switch between Python Programming, Mathematics, and Science,
 * read clear beginner explanations, inspect examples, and jump to the AI Tutor or Quiz.
 */
export function SubjectsView({
  selectedSubjectId,
  onSelectSubjectId,
  onAskTutor,
  onStartSubjectQuiz,
}: SubjectsViewProps) {
  const currentSubject =
    SUBJECTS.find((s) => s.id === selectedSubjectId) ?? SUBJECTS[0];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Subject Learning
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Select a subject below to review beginner-friendly topics and examples.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartSubjectQuiz(currentSubject.id)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-600"
        >
          <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          <span>Take {currentSubject.shortName} Quiz</span>
        </button>
      </div>

      {/* Interactive Subject Filter Tabs */}
      <div
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
        role="tablist"
        aria-label="Learning subjects"
      >
        {SUBJECTS.map((subject) => {
          const isSelected = subject.id === currentSubject.id;
          return (
            <button
              key={subject.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectSubjectId(subject.id)}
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

      {/* Subject Overview Banner */}
      <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-5">
        <h2 className="text-base font-semibold text-slate-900">
          {currentSubject.name}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{currentSubject.description}</p>
      </div>

      {/* Topic List */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {currentSubject.topics.map((topic, index) => (
          <article
            key={topic.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-medium text-sky-700 tabular-nums">
                Topic {String(index + 1).padStart(2, "0")} · {currentSubject.shortName}
              </p>
              <h3 className="text-lg font-semibold text-slate-900">{topic.title}</h3>
              <p className="text-sm font-medium text-slate-700">{topic.summary}</p>
              <p className="text-sm leading-relaxed text-slate-600">
                {topic.explanation}
              </p>

              {/* Code or Formula Example */}
              <div className="pt-2">
                <p className="text-xs font-medium text-slate-500 mb-1.5">
                  {topic.exampleLabel}
                </p>
                <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-800">
                  <code>{topic.exampleCodeOrFormula}</code>
                </pre>
              </div>

              <p className="text-xs text-slate-600 pt-1">
                <span className="font-semibold text-slate-800">Key takeaway: </span>
                {topic.keyTakeaway}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onAskTutor(topic.tutorPrompt, currentSubject.name)}
                className="inline-flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-medium text-sky-800 transition-colors hover:bg-sky-100 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ask AI Tutor about this</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
