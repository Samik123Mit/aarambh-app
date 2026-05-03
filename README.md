# Aarambh – AI Student Decision OS

> **From aspiration to admission to funding. One AI-native OS for every Indian student.**

Built for **Poonawalla Fincorp · TenzorX 2026 National AI Hackathon**  
Team: **The Innovators** — Samiksha Mitra & Rupangkan Mazumdar, IIT Guwahati

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Set up Anthropic API for AI Copilot
cp .env.local.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# 3. Run locally
npm run dev

# 4. Open browser
open http://localhost:3000
```

**The app works 100% offline without an API key.**  
API key only needed for the optional AI-Enhanced Copilot mode.

---

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** (utility-first styling)
- **Recharts** (interactive charts)
- **jsPDF + html2canvas** (PDF export)
- **Anthropic SDK** (optional AI Copilot)

---

## Features

| Feature | Status |
|---|---|
| 4-step smart onboarding | ✅ |
| Academic / Financial / Risk scoring | ✅ |
| Admit probability engine (tier-based) | ✅ |
| ROI Oracle with break-even chart | ✅ |
| LoanFit engine (EMI formula) | ✅ |
| Strategy comparison table | ✅ |
| Trade-off radar visualization | ✅ |
| What-If simulator (debounced) | ✅ |
| Journey timeline | ✅ |
| AI Copilot (offline + API hybrid) | ✅ |
| PDF export ("Download My Plan") | ✅ |
| Profile insights + improvement tips | ✅ |

---

## Countries Supported

USA · UK · Canada · Germany · Australia · India

## Courses Supported

MS CS · MS Data Science/AI · MS Finance · MBA · MS Engineering · MBBS · Law · BBA · Design · Other

---

## Deploying to Vercel

```bash
npx vercel
```

Add `ANTHROPIC_API_KEY` as an environment variable in Vercel dashboard for AI Copilot support.

---

## Project Structure

```
aarambh-app/
├── app/
│   ├── api/copilot/route.ts    # Anthropic API proxy
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # SPA controller
│   └── globals.css
├── components/
│   ├── Onboarding.tsx           # 4-step form
│   ├── ProfileCard.tsx          # Scores + insights
│   ├── StrategyDashboard.tsx    # Strategy table + radar
│   ├── ROIAnalysis.tsx          # ROI chart + LoanFit
│   ├── WhatIfSimulator.tsx      # Live sliders
│   ├── JourneyTimeline.tsx      # Timeline + PDF export
│   └── AICopilot.tsx            # Chat copilot
├── lib/
│   ├── types.ts                 # TypeScript interfaces
│   ├── engines.ts               # All calculation logic
│   └── copilotResponses.ts      # Offline copilot logic
└── .env.local.example
```

---

*Built with ❤️ for Poonawalla Fincorp · TenzorX 2026*
