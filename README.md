<div align="center">

# 🎓 StudentPulse AI

### *Bridge the Gap Between Your Curriculum and Your Career*

An AI-powered student success, industry skill benchmarking, interactive analytics, and career-readiness platform built with **React**, **FastAPI**, **Supabase**, **Groq**, and **Google Gemini**.

<p align="center">
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-2563EB?style=for-the-badge&logo=open-source-initiative&logoColor=white" alt="MIT License" />
  </a>
  <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=0F172A" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/FastAPI-0.115+-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL_%26_RLS-3FCF8E?style=for-the-badge&logo=supabase&logoColor=0F172A" alt="Supabase" />
  <img src="https://img.shields.io/badge/Vercel-Ready-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel Ready" />
</p>

<p align="center">
  <a href="#-key-features">✨ Features</a> •
  <a href="#-screenshots">📸 Screenshots</a> •
  <a href="#%EF%B8%8F-tech-stack">🛠️ Tech Stack</a> •
  <a href="#%EF%B8%8F-architecture">🏗️ Architecture</a> •
  <a href="#-quick-start">🚀 Quick Start</a> •
  <a href="#-api-endpoints">📡 API</a> •
  <a href="#-testing">🧪 Testing</a> •
  <a href="#-license">📄 License</a>
</p>

</div>

---

## ✨ Key Features

| Module | What It Does |
| :--- | :--- |
| 🎯 **Skill Diagnostics & Gap Engine** | Evaluates proficiency against **464 industry competencies** across **4 core domains**, **15 job roles**, and **31 skills** using a deterministic Python scoring and weighted readiness engine. |
| 📊 **Interactive Analytics & What-If Simulator** | Switch between **Compare (Grouped Bar)**, **Gap Magnitude**, and **Radar** views; filter, search, sort, toggle series, click bars to inspect skills across synchronized charts, zoom assessment trends with `<Brush>`, and drag **What-If sliders** to preview projected readiness gains. |
| 📚 **Curriculum-to-Career Mapping** | Links enrolled college subjects (e.g., DBMS, OS, Java, Mathematics) to target role requirements and distinguishes syllabus exposure from assessment-verified mastery. |
| 🧭 **Personalized Learning Roadmap** | Generates prioritized **Immediate**, **Short-Term**, **Medium-Term**, and **Long-Term** milestones with study-hour estimates, progress sliders, and curated learning resources. |
| 🎙️ **Voice Mock Interviews** | Record spoken technical answers transcribed via **Groq Whisper** (`whisper-large-v3-turbo`) and evaluated with structured technical accuracy, clarity, and completeness rubrics. |
| 🏆 **College Exam Marks Tracker** | Supports customizable college exam formats (default `MSE1 + MSE2 + ESE` or custom components totaling 100%) with weighted scores, judgment tiers, and component comparisons. |
| 🐙 **GitHub Project Judge** | Inspects public GitHub repositories (`README.md`, recursive file extensions, detected tech stack) to score documentation, architecture footprint, and target-role alignment. |
| 🔐 **Secure Auth & Row-Level Security** | Powered by **Supabase Auth** (Email + optional Google OAuth), JWT verification in FastAPI, and PostgreSQL **Row-Level Security (RLS)** policies. |

---

## 📸 Screenshots

### 🏠 Landing Page & Live Platform Preview
<p align="center">
  <img src="docs/screenshots/landing-hero.png" alt="StudentPulse AI Landing Page and Platform Preview" width="100%" />
</p>

### 🧩 Core Capabilities & 4-Step Student Workflow
<p align="center">
  <img src="docs/screenshots/features-workflow.png" alt="StudentPulse AI Features and How It Works Workflow" width="100%" />
</p>

<table>
  <tr>
    <td align="center" width="50%">
      <strong>🎬 Interactive Platform Walkthrough</strong><br/><br/>
      <img src="docs/screenshots/demo-walkthrough.png" alt="How StudentPulse AI Works Modal" width="100%" />
    </td>
    <td align="center" width="50%">
      <strong>📡 FastAPI OpenAPI / Swagger Docs</strong><br/><br/>
      <img src="docs/screenshots/api-docs.png" alt="StudentPulse AI FastAPI Swagger Documentation" width="100%" />
    </td>
  </tr>
