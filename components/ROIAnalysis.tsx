'use client'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts'
import type { UserProfile, EngineOutput } from '@/lib/types'

interface Props { profile: UserProfile; engines: EngineOutput }

function InfoRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`flex justify-between items-center py-2 border-b border-border last:border-0 ${highlight ? 'bg-blue-50 -mx-1 px-1 rounded' : ''}`}>
      <span className="text-xs text-muted">{label}</span>
      <span className={`text-sm font-semibold ${highlight ? 'text-primary-light' : 'text-text-main'}`}>{value}</span>
    </div>
  )
}

function RiskBand({ band }: { band: 'Low' | 'Medium' | 'High' }) {
  const cfg = { Low: { color: '#22C55E', bg: 'bg-green-50', text: 'text-green-700', msg: 'Strong repayment capacity.' },
    Medium: { color: '#F59E0B', bg: 'bg-amber-50', text: 'text-amber-700', msg: 'Manageable — avoid lifestyle inflation post-graduation.' },
    High: { color: '#EF4444', bg: 'bg-red-50', text: 'text-red-700', msg: 'EMI is a high % of income. Consider a co-borrower or lower-cost country.' } }[band]
  return (
    <div className={`${cfg.bg} rounded-xl p-3 border-l-4`} style={{ borderColor: cfg.color }}>
      <div className={`font-bold text-sm ${cfg.text}`}>{band} Risk</div>
      <div className={`text-xs mt-0.5 ${cfg.text}`}>{cfg.msg}</div>
    </div>
  )
}

export default function ROIAnalysis({ profile, engines }: Props) {
  const { roi, loan } = engines
  const fmtINR = (v: number) => `₹${(v / 100000).toFixed(1)}L`
  const fmtINRK = (v: number) => `₹${Math.round(v / 1000)}K`

  return (
    <div className="space-y-4">
      {/* ROI headline */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Post-Grad Salary', value: `${roi.currency} ${roi.annualSalary.toLocaleString()}/yr`, sub: `≈ ${fmtINR(roi.annualSalaryINR)} / yr`, color: '#22C55E' },
          { label: 'Total Investment', value: fmtINR(roi.totalCostINR), sub: `${roi.duration} year program`, color: '#1E3A8A' },
          { label: 'Break-Even', value: `${roi.breakEvenYears} yrs`, sub: `ROI Score: ${roi.roiScore}/100`, color: roi.breakEvenYears <= 3 ? '#22C55E' : roi.breakEvenYears <= 6 ? '#F59E0B' : '#EF4444' },
        ].map(item => (
          <div key={item.label} className="card text-center">
            <div className="text-xs text-muted mb-1">{item.label}</div>
            <div className="font-bold text-base" style={{ color: item.color }}>{item.value}</div>
            <div className="text-xs text-muted mt-0.5">{item.sub}</div>
          </div>
        ))}
      </div>

      {/* ROI Chart */}
      <div className="card">
        <h3 className="font-bold text-text-main text-sm mb-1">Cumulative Income vs. Total Investment (₹L)</h3>
        <p className="text-xs text-muted mb-3">Break-even point = where income line crosses investment line</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={roi.chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="year" label={{ value: 'Years after graduation', position: 'insideBottom', offset: -2, fontSize: 10, fill: '#94a3b8' }} tick={{ fontSize: 10, fill: '#64748b' }} />
            <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
            <Tooltip formatter={(v: number, name: string) => [`₹${v}L`, name === 'income' ? 'Cumulative Income' : 'Total Investment']} labelFormatter={(l: number) => `Year ${l}`} />
            <Legend formatter={(v: string) => v === 'income' ? 'Cumulative Income' : 'Total Investment'} wrapperStyle={{ fontSize: 11 }} />
            <ReferenceLine x={Math.ceil(roi.breakEvenYears)} stroke="#B85042" strokeDasharray="4 4" label={{ value: `Break-even ~${roi.breakEvenYears}yr`, position: 'top', fontSize: 10, fill: '#B85042' }} />
            <Line type="monotone" dataKey="income" stroke="#22C55E" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="cost" stroke="#1E3A8A" strokeWidth={2} strokeDasharray="5 5" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Cost breakdown */}
      <div className="card">
        <h3 className="font-bold text-text-main text-sm mb-3">Investment Breakdown</h3>
        <InfoRow label="Tuition Cost" value={fmtINR(roi.tuitionCostINR)} />
        <InfoRow label="Living Cost" value={fmtINR(roi.livingCostINR)} />
        <InfoRow label="Total Investment" value={fmtINR(roi.totalCostINR)} highlight />
        <InfoRow label="Annual Salary (local)" value={`${roi.currency} ${roi.annualSalary.toLocaleString()}`} />
        <InfoRow label="Annual Salary (INR)" value={fmtINR(roi.annualSalaryINR)} />
        <InfoRow label="Program Duration" value={`${roi.duration} year${roi.duration > 1 ? 's' : ''}`} />
      </div>

      {/* LoanFit */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-text-main text-sm">LoanFit Engine</h3>
          <span className="text-xs text-accent font-semibold bg-primary px-2 py-0.5 rounded-full">Poonawalla Fincorp</span>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xs text-muted mb-1">Max Eligible Loan</div>
            <div className="text-xl font-black text-primary-light">{fmtINR(loan.eligibleAmount)}</div>
          </div>
          <div className="bg-slate-50 rounded-xl p-3 text-center">
            <div className="text-xs text-muted mb-1">Monthly EMI</div>
            <div className="text-xl font-black text-primary">₹{Math.round(loan.emi).toLocaleString()}</div>
          </div>
        </div>
        <InfoRow label="Interest Rate (p.a.)" value={`${loan.interestRate}%`} />
        <InfoRow label="Loan Tenure" value={`${loan.tenureMonths / 12} years`} />
        <InfoRow label="Total Interest" value={fmtINR(loan.totalInterest)} />
        <InfoRow label="Total Payable" value={fmtINR(loan.totalPayable)} highlight />
        <InfoRow label="EMI-to-Income Ratio" value={`${loan.emiToIncomeRatio}%`} />
        <div className="mt-3">
          <RiskBand band={loan.riskBand} />
        </div>
        {loan.emiToIncomeRatio > 40 && (
          <div className="mt-3 bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700">
            ⚠️ <strong>EMI Warning:</strong> Your EMI is {loan.emiToIncomeRatio}% of monthly income. Financial planners recommend keeping EMI below 40% of income. Consider adding a co-borrower or choosing a longer tenure.
          </div>
        )}
      </div>

      {/* EMI formula note */}
      <div className="card bg-slate-50 border-dashed text-xs text-muted">
        <strong className="text-text-main">EMI Formula:</strong> P × r × (1+r)ⁿ / ((1+r)ⁿ − 1)<br />
        where P = Principal, r = Monthly Interest Rate, n = Number of Months
      </div>
    </div>
  )
}
