# AI SmartLearn – An AI-Powered Personalized Learning Platform and Chatbot Tutor

A beginner-friendly educational web application built as an Artificial Intelligence Capstone Project aligned with **UN Sustainable Development Goal 4 (SDG 4 – Quality Education)**.

## Project Details

- **Project Title:** AI SmartLearn – An AI-Powered Personalized Learning Platform and Chatbot Tutor
- **Student Name:** Mishra Ayush Rakesh Kumar
- **College:** Swayam Siddhi Degree Night College
- **UN Goal:** SDG 4 – Quality Education

## Features

1. **Main Dashboard**
   - Displays welcome overview, UN SDG 4 description, total subjects, total quizzes completed, average quiz score, quick-access buttons, and capstone project metadata.
2. **AI Chatbot Tutor**
   - Connects securely to the Gemini API (`@google/genai`) through a server-side Express route (`/api/chat`).
   - Supports multi-turn conversation history, subject focus filtering (Python Programming, Mathematics, Science), quick starter prompts, and friendly error handling if the API is unavailable.
3. **Subject Learning**
   - Covers three core subjects: **Python Programming**, **Mathematics**, and **Science**.
   - Each subject includes four beginner-friendly topics with clear explanations, code/formula examples, and one-click links to ask the AI Tutor or take a quiz.
4. **Quiz Section**
   - Multiple-choice quizzes with **5 questions per subject** and **4 options per question**.
   - Automatically calculates score and percentage, highlights correct and incorrect answers with explanations, and displays an encouraging result message.
5. **My Progress**
   - Persists quiz results in browser `localStorage` (no complex database or login required).
   - Shows total quizzes completed, average score, subject-level averages, previous quiz history, and personalized learning recommendations.

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Backend:** Express.js (`server.ts`)
- **AI Integration:** Google Gemini API (`@google/genai`)
- **Storage:** Browser `localStorage`

## Project Structure

```text
├── server.ts                       # Express server + /api/chat Gemini API route
├── index.html                      # HTML entry point & Google Fonts
├── src/
│   ├── App.tsx                     # Root layout & section navigation
│   ├── index.css                   # Tailwind CSS theme configuration
│   ├── types.ts                    # Shared TypeScript interfaces
│   ├── data/
│   │   └── learningContent.ts      # Subjects, topic notes, and 5-question quizzes
│   ├── utils/
│   │   └── storage.ts              # localStorage persistence & recommendations
│   └── components/
│       ├── Sidebar.tsx             # Responsive desktop & mobile navigation sidebar
│       ├── DashboardView.tsx       # Home dashboard & stats
│       ├── AiTutorView.tsx         # Gemini-powered chatbot tutor
│       ├── SubjectsView.tsx        # Python, Mathematics & Science lessons
│       ├── QuizView.tsx            # Interactive 5-question quiz & grading
│       └── ProgressView.tsx        # Score history & study recommendations
└── README.md
```

## How to Configure the Gemini API Key

1. Copy `.env.example` to `.env` in the project root:
   ```bash
   cp .env.example .env
   ```
2. Add your Gemini API key to `.env` (or configure `GEMINI_API_KEY` in **Settings > Secrets** when running in AI Studio):
   ```env
   GEMINI_API_KEY="your_actual_gemini_api_key_here"
   ```
   > **Security Note:** The API key is read only on the server inside `server.ts` (`process.env.GEMINI_API_KEY`) and is never sent to or exposed in the browser.

## How to Run the Project Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server (port 3000):**
   ```bash
   npm run dev
   ```
3. **Open in browser:**
   Visit `http://localhost:3000`.

4. **Build and run for production:**
   ```bash
   npm run build
   npm start
   ```
