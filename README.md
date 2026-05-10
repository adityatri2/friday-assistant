# F.R.I.D.A.Y. Voice AI Assistant

A cinematic, real-time AI voice assistant powered by LLaMA 3.1, Groq, Deepgram, and LiveKit.

## Features
- **Cinematic Frontend**: 3D Three.js neural core with Framer Motion animations.
- **Low Latency**: Sub-200ms end-to-end voice interaction.
- **Neural Reasoning**: Powered by LLaMA 3.1 8B/70B on Groq inference.
- **WebRTC**: Real-time audio transport via LiveKit.

## Structure
- `/frontend`: Vite + React + Three.js + Framer Motion.
- `/backend`: FastAPI + LiveKit Agents SDK + LangChain.

## Getting Started

### Backend
1. `cd backend`
2. `pip install -r requirements.txt`
3. Configure `.env` (use `.env.example` as a template).
4. `python -m app.main`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## Tech Stack
- **Frontend**: React, Three.js, Framer Motion, Lenis, TailwindCSS.
- **Backend**: Python, FastAPI, LiveKit, Groq, Deepgram.
- **Infrastructure**: LiveKit Cloud.
