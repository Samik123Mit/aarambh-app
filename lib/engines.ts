import type {
  UserProfile, ProfileScores, AdmitResult, ROIResult,
  LoanResult, StrategyPath, EngineOutput, Country, Tier, TierResult
} from './types'

// ─── Country Data ──────────────────────────────────────────────────────────────
const COUNTRY: Record<Country, {
  currency: string
  fx: number
  tuition: Record<string, number>
  living: number
  salary: Record<string, number>
  duration: number
  rate: number
}> = {
  USA: {
    currency: 'USD', fx: 83,
    tuition: { 'MS Computer Science': 45000, 'MS Data Science / AI': 46000, 'MS Finance': 50000, 'MBA': 62000, 'MS Engineering': 40000, 'MBBS / Medical': 55000, 'Law (LLB/JD)': 55000, 'BBA / Undergrad': 35000, 'Design (UX/Product/Architecture)': 40000, 'Other': 40000 },
    living: 18000,
    salary: { 'MS Computer Science': 115000, 'MS Data Science / AI': 122000, 'MS Finance': 96000, 'MBA': 135000, 'MS Engineering': 102000, 'MBBS / Medical': 80000, 'Law (LLB/JD)': 92000, 'BBA / Undergrad': 65000, 'Design (UX/Product/Architecture)': 82000, 'Other': 76000 },
    duration: 2, rate: 11.5,
  },
  UK: {
    currency: 'GBP', fx: 105,
    tuition: { 'MS Computer Science': 28000, 'MS Data Science / AI': 30000, 'MS Finance': 32000, 'MBA': 46000, 'MS Engineering': 25000, 'MBBS / Medical': 35000, 'Law (LLB/JD)': 28000, 'BBA / Undergrad': 20000, 'Design (UX/Product/Architecture)': 22000, 'Other': 22000 },
    living: 14000,
    salary: { 'MS Computer Science': 48000, 'MS Data Science / AI': 54000, 'MS Finance': 56000, 'MBA': 66000, 'MS Engineering': 43000, 'MBBS / Medical': 36000, 'Law (LLB/JD)': 46000, 'BBA / Undergrad': 33000, 'Design (UX/Product/Architecture)': 36000, 'Other': 36000 },
    duration: 1, rate: 11.0,
  },
  Canada: {
    currency: 'CAD', fx: 62,
    tuition: { 'MS Computer Science': 22000, 'MS Data Science / AI': 25000, 'MS Finance': 28000, 'MBA': 40000, 'MS Engineering': 20000, 'MBBS / Medical': 30000, 'Law (LLB/JD)': 25000, 'BBA / Undergrad': 18000, 'Design (UX/Product/Architecture)': 20000, 'Other': 20000 },
    living: 16000,
    salary: { 'MS Computer Science': 92000, 'MS Data Science / AI': 96000, 'MS Finance': 82000, 'MBA': 102000, 'MS Engineering': 82000, 'MBBS / Medical': 72000, 'Law (LLB/JD)': 76000, 'BBA / Undergrad': 56000, 'Design (UX/Product/Architecture)': 62000, 'Other': 62000 },
    duration: 2, rate: 11.0,
  },
  Germany: {
    currency: 'EUR', fx: 90,
    tuition: { 'MS Computer Science': 3000, 'MS Data Science / AI': 3500, 'MS Finance': 5000, 'MBA': 22000, 'MS Engineering': 2500, 'MBBS / Medical': 3000, 'Law (LLB/JD)': 5000, 'BBA / Undergrad': 2000, 'Design (UX/Product/Architecture)': 5000, 'Other': 5000 },
    living: 12000,
    salary: { 'MS Computer Science': 58000, 'MS Data Science / AI': 62000, 'MS Finance': 56000, 'MBA': 72000, 'MS Engineering': 56000, 'MBBS / Medical': 52000, 'Law (LLB/JD)': 50000, 'BBA / Undergrad': 38000, 'Design (UX/Product/Architecture)': 44000, 'Other': 44000 },
    duration: 2, rate: 10.5,
  },
  Australia: {
    currency: 'AUD', fx: 55,
    tuition: { 'MS Computer Science': 36000, 'MS Data Science / AI': 38000, 'MS Finance': 40000, 'MBA': 50000, 'MS Engineering': 33000, 'MBBS / Medical': 46000, 'Law (LLB/JD)': 38000, 'BBA / Undergrad': 28000, 'Design (UX/Product/Architecture)': 30000, 'Other': 30000 },
    living: 22000,
    salary: { 'MS Computer Science': 92000, 'MS Data Science / AI': 96000, 'MS Finance': 86000, 'MBA': 102000, 'MS Engineering': 84000, 'MBBS / Medical': 76000, 'Law (LLB/JD)': 78000, 'BBA / Undergrad': 58000, 'Design (UX/Product/Architecture)': 65000, 'Other': 65000 },
    duration: 2, rate: 11.5,
  },
  India: {
    currency: 'INR', fx: 1,
    tuition: { 'MS Computer Science': 300000, 'MS Data Science / AI': 350000, 'MS Finance': 400000, 'MBA': 1500000, 'MS Engineering': 250000, 'MBBS / Medical': 500000, 'Law (LLB/JD)': 200000, 'BBA / Undergrad': 200000, 'Design (UX/Product/Architecture)': 300000, 'Other': 250000 },
    living: 180000,
    salary: { 'MS Computer Science': 1200000, 'MS Data Science / AI': 1400000, 'MS Finance': 1000000, 'MBA': 1800000, 'MS Engineering': 900000, 'MBBS / Medical': 800000, 'Law (LLB/JD)': 700000, 'BBA / Undergrad': 600000, 'Design (UX/Product/Architecture)': 700000, 'Other': 700000 },
    duration: 2, rate: 10.5,
  },
}

