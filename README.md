# 🛸 Mission Control — ISS Live Tracker & News Dashboard

A production-ready React + Vite SaaS dashboard featuring real-time ISS tracking, a breaking-news intelligence feed, and an AI chatbot powered by Qwen3-1.7B.

## ✨ Features

| Module | Highlights |
|---|---|
| **ISS Tracker** | Live position every 15s, trajectory polyline, speed via Haversine formula, astronaut crew |
| **News Dashboard** | NewsAPI feed, debounced search, sort, source-filter chart, 15-min cache |
| **AI Chatbot** | Qwen3-1.7B via HuggingFace, ISS-aware context, 30-msg persistence |
| **UI/UX** | Glassmorphism, Framer Motion, dark/light mode, responsive |

## 🚀 Quick Start

### 1. Clone & Install
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```
Edit `.env` and set:
- `VITE_NEWS_API_KEY` — get one free at [newsapi.org](https://newsapi.org/register)
- `VITE_AI_TOKEN` — your HuggingFace token

### 3. Run development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── charts/           # Recharts: ISSSpeedChart, NewsDistributionChart
├── components/       # Navbar, ISSMap, ISSStats, NewsCard, NewsGrid, ChatBot, etc.
├── context/          # ThemeContext, ISSContext, NewsContext
├── hooks/            # useISS, useNews
├── layouts/          # MainLayout
├── pages/            # ISSPage, NewsPage
├── services/         # issService, newsService, aiService
├── styles/           # index.css (Tailwind)
└── utils/            # haversine, localCache, debounce
```

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `VITE_NEWS_API_KEY`
   - `VITE_AI_TOKEN`
4. Deploy — Vercel auto-detects Vite

## 🛠️ Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v3** (glassmorphism design system)
- **React Router DOM** (SPA routing)
- **React Leaflet** (ISS map + trajectory)
- **Recharts** (speed trend + news distribution)
- **Framer Motion** (animations)
- **Axios** (HTTP requests)
- **React Hot Toast** (notifications)
- **React Markdown** (AI chat rendering)
- **Lucide React** (icons)

## 📡 APIs Used

| API | Purpose | Docs |
|---|---|---|
| `api.open-notify.org` | ISS position + astronauts | Free, no key |
| `newsapi.org` | Breaking news | Free tier: 100 req/day |
| `router.huggingface.co` | Qwen3-1.7B AI | HuggingFace token |
