# General Purpose AI Agent

## Overview

This monorepo contains a full‑stack AI assistant built with a modular architecture:

- **frontend/** – React + Vite application (npm).
- **backend/** – FastAPI server (Python, requirements.txt).
- **docker/** – Dockerfiles for backend and optional services.
- **docker‑compose.yml** – Local development stack (backend, Redis).
- **.env.example** – Environment variable placeholders (Supabase Cloud, OpenAI, Redis).

## Quick Start (local)

1. **Clone & install**
   ```bash
   git clone <repo-url>
   cd ai-agent
   # Frontend
   cd frontend
   npm install
   npm run dev
   # Backend (in another terminal)
   cd ../backend
   python -m venv venv
   source venv/bin/activate   # Windows: venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```

2. **Docker** (optional)
   ```bash
   docker compose up -d
   ```

3. **Environment** – copy `.env.example` to `.env` and fill in your keys.

## Architecture Highlights

- **LLM integration** via Gemini/OpenAI (handled in `backend/app/ai`).
- **Memory** – short‑term (in‑process) and long‑term (Redis, Supabase).
- **RAG** – Supabase Storage + pgvector for vector search.
- **Tool calling** – extensible `backend/app/tools` package.
- **Authentication** – Supabase Auth (JWT).

## Next Steps

Continue with Phase 2 to flesh out backend routes, AI orchestration, and frontend UI components.
