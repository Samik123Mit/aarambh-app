import type { UserProfile, EngineOutput } from './types'

export function getOfflineResponse(msg: string, p: UserProfile, e: EngineOutput): string {
  const q = msg.toLowerCase()

  if (/admit|chance|probab|get in|accept|university|uni/.test(q)) {
    const t1 = e.admit.tier1.probability
    const t2 = e.admit.tier2.probability
    if (t1 >= 60) return `Great news, ${p.name}! You have a ${t1}% chance at Tier-1 and ${t2}% at Tier-2 in ${p.targetCountry}. Apply to 3–4 Tier-1 schools confidently. Universities like ${e.admit.tier1.exampleUnis.join(', ')} are realistic targets.`
    if (t1 >= 30) return `You have a ${t1}% shot at Tier-1 and ${t2}% at Tier-2 in ${p.targetCountry}. I'd recommend a balanced list: 2 Tier-1, 3 Tier-2, 2 safety schools. ${e.admit.tier2.exampleUnis.join(', ')} are strong match targets.`
    return `Tier-1 probability is ${t1}% — challenging but possible. Focus applications on Tier-2 (${t2}%), where ${e.admit.tier2.exampleUnis.join(', ')} are realistic. Improving your ${p.cgpa < 8 ? 'CGPA' : 'test score'} can unlock better options.`
  }

  if (/loan|emi|borrow|financ|money|fund|eligible/.test(q)) {
    const l = e.loan
    const amt = (l.eligibleAmount / 100000).toFixed(0)
    const emiStr = Math.round(l.emi).toLocaleString()
    const risk = l.riskBand
    const riskTip = risk === 'High' ? ' Adding a co-borrower would reduce EMI burden significantly.' : risk === 'Medium' ? ' Your EMI-to-income ratio is manageable — avoid lifestyle inflation post-graduation.' : ' Excellent EMI-to-income ratio. You have strong repayment capacity.'
    return `Poonawalla Fincorp can offer up to ₹${amt}L for ${p.targetCountry}. Your EMI: ₹${emiStr}/month over ${l.tenureMonths / 12} years at ${l.interestRate}% p.a. Risk Band: ${risk}.${riskTip}`
  }

  if (/roi|return|worth|salary|earn|career|job|pay/.test(q)) {
    const r = e.roi
    const sal = r.annualSalary.toLocaleString()
    const salINR = (r.annualSalaryINR / 100000).toFixed(0)
    const total = (r.totalCostINR / 100000).toFixed(0)
    return `In ${p.targetCountry}, expect ~${r.currency} ${sal}/yr (₹${salINR}L) post-graduation in ${p.targetCourse}. Total education cost: ₹${total}L. Break-even: ${r.breakEvenYears} years. ROI Score: ${r.roiScore}/100. ${r.roiScore >= 70 ? 'Excellent return on investment.' : r.roiScore >= 50 ? 'Good long-term value.' : 'Consider lower-cost alternatives for better ROI.'}`
  }

  if (/strateg|best|recommend|option|path|choose|which|compare/.test(q)) {
    const best = e.strategies[0]
    return `Your highest-scoring path is **${best.name}** with a Decision Score of ${best.decisionScore}/100. It offers ${best.admitProbability}% admit probability, ROI Score ${best.roiScore}, and risk score ${best.riskScore}. Badge: ${best.badge}. ${best.isRecommended ? 'This is your recommended path based on the optimal Admit × ROI − Risk formula.' : ''}`
  }

  if (/german|cheap|afford|low.?cost|europe/.test(q)) {
    return `Germany is a hidden gem — public university tuition averages just €2,500–5,000/year (vs $45,000 in USA). Living costs ~€12,000/yr. Salary potential ~€55,000–62,000/yr. Break-even in under 2 years. If minimising debt is a priority, Germany deserves serious consideration.`
  }

  if (/india|domestic|iim|iit|cat/.test(q)) {
    return `India's top MBA programs (IIM-A/B/C, ISB) offer exceptional ROI — starting salaries of ₹18–25L/yr with tuition of ₹15–20L. Break-even in under 2 years. Strong choice if you prefer domestic careers or want to minimise exchange rate risk.`
  }

  if (/improv|increas|better|boost|raise|score/.test(q)) {
    if (e.improvements.length > 0) return `Top improvement actions for your profile:\n${e.improvements.map((i, n) => `${n + 1}. ${i}`).join('\n')}`
    return `Your profile is already strong! Focus on: 1) Applying early to increase admit odds, 2) Securing strong recommendations, 3) Tailoring SOPs to each university's specific values.`
  }

  if (/risk|safe|dangerou|worried/.test(q)) {
    const r = e.scores.riskScore
    if (r > 65) return `Your financial risk score is ${r}/100 — elevated. Key risks: ${e.insights.filter(i => i.includes('risk') || i.includes('income') || i.includes('borrow')).join(' ')}.  Mitigation: add co-borrower, target lower-cost countries (Germany/India), or aim for scholarship-heavy universities.`
    return `Your risk score is ${r}/100 — ${r < 40 ? 'low, well within safe parameters' : 'moderate and manageable'}. Your EMI-to-income ratio is ${e.loan.emiToIncomeRatio}%. Standard advice: maintain 3 months' EMI as liquid emergency fund post-admission.`
  }

  if (/hello|hi|hey|namaste|start|help/.test(q)) {
    return `Hello ${p.name}! I'm your Aarambh Copilot. Your profile shows Academic Strength ${e.scores.academicStrength}/100 and Financial Strength ${e.scores.financialStrength}/100 for ${p.targetCourse} in ${p.targetCountry}. Ask me about admit chances, ROI, loan eligibility, strategy recommendations, or what-if scenarios!`
  }

  // Default — profile summary
  const s = e.scores
  const best = e.strategies[0]
  return `Based on your profile: Academic ${s.academicStrength}/100 · Financial ${s.financialStrength}/100 · Risk ${s.riskScore}/100. Recommended path: ${best?.name} (Score: ${best?.decisionScore}/100). ${e.insights[0] || 'Strong profile overall.'} Ask me about admits, ROI, loans, or strategy comparisons!`
}

export const SUGGESTED_QUESTIONS = [
  'What are my Tier-1 chances?',
  'How much loan can I get?',
  'Is this country worth the ROI?',
  'What is my best strategy?',
  'How can I improve my profile?',
  'How does Germany compare?',
]
