import { useEffect, useRef, useState } from "react";
import { AlertCircle, RotateCcw, Send, Trash2 } from "lucide-react";
import type { ChatMessage } from "../types";

interface AiTutorViewProps {
  initialPrompt?: string | null;
  initialSubject?: string;
  onConsumeInitialPrompt: () => void;
}

const SUBJECT_FILTERS = [
  "All",
  "Python Programming",
  "Mathematics",
  "Science",
] as const;

const STARTER_QUESTIONS = [
  {
    subject: "Python Programming",
    question: "What is a loop in Python? Explain with a simple example.",
  },
  {
    subject: "Mathematics",
    question: "How do I solve linear equations like 3x + 5 = 20 step by step?",
  },
  {
    subject: "Science",
    question: "Explain photosynthesis in simple terms for a college student.",
  },
];

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome-msg",
  role: "assistant",
  text: "Hello! I am your AI SmartLearn Tutor. Ask me any question about Python Programming, Mathematics, or Science, and I will explain it step by step in beginner-friendly language.",
  timestamp: new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  }),
};

/**
 * Safely renders inline bold (**text**) and inline code (`code`) using React nodes
 * without any raw HTML injection.
 */
function renderInlineFormatting(line: string) {
  const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-sky-800"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

/**
 * Formats assistant replies with readable paragraphs, bullet lists, and code blocks.
 */
function FormattedMessage({ text }: { text: string }) {
  const segments = text.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2.5 text-sm leading-relaxed text-slate-700">
      {segments.map((segment, segIdx) => {
        if (segment.startsWith("```") && segment.endsWith("```")) {
          const lines = segment.slice(3, -3).split("\n");
          const firstLine = lines[0]?.trim() ?? "";
          const hasLanguageTag = /^[a-zA-Z0-9_-]+$/.test(firstLine);
          const codeBody = (hasLanguageTag ? lines.slice(1) : lines).join("\n").trim();

          return (
            <pre
              key={segIdx}
              className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800"
            >
              <code>{codeBody}</code>
            </pre>
          );
        }

        const lines = segment.split("\n").filter((l) => l.trim().length > 0);
        return lines.map((line, lineIdx) => {
          const trimmed = line.trim();
          if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
            return (
              <div key={`${segIdx}-${lineIdx}`} className="flex gap-2 pl-1">
                <span className="text-sky-600 select-none" aria-hidden="true">
                  •
                </span>
                <span>{renderInlineFormatting(trimmed.slice(2))}</span>
              </div>
            );
          }
          return <p key={`${segIdx}-${lineIdx}`}>{renderInlineFormatting(trimmed)}</p>;
        });
      })}
    </div>
  );
}

/**
 * AI Chatbot Tutor View
 * Connects to /api/chat on the server, which securely calls the Gemini API.
 */
export function AiTutorView({
  initialPrompt,
  initialSubject,
  onConsumeInitialPrompt,
}: AiTutorViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>(
    initialSubject || "All"
  );
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Scroll cleanly to the newest message whenever messages update.
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // If navigated here from a subject topic or recommendation, pre-fill or send the prompt.
  useEffect(() => {
    if (initialSubject) {
      setSelectedSubject(initialSubject);
    }
    if (initialPrompt) {
      setInputValue(initialPrompt);
      onConsumeInitialPrompt();
    }
  }, [initialPrompt, initialSubject, onConsumeInitialPrompt]);

  const sendMessage = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    setLastFailedQuestion(null);

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    // Exclude the static greeting message when sending conversation history to the API.
    const conversationHistory = messages
      .filter((m) => m.id !== WELCOME_MESSAGE.id)
      .map((m) => ({
        role: m.role,
        text: m.text,
        steps: m.steps,
      }));

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          subject: selectedSubject,
          history: conversationHistory,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        steps?: unknown[];
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error ||
            "The AI Tutor could not respond right now. Please try again in a moment."
        );
      }

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: data.reply,
        steps: data.steps,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: unknown) {
      const friendlyMessage =
        err instanceof Error
          ? err.message
          : "Unable to reach the AI Tutor right now. Please check your connection and try again.";
      setErrorMsg(friendlyMessage);
      setLastFailedQuestion(trimmed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleClearChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg(null);
    setLastFailedQuestion(null);
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            AI Chatbot Tutor
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Ask beginner-friendly questions about Python, Mathematics, or Science.
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearChat}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Subject Context Selector */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">
          Focus subject:
        </span>
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
          {SUBJECT_FILTERS.map((subject) => {
            const active = selectedSubject === subject;
            return (
              <button
                key={subject}
                type="button"
                onClick={() => setSelectedSubject(subject)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? "bg-sky-600 text-white"
                    : "text-slate-600 hover:bg-sky-50 hover:text-slate-900"
                }`}
              >
                {subject}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Container */}
      <div className="flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden">
        {/* Scrollable Chat History */}
        <div className="h-[430px] overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/40">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                <div className="mb-1 flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-medium text-slate-600">
                    {isUser ? "You" : "AI SmartLearn Tutor"}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{msg.timestamp}</span>
                </div>

                <div
                  className={`max-w-[88%] sm:max-w-[78%] rounded-xl px-4 py-3 ${
                    isUser
                      ? "bg-sky-600 text-white text-sm leading-relaxed"
                      : "border border-slate-200 bg-white"
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  ) : (
                    <FormattedMessage text={msg.text} />
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex flex-col items-start">
              <span className="mb-1 text-xs font-medium text-slate-600">
                AI SmartLearn Tutor
              </span>
              <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                Thinking of a clear explanation...
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Friendly Error Banner */}
        {errorMsg && (
          <div
            role="alert"
            className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
            {lastFailedQuestion && (
              <button
                type="button"
                onClick={() => void sendMessage(lastFailedQuestion)}
                className="inline-flex items-center gap-1.5 self-start rounded-md border border-red-300 bg-white px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-50 whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Retry</span>
              </button>
            )}
          </div>
        )}

        {/* Quick Starter Prompts */}
        <div className="border-t border-slate-100 bg-white px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Try asking:</span>
            {STARTER_QUESTIONS.map((item) => (
              <button
                key={item.question}
                type="button"
                disabled={isLoading}
                onClick={() => {
                  setSelectedSubject(item.subject);
                  void sendMessage(item.question);
                }}
                className="rounded-lg border border-sky-200 bg-sky-50/70 px-2.5 py-1 text-xs text-sky-800 transition-colors hover:bg-sky-100 disabled:opacity-50 text-left"
              >
                {item.question}
              </button>
            ))}
          </div>
        </div>

        {/* Message Input Bar */}
        <form
          onSubmit={handleFormSubmit}
          className="flex items-end gap-3 border-t border-slate-200 bg-white p-4"
        >
          <label htmlFor="tutor-question-input" className="sr-only">
            Ask an educational question
          </label>
          <textarea
            id="tutor-question-input"
            rows={2}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void sendMessage(inputValue);
              }
            }}
            placeholder="Ask a question about Python, Mathematics, or Science..."
            className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-sky-600 px-4 text-sm font-medium text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            <span>Send</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
