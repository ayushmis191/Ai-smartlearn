import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

/**
 * AI SmartLearn Backend Server
 * ------------------------------------------------------------
 * This Express server handles two responsibilities:
 * 1. Securely calls the Gemini API using process.env.GEMINI_API_KEY
 *    so the API key is never exposed to the browser.
 * 2. Serves the React frontend (via Vite in development or from /dist in production).
 */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

interface ChatHistoryTurn {
  role: "user" | "assistant";
  text: string;
  steps?: unknown[];
}

interface ChatRequestBody {
  message?: string;
  subject?: string;
  history?: ChatHistoryTurn[];
}

// System instructions guide Gemini to behave as a patient, beginner-friendly college tutor.
function buildTutorSystemInstruction(subject?: string): string {
  const focusNote =
    subject && subject !== "All"
      ? `The student currently selected "${subject}" as their focus area.`
      : "The student may ask questions across Python Programming, Mathematics, and Science.";

  return [
    "You are AI SmartLearn Tutor, a friendly, patient, and clear educational assistant for college students.",
    "This project supports UN Sustainable Development Goal 4 (SDG 4 – Quality Education).",
    focusNote,
    "Guidelines for your answers:",
    "1. Use simple, beginner-friendly language and avoid unnecessary jargon.",
    "2. Break explanations into short paragraphs or clear numbered/bulleted steps.",
    "3. Include a small, easy-to-follow example (such as a short Python code snippet, a step-by-step math calculation, or an everyday science analogy) whenever helpful.",
    "4. Keep responses concise, accurate, and encouraging so learners feel confident.",
  ].join("\n");
}

// Lazily create the Gemini client only when an API key is configured.
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

async function startServer(): Promise<void> {
  const app = express();

  // Parse incoming JSON request bodies (limit set sensibly for chat history).
  app.use(express.json({ limit: "1mb" }));

  // Health check route to confirm the backend server is running.
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ ok: true, service: "AI SmartLearn API" });
  });

  // POST /api/chat — Sends the student's question and chat history to the Gemini API.
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const body = req.body as ChatRequestBody;
      const userMessage = typeof body.message === "string" ? body.message.trim() : "";

      if (!userMessage) {
        res.status(400).json({
          error: "Please enter a question before sending.",
        });
        return;
      }

      if (userMessage.length > 2000) {
        res.status(400).json({
          error: "Your question is a bit long. Please keep it under 2,000 characters.",
        });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            "The AI Tutor is currently unavailable because the Gemini API key is not configured on the server. Please check your environment configuration and try again.",
        });
        return;
      }

      const history = Array.isArray(body.history) ? body.history.slice(-10) : [];
      const systemInstruction = buildTutorSystemInstruction(body.subject);

      // Build stateless multi-turn input using the @google/genai Interactions API format.
      const interactionInput: Array<Record<string, unknown>> = [];
      for (const turn of history) {
        if (turn.role === "user" && typeof turn.text === "string" && turn.text.trim()) {
          interactionInput.push({
            type: "user_input",
            content: [{ type: "text", text: turn.text.trim() }],
          });
        } else if (turn.role === "assistant") {
          if (Array.isArray(turn.steps) && turn.steps.length > 0) {
            for (const step of turn.steps) {
              if (step && typeof step === "object") {
                interactionInput.push(step as Record<string, unknown>);
              }
            }
          } else if (typeof turn.text === "string" && turn.text.trim()) {
            interactionInput.push({
              type: "model_output",
              content: [{ type: "text", text: turn.text.trim() }],
            });
          }
        }
      }

      // Append the newest student question.
      interactionInput.push({
        type: "user_input",
        content: [{ type: "text", text: userMessage }],
      });

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: interactionInput as never,
        system_instruction: systemInstruction,
        store: false,
      });

      const replyText = interaction.output_text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: "The AI Tutor could not generate a response right now. Please try asking again.",
        });
        return;
      }

      res.json({
        reply: replyText,
        steps: interaction.steps ?? [],
      });
    } catch (err: unknown) {
      console.error("Gemini API error in /api/chat:", err);

      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      const isQuotaError =
        errorMessage.includes("429") || errorMessage.includes("RESOURCE_EXHAUSTED");
      const isAuthError =
        errorMessage.includes("API_KEY_INVALID") ||
        errorMessage.includes("PERMISSION_DENIED") ||
        errorMessage.includes("403") ||
        errorMessage.includes("401");

      if (isAuthError) {
        res.status(401).json({
          error:
            "The AI Tutor could not authenticate with the Gemini API. Please verify that your GEMINI_API_KEY is valid in Settings > Secrets (or .env).",
        });
        return;
      }

      if (isQuotaError) {
        res.status(429).json({
          error:
            "The AI Tutor is receiving too many requests right now. Please wait a few seconds and try again.",
        });
        return;
      }

      res.status(502).json({
        error:
          "Unable to reach the AI Tutor service right now. Please check your internet connection and try again.",
      });
    }
  });

  // In development, mount Vite's dev middleware so React + Tailwind load on port 3000.
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve the built static files from /dist.
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build files not found. Run npm run build first.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI SmartLearn server running at http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start AI SmartLearn server:", error);
  process.exit(1);
});
