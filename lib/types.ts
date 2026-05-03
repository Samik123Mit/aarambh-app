export type TestType = 'GRE' | 'GMAT' | 'IELTS' | 'CAT' | 'None'
export type Country = 'USA' | 'UK' | 'Canada' | 'Germany' | 'Australia' | 'India'
export type Tier = 'T1' | 'T2' | 'T3'

export interface UserProfile {
  name: string
  cgpa: number
  testType: TestType
  testScore: number
  workExp: number
  annualIncome: number // lakhs INR
  coBorrower: boolean
  targetCountry: Country
  targetCourse: string
  targetTier: Tier
}

export interface ProfileScores {
  academicStrength: number
  financialStrength: number
  riskScore: number
}

export interface TierResult {
  probability: number
  category: 'Stretch' | 'Match' | 'Safe'
  confidence: number
  exampleUnis: string[]
}

export interface AdmitResult {
  tier1: TierResult
  tier2: TierResult
  tier3: TierResult
}

export interface ROIResult {
  currency: string
  annualSalary: number
  annualSalaryINR: number
  tuitionCostINR: number
  livingCostINR: number
  totalCostINR: number
  breakEvenYears: number
  roiScore: number
  duration: number
  chartData: { year: number; income: number; cost: number }[]
}

export interface LoanResult {
  eligibleAmount: number
  emi: number
  interestRate: number
  tenureMonths: number
  riskBand: 'Low' | 'Medium' | 'High'
  totalInterest: number
  totalPayable: number
  emiToIncomeRatio: number
}

export interface StrategyPath {
  id: string
  name: string
  country: Country
  tier: Tier
  admitProbability: number
  roiScore: number
  riskScore: number
  decisionScore: number
  loanAmount: number
  isRecommended: boolean
  badge: 'Optimal' | 'Safe' | 'Risky' | 'Stretch'
}

export interface EngineOutput {
  scores: ProfileScores
  admit: AdmitResult
  roi: ROIResult
  loan: LoanResult
  strategies: StrategyPath[]
  insights: string[]
  summary: string
  improvements: string[]
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}