function getTuition(country: Country, course: string): number {
  return COUNTRY[country].tuition[course] ?? COUNTRY[country].tuition['Other']
}
function getSalary(country: Country, course: string): number {
  return COUNTRY[country].salary[course] ?? COUNTRY[country].salary['Other']
}

// ─── Academic Strength ────────────────────────────────────────────────────────
export function calcAcademic(p: UserProfile): number {
  let s = 0
  // CGPA: 0–40
  s += Math.min((p.cgpa / 10) * 40, 40)
  // Test score: 0–40
  if (p.testType === 'GRE')   s += Math.max(0, Math.min(((p.testScore - 260) / 80) * 40, 40))
  if (p.testType === 'GMAT')  s += Math.max(0, Math.min(((p.testScore - 200) / 600) * 40, 40))
  if (p.testType === 'IELTS') s += Math.max(0, Math.min(((p.testScore - 4) / 5) * 40, 40))
  if (p.testType === 'CAT')   s += Math.max(0, Math.min((p.testScore / 100) * 40, 40))
  // Work experience: 0–20
  s += Math.min(p.workExp * 4, 20)
  return Math.min(Math.round(s), 100)
}

// ─── Financial Strength ───────────────────────────────────────────────────────
export function calcFinancial(p: UserProfile): number {
  let s = 0
  // Income: 0–35
  if (p.annualIncome >= 25) s += 35
  else if (p.annualIncome >= 15) s += 28
  else if (p.annualIncome >= 8) s += 20
  else if (p.annualIncome >= 4) s += 12
  else s += 6
  // Co-borrower: +30
  if (p.coBorrower) s += 30
  // Loan-to-income: 0–35
  const loan = estimateLoan(p)
  const incomePa = p.annualIncome * 100000
  const ratio = incomePa > 0 ? loan / incomePa : 20
  if (ratio < 3) s += 35
  else if (ratio < 6) s += 25
  else if (ratio < 10) s += 15
  else if (ratio < 15) s += 8
  else s += 2
  return Math.min(Math.round(s), 100)
}

