import { useCallback, useState } from "react";
import { GraduationCap, Menu } from "lucide-react";
import { AiTutorView } from "./components/AiTutorView";
import { DashboardView } from "./components/DashboardView";
import { ProgressView } from "./components/ProgressView";
import { QuizView } from "./components/QuizView";
import { Sidebar } from "./components/Sidebar";
import { SubjectsView } from "./components/SubjectsView";
import type { NavSection, QuizResult, SubjectId } from "./types";
import {
  clearQuizResults,
  loadQuizResults,
  saveQuizResult,
} from "./utils/storage";

/**
 * AI SmartLearn – Main Application Component
 * Coordinates navigation between Dashboard, AI Tutor, Subjects, Quiz, and My Progress,
 * and keeps quiz results synchronized with browser localStorage.
 */
export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>("dashboard");
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>("python");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quiz results are loaded from localStorage on initial render
  const [quizResults, setQuizResults] = useState<QuizResult[]>(() =>
    loadQuizResults()
  );

  // Optional prompt passed into AI Tutor when clicking "Ask AI Tutor" from Subjects/Progress
  const [tutorInitialPrompt, setTutorInitialPrompt] = useState<string | null>(null);
  const [tutorInitialSubject, setTutorInitialSubject] = useState<string>("All");

  const handleSelectSubject = (
    subjectId: SubjectId,
    target: "subjects" | "quiz"
  ) => {
    setSelectedSubjectId(subjectId);
    setActiveSection(target);
  };

  const handleAskTutor = (prompt: string, subjectName: string) => {
    setTutorInitialPrompt(prompt);
    setTutorInitialSubject(subjectName);
    setActiveSection("tutor");
  };

  const handleConsumeTutorPrompt = useCallback(() => {
    setTutorInitialPrompt(null);
  }, []);

  const handleQuizComplete = (result: QuizResult) => {
    const updated = saveQuizResult(result);
    setQuizResults(updated);
  };

  const handleClearHistory = () => {
    clearQuizResults();
    setQuizResults([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Navigation Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact Mobile Top Bar (visible below lg breakpoint) */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="font-display text-base font-bold text-slate-900 whitespace-nowrap">
              AI SmartLearn
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-sky-600"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        {/* Active View Viewport */}
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-5xl">
            {activeSection === "dashboard" && (
              <DashboardView
                quizResults={quizResults}
                onNavigate={setActiveSection}
                onSelectSubject={handleSelectSubject}
              />
            )}

            {activeSection === "tutor" && (
              <AiTutorView
                initialPrompt={tutorInitialPrompt}
                initialSubject={tutorInitialSubject}
                onConsumeInitialPrompt={handleConsumeTutorPrompt}
              />
            )}

            {activeSection === "subjects" && (
              <SubjectsView
                selectedSubjectId={selectedSubjectId}
                onSelectSubjectId={setSelectedSubjectId}
                onAskTutor={handleAskTutor}
                onStartSubjectQuiz={(subjectId) =>
                  handleSelectSubject(subjectId, "quiz")
                }
              />
            )}

            {activeSection === "quiz" && (
              <QuizView
                selectedSubjectId={selectedSubjectId}
                onSelectSubjectId={setSelectedSubjectId}
                onQuizComplete={handleQuizComplete}
                onNavigate={setActiveSection}
                onAskTutor={handleAskTutor}
              />
            )}

            {activeSection === "progress" && (
              <ProgressView
                quizResults={quizResults}
                onClearHistory={handleClearHistory}
                onNavigate={setActiveSection}
                onStartSubjectQuiz={(subjectId) =>
                  handleSelectSubject(subjectId, "quiz")
                }
                onAskTutor={handleAskTutor}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
