# आरम्भ Aarambh — AI Student Decision OS

> **From aspiration to admission to funding. One AI-native OS for every Indian student.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=flat-square)](https://aarambh-os.vercel.app/)
[![Built for](https://img.shields.io/badge/Built%20for-Poonawalla%20Fincorp-blue?style=flat-square)]()
[![TenzorX 2026](https://img.shields.io/badge/TenzorX-2026%20National%20AI%20Hackathon-orange?style=flat-square)]()

**Team:** The Innovators — Samiksha Mitra & Rupangkan Mazumdar  
**College:** Indian Institute of Technology, Guwahati

---

## 🚀 Run Locally (60 seconds)

```bash
git clone https://github.com/YOUR_USERNAME/aarambh-app.git
cd aarambh-app
npm install
npm run dev
```

Open → **http://localhost:3000**

> The app works **100% offline** — no API key needed.  
> Optional: Add Anthropic API key for AI-Enhanced Copilot.

---

## 🎯 What is Aarambh?

The average Indian higher-ed aspirant uses **11 disconnected tools** across 
discovery, test prep, application, visa, and finance — then meets a loan agent 
at the very end. Trust collapses at the last mile.

**Aarambh collapses all 11 tools into one AI-native experience.**  
The loan surfaces as a natural next step — never a cold pitch.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Smart Onboarding** | 4-step form: CGPA, test scores, income, goals |
| **Profile Intelligence** | Academic (0-100) · Financial (0-100) · Risk (0-100) |
| **Admit Probability** | Rule-based engine: Stretch / Match / Safe per tier |
| **ROI Oracle** | Salary vs. cost curves, break-even calculator, chart |
| **LoanFit Engine** | EMI formula, loan eligibility, risk band |
| **Strategy Engine** | Decision Score = 0.4×Admit + 0.4×ROI − 0.2×Risk |
| **Trade-off Radar** | Visual comparison across 5 paths |
| **What-If Simulator** | Live debounced sliders updating all 6 engines |
| **Explainability** | Contextual insights + improvement suggestions |
| **Journey Timeline** | 7-stage visual roadmap |
| **AI Copilot** | Hybrid offline + Anthropic API, toggle anytime |
| **PDF Export** | One-click "Download My Plan" |

---

## 🌍 Countries & Courses

**Countries:** USA · UK · Canada · Germany · Australia · India  
**Courses:** MS CS · MS Data Science/AI · MS Finance · MBA · MS Engineering · 
MBBS · Law · BBA · Design · Other

---

## 🔑 Optional: AI-Enhanced Copilot

```bash
cp .env.local.example .env.local
# Add: ANTHROPIC_API_KEY=sk-ant-...
```

Or paste your key directly in the app's Copilot Settings panel (⚙).  
**System works fully offline without a key.**

---

## 🧠 Engine Logic
Academic Strength  = CGPA/10 × 40  +  NormalisedTestScore × 40  +  WorkExp × 4
Financial Strength = IncomeBand(35) + CoBorrower(30) + LoanToIncomeRatio(35)
Admit Probability  = CGPABaseTable + TestBoost(GRE/GMAT/IELTS/CAT) + ExpBoost
ROI Break-even     = TotalCostINR ÷ AnnualSalaryINR
EMI                = P × r × (1+r)ⁿ ÷ ((1+r)ⁿ − 1)
Decision Score     = 0.4 × Admit%  +  0.4 × ROIScore  −  0.2 × RiskScore

---

## 🏗 Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Recharts** (Line, Bar, Radar charts)
- **jsPDF + html2canvas** (PDF export)
- **Anthropic SDK** (optional AI Copilot)

---

## 📁 Project Structure
aarambh-app/
├── app/
│   ├── api/copilot/route.ts    # Anthropic API proxy
│   ├── layout.tsx
│   ├── page.tsx                # SPA controller
│   └── globals.css
├── components/
│   ├── Onboarding.tsx          # 4-step form
│   ├── ProfileCard.tsx         # Scores + insights
│   ├── StrategyDashboard.tsx   # Table + radar
│   ├── ROIAnalysis.tsx         # ROI chart + LoanFit
│   ├── WhatIfSimulator.tsx     # Live sliders
│   ├── JourneyTimeline.tsx     # Timeline + PDF
│   └── AICopilot.tsx           # Hybrid chat
└── lib/
├── types.ts
├── engines.ts              # All formulas
└── copilotResponses.ts     # Offline responses

---

*Built with ❤️ for Poonawalla Fincorp · TenzorX 2026 National AI Hackathon*