function estimateLoan(p: UserProfile): number {
  const c = COUNTRY[p.targetCountry]
  const tuition = getTuition(p.targetCountry, p.targetCourse)
  const total = (tuition + c.living) * c.duration * (p.targetCountry === 'India' ? 1 : c.fx)
  return Math.min(total, 7500000)
}

// ─── Risk Score ───────────────────────────────────────────────────────────────
export function calcRisk(p: UserProfile, fin: number, admit: number): number {
  const finRisk = (100 - fin) * 0.45
  const admitRisk = (100 - admit) * 0.3
  const incomeLakhs = p.annualIncome
  const loanLakhs = estimateLoan(p) / 100000
  const ratioRisk = Math.min((loanLakhs / Math.max(incomeLakhs, 1)) * 5, 25)
  return Math.min(Math.round(finRisk + admitRisk + ratioRisk), 100)
}

// ─── Admit Probability ────────────────────────────────────────────────────────
function admitBase(cgpa: number): { t1: number; t2: number; t3: number } {
  if (cgpa >= 9.5) return { t1: 72, t2: 90, t3: 97 }
  if (cgpa >= 9.0) return { t1: 58, t2: 82, t3: 94 }
  if (cgpa >= 8.5) return { t1: 42, t2: 72, t3: 90 }
  if (cgpa >= 8.0) return { t1: 28, t2: 60, t3: 86 }
  if (cgpa >= 7.5) return { t1: 16, t2: 48, t3: 80 }
  if (cgpa >= 7.0) return { t1: 8,  t2: 34, t3: 72 }
  if (cgpa >= 6.5) return { t1: 4,  t2: 22, t3: 60 }
  return { t1: 2, t2: 14, t3: 46 }
}

function testBoost(p: UserProfile): number {
  if (p.testType === 'GRE') {
    if (p.testScore >= 330) return 18
    if (p.testScore >= 320) return 12
    if (p.testScore >= 310) return 6
    if (p.testScore >= 300) return 2
    return -5
  }
  if (p.testType === 'GMAT') {
    if (p.testScore >= 720) return 18
    if (p.testScore >= 680) return 12
    if (p.testScore >= 640) return 6
    if (p.testScore >= 600) return 2
    return -5
  }
  if (p.testType === 'IELTS') {
    if (p.testScore >= 8.0) return 5
    if (p.testScore >= 7.0) return 2
    return -2
  }
  if (p.testType === 'CAT') {
    if (p.testScore >= 99) return 18
    if (p.testScore >= 95) return 12
    if (p.testScore >= 90) return 6
    return 0
  }
  return -8
}

const T1_UNIS: Record<Country, string[]> = {
  USA: ['MIT', 'Stanford', 'Carnegie Mellon'],
  UK: ['Oxford', 'Cambridge', 'Imperial'],
  Canada: ['UofT', 'UBC', 'McGill'],
  Germany: ['TU Munich', 'KIT', 'RWTH Aachen'],
  Australia: ['Melbourne', 'ANU', 'UNSW'],
  India: ['IIM-A', 'IIM-B', 'IIT Delhi'],
}
const T2_UNIS: Record<Country, string[]> = {
  USA: ['UT Austin', 'Purdue', 'Georgia Tech'],
  UK: ['Edinburgh', 'Manchester', 'Bristol'],
  Canada: ['Waterloo', 'Alberta', 'Queens'],
  Germany: ['Heidelberg', 'Humboldt', 'LMU'],
  Australia: ['Sydney', 'Queensland', 'Monash'],
  India: ['IIM-C', 'XLRI', 'ISB'],
}
const T3_UNIS: Record<Country, string[]> = {
  USA: ['ASU', 'UMass Amherst', 'SUNY Buffalo'],
  UK: ['Coventry', 'Brunel', 'Hertfordshire'],
  Canada: ['Dalhousie', 'Ryerson', 'Guelph'],
  Germany: ['Cologne', 'Kassel', 'Göttingen'],
  Australia: ['Deakin', 'Curtin', 'RMIT'],
  India: ['NMIMS', 'SCMHRD', 'KJ Somaiya'],
}

