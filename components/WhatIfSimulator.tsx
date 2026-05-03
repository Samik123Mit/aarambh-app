'use client'
import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import type { UserProfile, EngineOutput } from '@/lib/types'
import { computeEngines } from '@/lib/engines'

interface Props { profile: UserProfile; engines: EngineOutput }

function DeltaBadge({ original, simulated, lowerIsBetter = false }: { original: number; simulated: number; lowerIsBetter?: boolean }) {
  const delta = simulated - original
  if (Math.abs(delta) < 0.5) return null
  const improved = lowerIsBetter ? delta < 0 : delta > 0
  return (
    <span className={`text-xs font-semibold ml-1.5 ${improved ? 'text-success' : 'text-danger'}`}>
      {improved ? '▲' : '▼'} {Math.abs(delta).toFixed(0)}
    </span>
  )
}

export default function WhatIfSimulator({ profile, engines }: Props) {
  const [sim, setSim] = useState({
    cgpa: profile.cgpa,
    testScore: profile.testScore,
    annualIncome: profile.annualIncome,
    coBorrower: profile.coBorrower,
  })
  const [simEngines, setSimEngines] = useState<EngineOutput>(engines)
  const [loading, setLoading] = useState(false)

  // Debounced recalculation
  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      const updated: UserProfile = { ...profile, ...sim }
      setSimEngines(computeEngines(updated))
      setLoading(false)
    }, 400)
    return () => clearTimeout(timer)
  }, [sim, profile])

  const o = engines
  const s = simEngines

  const compareData = [
    { metric: 'Academic', original: o.scores.academicStrength, simulated: s.scores.academicStrength },
    { metric: 'Financial', original: o.scores.financialStrength, simulated: s.scores.financialStrength },
    { metric: 'Admit T1 %', original: o.admit.tier1.probability, simulated: s.admit.tier1.probability },
    { metric: 'Admit T2 %', original: o.admit.tier2.probability, simulated: s.admit.tier2.probability },
    { metric: 'ROI Score', original: o.roi.roiScore, simulated: s.roi.roiScore },
    { metric: 'Decision', original: o.strategies[0]?.decisionScore ?? 0, simulated: s.strategies[0]?.decisionScore ?? 0 },
  ]

  const testLabel: Record<string, string> = { GRE: 'GRE (260–340)', GMAT: 'GMAT (200–800)', IELTS: 'IELTS (4–9)', CAT: 'CAT %ile (0–100)', None: 'No test' }
  const testRange: Record<string, [number, number, number]> = {
    GRE: [260, 340, 1], GMAT: [200, 800, 10], IELTS: [4, 9, 0.5], CAT: [0, 100, 1], None: [0, 100, 1]
  }
  const [tMin, tMax, tStep] = testRange[profile.testType] ?? [0, 100, 1]

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="card bg-primary text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-lg">What-If Simulator</h2>
            <p className="text-slate-300 text-sm mt-0.5">Adjust sliders to see real-time impact on all engines</p>
          </div>
          {loading && (
            <div className="flex items-center gap-2 text-accent text-sm">
              <div className="w-3.5 h-3.5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
              Recalculating…
            </div>
          )}
        </div>
      </div>

      {/* Sliders */}
      <div className="card space-y-5">
        <h3 className="font-bold text-text-main text-sm">Adjust Parameters</h3>

        {/* CGPA */}
        <div>
          <div className="flex justify-between mb-1.5">
            <label className="label m-0">CGPA</label>
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-primary-light">{sim.cgpa.toFixed(1)}</span>
              <DeltaBadge original={profile.cgpa} simulated={sim.cgpa} />
            </div>
          </div>
          <input type="range" min={0} max={10} step={0.1} value={sim.cgpa}
            onChange={e => setSim(p => ({ ...p, cgpa: parseFloat(e.target.value) }))} className="w-full" />
          <div className="flex justify-between text-xs text-muted mt-0.5"><span>0.0</span><span>10.0</span></div>
        </div>

        {/* Test score */}
        {profile.testType !== 'None' && (
          <div>
            <div className="flex justify-between mb-1.5">
              <label className="label m-0">{testLabel[profile.testType]}</label>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-primary-light">{sim.testScore}</span>
                <DeltaBadge original={profile.testScore} simulated={sim.testScore} />
              </div>
            </div>
            <input type="range" min={tMin} max={tMax} step={tStep} value={sim.testScore}
              onChange={e => setSim(p => ({ ...p, testScore: parseFloat(e.target.value) }))} className="w-full" />
            <div className="flex justify-between text-xs text-muted mt-0.5"><span>{tMin}</span><span>{tMax}</span></div>
          </div>
        )}

        {/* Income */}
        <div>
          <div className="flex justify-between mb-1.5">
            <label className="label m-0">Annual Family Income (₹ Lakhs)</label>
            <div className="flex items-center gap-1">
              <span className="text-sm font-bold text-primary-light">₹{sim.annualIncome}L</span>
              <DeltaBadge original={profile.annualIncome} simulated={sim.annualIncome} />
            </div>
          </div>
          <input type="range" min={1} max={100} step={1} value={sim.annualIncome}
            onChange={e => setSim(p => ({ ...p, annualIncome: parseInt(e.target.value) }))} className="w-full" />
          <div className="flex justify-between text-xs text-muted mt-0.5"><span>₹1L</span><span>₹100L</span></div>
        </div>

        {/* Co-borrower toggle */}
        <div>
          <label className="label">Co-borrower</label>
          <div className="flex gap-2">
            {[true, false].map(val => (
              <button key={String(val)} onClick={() => setSim(p => ({ ...p, coBorrower: val }))}
                className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-all ${sim.coBorrower === val ? 'bg-primary text-white border-primary' : 'bg-white text-muted border-border hover:border-primary-light'}`}>
                {val ? '✅ Yes' : '❌ No'}
              </button>
            ))}
          </div>
          {sim.coBorrower !== profile.coBorrower && (
            <p className="text-xs text-success mt-1.5 font-medium">
              {sim.coBorrower ? '↑ +50% loan eligibility with co-borrower' : '↓ Loan eligibility reduced without co-borrower'}
            </p>
          )}
        </div>
      </div>

      {/* Comparison Chart */}
      <div className="card">
        <h3 className="font-bold text-text-main text-sm mb-3">Before vs. After Comparison</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={compareData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="metric" tick={{ fontSize: 9, fill: '#64748b' }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#64748b' }} />
            <Tooltip formatter={(v: number, name: string) => [v, name === 'original' ? 'Current' : 'Simulated']} />
            <Legend formatter={(v: string) => v === 'original' ? 'Current' : 'Simulated'} wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="original" fill="#94a3b8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="simulated" fill="#1E3A8A" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Delta cards */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Academic Strength', orig: o.scores.academicStrength, sim: s.scores.academicStrength },
          { label: 'Tier-1 Admit %', orig: o.admit.tier1.probability, sim: s.admit.tier1.probability },
          { label: 'Loan Eligible', orig: o.loan.eligibleAmount / 100000, sim: s.loan.eligibleAmount / 100000, unit: 'L' },
          { label: 'Decision Score', orig: o.strategies[0]?.decisionScore ?? 0, sim: s.strategies[0]?.decisionScore ?? 0 },
        ].map(item => {
          const delta = item.sim - item.orig
          const improved = delta >= 0
          return (
            <div key={item.label} className="card text-center">
              <div className="text-xs text-muted mb-1">{item.label}</div>
              <div className="text-lg font-black text-text-main">
                {item.unit === 'L' ? `₹${item.sim.toFixed(0)}L` : item.sim}
              </div>
              {Math.abs(delta) >= 0.5 && (
                <div className={`text-xs font-semibold mt-0.5 ${improved ? 'text-success' : 'text-danger'}`}>
                  {improved ? '▲' : '▼'} {Math.abs(delta).toFixed(0)} {item.unit || 'pts'}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Reset button */}
      <button className="btn-ghost w-full" onClick={() => setSim({ cgpa: profile.cgpa, testScore: profile.testScore, annualIncome: profile.annualIncome, coBorrower: profile.coBorrower })}>
        ↺ Reset to Original Profile
      </button>
    </div>
  )
}
