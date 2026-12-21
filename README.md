# AI SmartLearn – AI-Powered Personalized Learning Platform & Chatbot Tutor

A simple, modern, beginner-friendly educational web application built as an **Artificial Intelligence Capstone Project** aligned with **UN Sustainable Development Goal 4 (SDG 4 – Quality Education)**.

---

## Project Details

| Field | Details |
| :--- | :--- |
| **Project Title** | AI SmartLearn – An AI-Powered Personalized Learning Platform and Chatbot Tutor |
| **Student Name** | Mishra Ayush Rakesh Kumar |
| **College** | Swayam Siddhi Degree Night College |
| **UN Goal Alignment** | SDG 4 – Quality Education |

---

## Features

- **Main Dashboard**
  - Welcome overview and short project description aligned with SDG 4.
  - Live summary cards showing **Total Subjects**, **Total Quizzes Completed**, and **Average Quiz Score**.
  - Quick-access buttons for the **AI Tutor** and **Quiz** sections.
  - Capstone project and student attribution details.

- **AI Chatbot Tutor**
  - Powered by the **Google Gemini API** (`@google/genai`) through a secure server-side Express endpoint (`/api/chat`).
  - Answers educational questions in simple, beginner-friendly language.
  - Supports subject focus filters (**All**, **Python Programming**, **Mathematics**, **Science**), multi-turn chat history, and quick starter prompts.
  - Displays a friendly error banner with a retry button if the API is unavailable.

- **Subject Learning**
  - Covers three core subjects: **Python Programming**, **Mathematics**, and **Science**.
  - Each subject includes **4 beginner-friendly topics** with clear explanations, code or formula examples, key takeaways, and one-click links to ask the AI Tutor or take a quiz.

- **Interactive Quiz Section**
  - **5 multiple-choice questions** per subject with **4 options** each.
  - Validates answers before submission, calculates score and percentage automatically, highlights correct and incorrect picks with explanations, and displays a friendly result message.

- **My Progress**
  - Persists quiz results directly in browser **`localStorage`** (no database or login required).
  - Displays total quizzes completed, overall average score, subject averages, a table of previous quiz results, and **personalized learning recommendations** based on quiz performance.

- **Responsive Design**
  - Clean white and light-blue theme with a collapsible mobile drawer and fixed desktop navigation sidebar.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide React
- **Backend:** Express.js (`server.ts`)
- **AI Integration:** Google Gemini API (`@google/genai` – `gemini-4-hydrogen`)
- **Storage:** Browser `localStorage`
- **Build Tool:** Vite

---

## Project Structure

```text
├── server.ts                       # Express server + /api/chat Gemini API route
├── index.html                      # HTML entry point & Google Fonts
├── package.json                    # Scripts and dependencies
├── .env.example                    # Example environment variables
├── src/
│   ├── App.tsx                     # Root layout & navigation state
│   ├── index.css                   # Tailwind CSS theme configuration
│   ├── types.ts                    # Shared TypeScript interfaces
│   ├── data/
│   │   └── learningContent.ts      # Subjects, topic notes, and 5-question quizzes
│   ├── utils/
│   │   └── storage.ts              # localStorage helpers & recommendations
│   └── components/
│       ├── Sidebar.tsx             # Responsive desktop & mobile navigation sidebar
│       ├── DashboardView.tsx       # Home dashboard & summary stats
│       ├── AiTutorView.tsx         # Gemini-powered chatbot tutor
│       ├── SubjectsView.tsx        # Python, Mathematics & Science lessons
│       ├── QuizView.tsx            # Interactive 5-question quiz & grading
│       └── ProgressView.tsx        # Score history & study recommendations
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**
- A **Google Gemini API key**

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure the Gemini API Key

Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

Open `.env` and add your Gemini API key:

```env
GEMINI_API_KEY="your_actual_gemini_api_key_here"
```

> **Note:** The API key is read securely on the backend inside `server.ts` (`process.env.GEMINI_API_KEY`) and is never exposed to the browser. Do **not** commit your `.env` file to GitHub.

### 4. Run the Application in Development

```bash
npm run dev
```

Open your browser and go to:

```text
http://localhost:3000
```

### 5. Build for Production

```bash
npm run build
npm start
```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Express + Vite development server on port `3000` |
| `npm run build` | Builds the React frontend for production into `dist/` |
| `npm start` | Runs the production server |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |

---

## Alignment with UN SDG 4 – Quality Education

**AI SmartLearn** supports inclusive and accessible education by providing:
- Free, on-demand concept explanations tailored for beginners.
- Instant quiz feedback with clear reasoning for every answer.
- Lightweight, browser-based progress tracking that runs without sign-up barriers or complex setup.

---

## License

This project was developed for academic demonstration as part of a college Artificial Intelligence Capstone Project.