function toCategory(p: number): 'Stretch' | 'Match' | 'Safe' {
  if (p < 35) return 'Stretch'
  if (p < 65) return 'Match'
  return 'Safe'
}

export function calcAdmit(p: UserProfile): AdmitResult {
  const base = admitBase(p.cgpa)
  const boost = testBoost(p)
  const expBoost = Math.min(p.workExp * 3, 12)

  const t1 = Math.min(Math.max(Math.round(base.t1 + boost + expBoost), 2), 92)
  const t2 = Math.min(Math.max(Math.round(base.t2 + boost * 0.7 + expBoost), 10), 96)
  const t3 = Math.min(Math.max(Math.round(base.t3 + boost * 0.4 + expBoost * 0.5), 45), 99)

  const c = p.targetCountry
  const conf1 = t1 > 50 ? 82 : t1 > 25 ? 72 : 65
  const conf2 = t2 > 60 ? 85 : 75
  const conf3 = t3 > 70 ? 90 : 82

  return {
    tier1: { probability: t1, category: toCategory(t1), confidence: conf1, exampleUnis: T1_UNIS[c] },
    tier2: { probability: t2, category: toCategory(t2), confidence: conf2, exampleUnis: T2_UNIS[c] },
    tier3: { probability: t3, category: toCategory(t3), confidence: conf3, exampleUnis: T3_UNIS[c] },
  }
}

// ─── ROI Oracle ───────────────────────────────────────────────────────────────
export function calcROI(p: UserProfile): ROIResult {
  const c = COUNTRY[p.targetCountry]
  const tuition = getTuition(p.targetCountry, p.targetCourse)
  const salary = getSalary(p.targetCountry, p.targetCourse)
  const tuitionINR = tuition * c.duration * c.fx
  const livingINR = c.living * c.duration * c.fx
  const totalCostINR = tuitionINR + livingINR
  const salaryINR = salary * c.fx
  const breakEven = salaryINR > 0 ? totalCostINR / salaryINR : 99

  // ROI score: higher salary vs cost ratio = better score
  const annualNetINR = salaryINR - (totalCostINR / Math.max(c.duration, 1))
  const roiRaw = (annualNetINR / Math.max(totalCostINR / c.duration, 1)) * 50
  const roiScore = Math.min(Math.max(Math.round(roiRaw + 50), 10), 100)

  const chartData = Array.from({ length: 11 }, (_, yr) => ({
    year: yr,
    income: Math.round((salaryINR * yr) / 100000),
    cost: Math.round(totalCostINR / 100000),
  }))

  return {
    currency: c.currency,
    annualSalary: salary,
    annualSalaryINR: salaryINR,
    tuitionCostINR: tuitionINR,
    livingCostINR: livingINR,
    totalCostINR,
    breakEvenYears: +breakEven.toFixed(1),
    roiScore,
    duration: c.duration,
    chartData,
  }
}

// ─── LoanFit Engine ───────────────────────────────────────────────────────────
export function calcLoan(p: UserProfile): LoanResult {
  const c = COUNTRY[p.targetCountry]
  const tuition = getTuition(p.targetCountry, p.targetCourse)
  const totalCostINR = (tuition + c.living) * c.duration * (p.targetCountry === 'India' ? 1 : c.fx)

  // Eligibility
  let eligible = p.annualIncome * 100000 * 20
  if (p.coBorrower) eligible *= 1.5
  const academic = calcAcademic(p)
  if (academic >= 80) eligible *= 1.2
  eligible = Math.min(Math.round(eligible), 7500000)

  const loanAmt = Math.min(totalCostINR, eligible)
  const rate = c.rate
  const tenure = p.targetCountry === 'India' ? 84 : 120
  const r = rate / 1200
  const emi = Math.round((loanAmt * r * Math.pow(1 + r, tenure)) / (Math.pow(1 + r, tenure) - 1))
  const totalPay = emi * tenure
  const totalInt = totalPay - loanAmt

  const monthlyIncome = (p.annualIncome * 100000) / 12
  const emiRatio = monthlyIncome > 0 ? (emi / monthlyIncome) * 100 : 100
  const risk: 'Low' | 'Medium' | 'High' = emiRatio < 25 ? 'Low' : emiRatio < 45 ? 'Medium' : 'High'

  return {
    eligibleAmount: eligible,
    emi,
    interestRate: rate,
    tenureMonths: tenure,
    riskBand: risk,
    totalInterest: Math.round(totalInt),
    totalPayable: Math.round(totalPay),
    emiToIncomeRatio: Math.round(emiRatio),
  }
}

