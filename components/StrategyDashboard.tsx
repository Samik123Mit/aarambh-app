'use client'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts'
import type { EngineOutput, UserProfile } from '@/lib/types'

interface Props { profile: UserProfile; engines: EngineOutput }

function BadgePill({ badge }: { badge: string }) {
  const cls = badge === 'Optimal' ? 'badge-optimal' : badge === 'Safe' ? 'badge-safe' : badge === 'Risky' ? 'badge-risky' : 'badge-stretch'
  return <span className={cls}>{badge}</span>
}

function ScoreDot({ value, max = 100 }: { value: number; max?: number }) {
  const pct = (value / max) * 100
  const color = pct >= 65 ? '#22C55E' : pct >= 40 ? '#F59E0B' : '#EF4444'
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
      <span className="font-semibold text-text-main">{value}</span>
    </div>
  )
}

export default function StrategyDashboard({ profile, engines }: Props) {
  const { strategies, summary } = engines
  const best = strategies[0]

  const radarData = [
    { axis: 'Admit %', ...Object.fromEntries(strategies.map(s => [s.id, s.admitProbability])) },
    { axis: 'ROI', ...Object.fromEntries(strategies.map(s => [s.id, s.roiScore])) },
    { axis: 'Decision', ...Object.fromEntries(strategies.map(s => [s.id, s.decisionScore])) },
    { axis: 'Safety', ...Object.fromEntries(strategies.map(s => [s.id, 100 - s.riskScore])) },
  ]

  const COLORS = ['#1E3A8A', '#22D3EE', '#22C55E', '#F59E0B', '#B85042']

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="card-dark">
        <p className="text-xs font-semibold text-accent uppercase tracking-widest mb-1">Recommended Strategy</p>
        <h2 className="text-xl font-bold text-white mb-1">{best?.name}</h2>
        <p className="text-slate-300 text-sm">Decision Score: <span className="text-accent font-bold text-lg">{best?.decisionScore}</span>/100 · {best?.badge}</p>
        <p className="text-slate-400 text-xs mt-2 leading-relaxed">{summary}</p>
      </div>

      {/* Strategy table */}
      <div className="card overflow-x-auto">
        <h3 className="font-bold text-text-main text-sm mb-3">All Strategy Paths Compared</h3>
        <table className="w-full text-xs min-w-[540px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left pb-2 text-muted font-medium">Path</th>
              <th className="text-center pb-2 text-muted font-medium">Admit %</th>
              <th className="text-center pb-2 text-muted font-medium">ROI</th>
              <th className="text-center pb-2 text-muted font-medium">Risk</th>
              <th className="text-center pb-2 text-muted font-medium">Decision</th>
              <th className="text-center pb-2 text-muted font-medium">Badge</th>
            </tr>
          </thead>
          <tbody>
            {strategies.map((s, i) => (
              <tr key={s.id}
                className={`border-b border-border last:border-0 transition-colors ${s.isRecommended ? 'bg-blue-50' : 'hover:bg-slate-50'}`}>
                <td className="py-2.5 pr-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[i] }} />
                    <span className={`font-medium ${s.isRecommended ? 'text-primary-light' : 'text-text-main'}`}>{s.name}</span>
                    {s.isRecommended && <span className="text-xs bg-primary-light text-white px-1.5 py-0.5 rounded-full font-semibold">★ Best</span>}
                  </div>
                </td>
                <td className="py-2.5 text-center"><ScoreDot value={s.admitProbability} /></td>
                <td className="py-2.5 text-center"><ScoreDot value={s.roiScore} /></td>
                <td className="py-2.5 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.riskScore > 60 ? '#EF4444' : s.riskScore > 35 ? '#F59E0B' : '#22C55E' }} />
                    <span className="font-semibold text-text-main">{s.riskScore}</span>
                  </div>
                </td>
                <td className="py-2.5 text-center">
                  <span className="font-bold text-primary-light text-sm">{s.decisionScore}</span>
                </td>
                <td className="py-2.5 text-center"><BadgePill badge={s.badge} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-muted mt-2">Decision Score = 0.4 × Admit% + 0.4 × ROI − 0.2 × Risk</p>
      </div>

      {/* Trade-off radar */}
      <div className="card">
        <h3 className="font-bold text-text-main text-sm mb-1">Trade-off Visualization</h3>
        <p className="text-xs text-muted mb-3">Higher area = better overall strategy fit</p>
        <ResponsiveContainer width="100%" height={220}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11, fill: '#64748b' }} />
            <Tooltip formatter={(v: number) => [`${v}`, '']} />
            {strategies.slice(0, 3).map((s, i) => (
              <Radar key={s.id} name={s.name} dataKey={s.id}
                stroke={COLORS[i]} fill={COLORS[i]} fillOpacity={0.08} strokeWidth={2} />
            ))}
          </RadarChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-3 mt-2 justify-center">
          {strategies.slice(0, 3).map((s, i) => (
            <div key={s.id} className="flex items-center gap-1.5 text-xs text-muted">
              <div className="w-3 h-1.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
              <span>{s.name.split('—')[0].trim()}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Decision formula explainer */}
      <div className="card bg-slate-50 border-dashed">
        <h3 className="font-semibold text-text-main text-sm mb-2">🧠 How the Decision Score Works</h3>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            { label: 'Admit Weight', val: '40%', desc: 'Realistic shot at getting in', color: '#1E3A8A' },
            { label: 'ROI Weight', val: '40%', desc: 'Financial return over career', color: '#22C55E' },
            { label: 'Risk Penalty', val: '−20%', desc: 'Downside protection factor', color: '#EF4444' },
          ].map(item => (
            <div key={item.label} className="bg-white rounded-xl p-3 border border-border">
              <div className="text-lg font-black" style={{ color: item.color }}>{item.val}</div>
              <div className="text-xs font-semibold text-text-main mt-0.5">{item.label}</div>
              <div className="text-xs text-muted mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
