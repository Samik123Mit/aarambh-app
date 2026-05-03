'use client'
import type { UserProfile, EngineOutput } from '@/lib/types'

interface Props { profile: UserProfile; engines: EngineOutput }

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-semibold text-muted uppercase tracking-wide">{label}</span>
        <span className="text-sm font-bold text-text-main">{value}<span className="text-muted font-normal">/100</span></span>
      </div>
      <div className="score-bar">
        <div className="score-fill" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
    </div>
  )
}

function RiskBadge({ risk }: { risk: number }) {
  if (risk < 35) return <span className="badge-optimal">Low Risk</span>
  if (risk < 60) return <span className="badge-safe">Medium Risk</span>
  return <span className="badge-risky">High Risk</span>
}

export default function ProfileCard({ profile, engines }: Props) {
  const { scores, insights, improvements, admit } = engines

  return (
    <div className="space-y-4">
      {/* Score summary */}
      <div className="card">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="font-bold text-text-main text-lg">{profile.name}</h2>
            <p className="text-muted text-sm">{profile.targetCourse} · {profile.targetCountry}</p>
          </div>
          <RiskBadge risk={scores.riskScore} />
        </div>
        <div className="space-y-3">
          <ScoreBar label="Academic Strength" value={scores.academicStrength} color="#1E3A8A" />
          <ScoreBar label="Financial Strength" value={scores.financialStrength} color="#22C55E" />
          <ScoreBar label="Risk Score" value={scores.riskScore}
            color={scores.riskScore > 60 ? '#EF4444' : scores.riskScore > 35 ? '#F59E0B' : '#22C55E'} />
        </div>
      </div>

      {/* Admit snapshot */}
      <div className="card">
        <h3 className="font-semibold text-text-main text-sm mb-3">Admit Probability Snapshot</h3>
        <div className="space-y-2.5">
          {[
            { label: 'Tier 1', data: admit.tier1, color: '#1E3A8A' },
            { label: 'Tier 2', data: admit.tier2, color: '#22D3EE' },
            { label: 'Tier 3', data: admit.tier3, color: '#22C55E' },
          ].map(({ label, data, color }) => (
            <div key={label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-text-main">{label}</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold" style={{ color }}>{data.probability}%</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${
                    data.category === 'Safe' ? 'bg-green-100 text-green-700' :
                    data.category === 'Match' ? 'bg-blue-100 text-blue-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>{data.category}</span>
                </div>
              </div>
              <div className="score-bar">
                <div className="score-fill" style={{ width: `${data.probability}%`, backgroundColor: color }} />
              </div>
              <p className="text-xs text-muted mt-0.5">{data.exampleUnis.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Insights */}
      {insights.length > 0 && (
        <div className="card border-l-4 border-primary-light">
          <h3 className="font-semibold text-text-main text-sm mb-2">📊 Profile Insights</h3>
          <ul className="space-y-1.5">
            {insights.map((ins, i) => (
              <li key={i} className="text-xs text-muted flex gap-2">
                <span className="text-primary-light mt-0.5 shrink-0">›</span>
                <span>{ins}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Improvements */}
      {improvements.length > 0 && (
        <div className="card border-l-4 border-success">
          <h3 className="font-semibold text-text-main text-sm mb-2">✨ Improve Your Outcome</h3>
          <ul className="space-y-1.5">
            {improvements.map((imp, i) => (
              <li key={i} className="text-xs text-success flex gap-2">
                <span className="shrink-0 font-bold">{i + 1}.</span>
                <span>{imp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