// ─── Strategy Engine ──────────────────────────────────────────────────────────
function altCountry(c: Country): Country {
  const alts: Record<Country, Country> = { USA: 'Canada', UK: 'Germany', Canada: 'USA', Germany: 'UK', Australia: 'Canada', India: 'Germany' }
  return alts[c]
}

function strategyROI(country: Country, p: UserProfile): number {
  const mock: UserProfile = { ...p, targetCountry: country }
  return calcROI(mock).roiScore
}

function strategyRisk(country: Country, tier: Tier, p: UserProfile, admit: number): number {
  const fin = calcFinancial(p)
  return calcRisk({ ...p, targetCountry: country }, fin, admit)
}

function badge(dec: number, risk: number): 'Optimal' | 'Safe' | 'Risky' | 'Stretch' {
  if (dec >= 68 && risk < 40) return 'Optimal'
  if (dec >= 55 && risk < 60) return 'Safe'
  if (dec >= 45 && risk >= 60) return 'Risky'
  return 'Stretch'
}

export function calcStrategies(p: UserProfile, admit: AdmitResult): StrategyPath[] {
  const alt = altCountry(p.targetCountry)

  const defs: { id: string; name: string; country: Country; tier: Tier; admitP: number }[] = [
    { id: 's1', name: `${p.targetCountry} — Tier 1 (Reach)`,   country: p.targetCountry, tier: 'T1', admitP: admit.tier1.probability },
    { id: 's2', name: `${p.targetCountry} — Tier 2 (Target)`,  country: p.targetCountry, tier: 'T2', admitP: admit.tier2.probability },
    { id: 's3', name: `${p.targetCountry} — Tier 3 (Safety)`,  country: p.targetCountry, tier: 'T3', admitP: admit.tier3.probability },
    { id: 's4', name: `${alt} — Tier 2 (Alt Country)`,          country: alt,              tier: 'T2', admitP: Math.min(admit.tier2.probability + 8, 96) },
    { id: 's5', name: `India — Top Domestic`,                   country: 'India',          tier: 'T1', admitP: admit.tier2.probability },
  ]

  const paths: StrategyPath[] = defs.map(d => {
    const roi = strategyROI(d.country, p)
    const risk = strategyRisk(d.country, d.tier, p, d.admitP)
    const dec = Math.round(0.4 * d.admitP + 0.4 * roi - 0.2 * risk)
    const loanAmt = calcLoan({ ...p, targetCountry: d.country }).eligibleAmount
    return {
      id: d.id,
      name: d.name,
      country: d.country,
      tier: d.tier,
      admitProbability: d.admitP,
      roiScore: roi,
      riskScore: risk,
      decisionScore: Math.min(Math.max(dec, 5), 99),
      loanAmount: loanAmt,
      isRecommended: false,
      badge: badge(dec, risk),
    }
  })

  // Mark recommended
  const best = paths.reduce((a, b) => b.decisionScore > a.decisionScore ? b : a)
  best.isRecommended = true
  return paths.sort((a, b) => b.decisionScore - a.decisionScore)
}