</table>

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **🎨 Frontend** | ![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white) ![React Router](https://img.shields.io/badge/React_Router_v7-CA4245?style=flat-square&logo=react-router&logoColor=white) ![Recharts](https://img.shields.io/badge/Recharts_2-2563EB?style=flat-square) ![Lucide](https://img.shields.io/badge/Lucide_Icons-0F172A?style=flat-square) |
| **⚡ Backend** | ![Python](https://img.shields.io/badge/Python_3.11+-3776AB?style=flat-square&logo=python&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white) ![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy_2.0-D71F00?style=flat-square&logo=sqlalchemy&logoColor=white) ![Pydantic](https://img.shields.io/badge/Pydantic_v2-E92063?style=flat-square&logo=pydantic&logoColor=white) ![Pytest](https://img.shields.io/badge/Pytest-0A9EDC?style=flat-square&logo=pytest&logoColor=white) |
| **🗄️ Database & Auth** | ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=0F172A) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![JWT](https://img.shields.io/badge/Supabase_JWT_%26_RLS-1D4ED8?style=flat-square) |
| **🤖 AI & Integrations** | ![Groq](https://img.shields.io/badge/Groq_GPT--OSS--120B_%26_Whisper-F55036?style=flat-square) ![Gemini](https://img.shields.io/badge/Google_Gemini_2.5_Flash-4285F4?style=flat-square&logo=google&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub_Repo_Inspector-181717?style=flat-square&logo=github&logoColor=white) |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U["🎓 Student Browser"] --> FE["⚛️ React + Vite + Recharts UI"]
    FE -- "Supabase Auth (JWT)" --> AUTH["🔐 Supabase Auth"]
    FE -- "REST API + Bearer JWT" --> API["⚡ FastAPI Backend"]
    API --> ENG["🧮 Deterministic Python Engines\n(Scoring • Gaps • Curriculum • Roadmap • Marks)"]
    API --> DB[("🐘 Supabase PostgreSQL + RLS")]
    API --> AI["🤖 Groq (Primary + Whisper)\n& Gemini 2.5 Flash Fallback"]
    API --> GH["🐙 GitHub Public API\n(Project Judge)"]
```

<details>
<summary><strong>📁 Project Directory Structure (click to expand)</strong></summary>

```text
StudentPulse/
├── api/
│   └── index.py                     # Vercel serverless FastAPI entrypoint
├── backend/
│   ├── app/
│   │   ├── algorithms/              # Deterministic engines: scoring, gap_analysis,
│   │   │                            # curriculum_mapping, roadmap_engine, academic_marks, project_evaluator
│   │   ├── api/                     # FastAPI routers: auth, profile, courses, careers, assessments,
│   │   │                            # intelligence, interviews, academic_marks, projects
│   │   ├── core/                    # Config, SQLAlchemy engine, Supabase JWT verification
│   │   ├── integrations/            # Groq / Gemini AI advisor & GitHub repository inspector
│   │   ├── models/                  # SQLAlchemy 2.0 ORM entities
│   │   ├── schemas/                 # Pydantic v2 request/response schemas
│   │   ├── seeds/                   # 464 competencies, 4 domains, 15 roles, 31 skills, 93 questions
│   │   └── services/                # Domain orchestration services
│   ├── tests/                       # Pytest unit & API integration tests
│   ├── main.py                      # FastAPI app entrypoint
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/                     # Authenticated fetch client (Supabase Bearer JWT)
│   │   ├── components/              # InteractiveCharts, BrandLogo, ProtectedRoute, StatusStates
│   │   ├── contexts/                # AuthContext (session, profile, signOut)
│   │   ├── hooks/                   # useAcademicOptions
│   │   ├── layouts/                 # Responsive DashboardLayout
│   │   ├── pages/                   # Landing, Auth, Onboarding, Dashboard, Career, Assessment,
│   │   │                            # MockInterview, SkillAnalysis, Curriculum, ExamMarks,
│   │   │                            # ProjectReview, Roadmap, Analytics, Profile & Settings
│   │   ├── services/                # Supabase JS client
│   │   ├── styles/                  # Design tokens & Tailwind v4 base styles
│   │   └── utils/                   # chartHelpers (simulation/filtering) & formatters
│   ├── tests/                       # Node unit tests (chartHelpers & formatters)
│   └── package.json
├── supabase/
│   └── migrations/
│       ├── 001_initial_schema.sql
│       ├── 002_rls_policies.sql
│       └── 003_interview_marks_projects.sql
├── docs/
│   └── screenshots/                 # README screenshots
├── vercel.json                      # Full-stack Vercel routing config
├── LICENSE                          # MIT License
└── README.md
```

</details>

---

## 🚀 Quick Start

### 📋 Prerequisites

- **Node.js** `20+` & `npm`
- **Python** `3.11+`
- A **[Supabase](https://supabase.com/)** project (PostgreSQL + Authentication)
- *(Optional)* **Groq API key** (`openai/gpt-oss-120b` & Whisper STT) and **Google Gemini API key** (`gemini-2.5-flash`) — deterministic Python fallbacks activate automatically when keys are not provided.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/rupeshranjan-kiet/StudentPulse.git
cd StudentPulse
```

### 2️⃣ Set Up Supabase Migrations

Open the **SQL Editor** in your Supabase project and execute the migrations in order:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_rls_policies.sql`
3. `supabase/migrations/003_interview_marks_projects.sql`

In **Authentication → Providers**, enable **Email** (and optionally **Google OAuth** with redirect URL `http://localhost:5173/auth/callback`).

### 3️⃣ Configure Environment Variables

Create `backend/.env`:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_JWT_SECRET=your-supabase-jwt-secret
DATABASE_URL=postgresql+psycopg://postgres:your-password@db.your-project-ref.supabase.co:5432/postgres
GROQ_API_KEY=your-groq-api-key
GROQ_MODEL=openai/gpt-oss-120b
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-2.5-flash
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 4️⃣ Install Dependencies & Seed Data

**Backend:**

```bash
cd backend
python -m venv .venv

# Windows:
.venv\Scripts\activate
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
python -m app.seeds.seed_data
```

**Frontend:**

```bash
cd frontend
npm install
```

### 5️⃣ Run Locally

**Terminal 1 — FastAPI Backend:**

```bash
cd backend
.venv\Scripts\python -m uvicorn main:app --reload --port 8000
```

**Terminal 2 — React Vite Frontend:**

```bash
cd frontend
npm run dev
```

- 🌐 **Frontend App:** `http://localhost:5173`
- 📡 **Swagger API Docs:** `http://localhost:8000/api/docs`

---

## 📡 API Endpoints

| Prefix | Description |
| :--- | :--- |
| `/api/health` | Backend, database, Supabase, Groq, and Gemini health checks |
| `/api/auth` | Authentication configuration status & current verified user |
| `/api/profile` | Student profile, academic metadata, and onboarding flow |
| `/api/courses` | Course catalog and student semester course management |
| `/api/careers`, `/api/job-roles`, `/api/skills`, `/api/competencies` | Career categories, 15 job roles, 31 skills, and 464+ industry competencies |
| `/api/assessments` | Diagnostic assessment generation, submission, scoring, and history |
| `/api/skill-analysis`, `/api/curriculum-mapping`, `/api/roadmap`, `/api/analytics` | Skill gap engine, curriculum alignment, roadmap tasks, and longitudinal analytics |
| `/api/interviews` | Voice mock interviews with Groq Whisper STT and AI evaluation |
| `/api/academic-marks` | Configurable college exam formats and subject marks scoring |
| `/api/projects` | GitHub repository inspection and career-alignment evaluation |

---

## 🧪 Testing

**Backend (Pytest unit & API integration tests):**

```bash
cd backend
.venv\Scripts\python -m pytest tests -v
```

**Frontend (Unit tests & production bundle verification):**

```bash
cd frontend
npm test
npm run build
```

---

## ☁️ Deployment

The repository includes [`vercel.json`](vercel.json) and [`api/index.py`](api/index.py) configured to build the Vite frontend (`frontend/dist`) and serve the FastAPI backend via `/api/*` serverless rewrites on **Vercel**.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for full details.

---

<div align="center">
  Built with ❤️ by <a href="https://github.com/rupeshranjan-kiet"><strong>Rupesh Ranjan (@rupeshranjan-kiet)</strong></a>
</div>