// ─── Insights & Summary ───────────────────────────────────────────────────────
function buildInsights(p: UserProfile, scores: ProfileScores, admit: AdmitResult): string[] {
  const ins: string[] = []
  if (p.cgpa < 7.5) ins.push('Your CGPA limits Tier-1 access — a CGPA above 8.0 significantly improves chances.')
  if (p.testType === 'GRE' && p.testScore < 310) ins.push('A GRE score below 310 reduces Tier-1 probability by ~15 percentage points.')
  if (p.testType === 'GMAT' && p.testScore < 650) ins.push('A GMAT below 650 limits access to top business programs.')
  if (!p.coBorrower && scores.financialStrength < 45) ins.push('Adding a co-borrower improves loan eligibility by up to 50%.')
  if (p.annualIncome < 5) ins.push('Income below ₹5L/yr places you in high EMI-to-income risk territory.')
  if (scores.riskScore > 65) ins.push('Financial risk is elevated — consider Germany for lower-cost education.')
  if (p.workExp === 0 && (p.targetCourse === 'MBA' || p.targetCourse === 'MS Finance')) ins.push('MBA/Finance programs strongly prefer 2+ years of work experience.')
  if (admit.tier1.probability < 25 && p.targetTier === 'T1') ins.push('Tier-1 probability is below 25% — build a balanced university list with Tier-2 targets.')
  if (scores.academicStrength >= 80) ins.push('Strong academic profile — you qualify for merit scholarships at several target schools.')
  if (p.targetCountry === 'Germany' || p.targetCountry === 'India') ins.push('Excellent cost-efficiency choice — break-even within 2–3 years of graduation.')
  return ins.slice(0, 5)
}

function buildImprovements(p: UserProfile, scores: ProfileScores): string[] {
  const imp: string[] = []
  if (p.testType === 'GRE' && p.testScore < 320) imp.push('Increase GRE to 320+ → unlocks 15% higher Tier-1 probability')
  if (p.testType === 'GMAT' && p.testScore < 700) imp.push('Increase GMAT to 700+ → opens top MBA programs significantly')
  if (p.cgpa < 8.0) imp.push('CGPA above 8.0 adds ~14 points to academic strength score')
  if (!p.coBorrower) imp.push('Add a co-borrower → loan eligibility jumps 50%, risk band improves')
  if (p.workExp < 2) imp.push('2+ years work experience adds ~8 points to admit probability')
  if (scores.financialStrength < 50) imp.push('Increasing family income documentation strengthens loan approval')
  return imp.slice(0, 4)
}

function buildSummary(p: UserProfile, scores: ProfileScores, strategies: StrategyPath[]): string {
  const best = strategies[0]
  const strength = scores.academicStrength >= 75 ? 'strong' : scores.academicStrength >= 55 ? 'solid' : 'developing'
  const fin = scores.financialStrength >= 65 ? 'healthy' : scores.financialStrength >= 45 ? 'manageable' : 'stretched'
  return `${p.name}, your academic profile is ${strength} (${scores.academicStrength}/100) with ${fin} financial standing (${scores.financialStrength}/100). Your highest-scoring path is ${best?.name || 'Tier-2 Target'} with a decision score of ${best?.decisionScore}/100. ${best?.badge === 'Optimal' ? 'This is an excellent risk-reward match.' : best?.badge === 'Safe' ? 'This path balances safety and returns well.' : 'Consider lower-risk alternatives for better stability.'} ${scores.riskScore > 60 ? 'Reduce financial risk by exploring co-borrower options or Germany as an alternative.' : 'Your financial risk is within acceptable range.'}`
}

// ─── Master Compute ───────────────────────────────────────────────────────────
export function computeEngines(p: UserProfile): EngineOutput {
  const academic = calcAcademic(p)
  const admit = calcAdmit(p)
  const financial = calcFinancial(p)
  const risk = calcRisk(p, financial, admit.tier2.probability)
  const scores: ProfileScores = { academicStrength: academic, financialStrength: financial, riskScore: risk }
  const roi = calcROI(p)
  const loan = calcLoan(p)
  const strategies = calcStrategies(p, admit)
  const insights = buildInsights(p, scores, admit)
  const improvements = buildImprovements(p, scores)
  const summary = buildSummary(p, scores, strategies)
  return { scores, admit, roi, loan, strategies, insights, summary, improvements }
}
