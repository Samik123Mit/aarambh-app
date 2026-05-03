'use client'
import { useState } from 'react'
import type { UserProfile, TestType, Country, Tier } from '@/lib/types'

const COURSES = [
  'MS Computer Science', 'MS Data Science / AI', 'MS Finance', 'MBA',
  'MS Engineering', 'MBBS / Medical', 'Law (LLB/JD)', 'BBA / Undergrad',
  'Design (UX/Product/Architecture)', 'Other',
]
const COUNTRIES: { value: Country; flag: string; label: string }[] = [
  { value: 'USA', flag: '🇺🇸', label: 'USA' },
  { value: 'UK', flag: '🇬🇧', label: 'UK' },
  { value: 'Canada', flag: '🇨🇦', label: 'Canada' },
  { value: 'Germany', flag: '🇩🇪', label: 'Germany' },
  { value: 'Australia', flag: '🇦🇺', label: 'Australia' },
  { value: 'India', flag: '🇮🇳', label: 'India' },
]
const TEST_RANGES: Record<string, { min: number; max: number; step: number; label: string }> = {
  GRE: { min: 260, max: 340, step: 1, label: 'GRE Score (260–340)' },
  GMAT: { min: 200, max: 800, step: 10, label: 'GMAT Score (200–800)' },
  IELTS: { min: 4.0, max: 9.0, step: 0.5, label: 'IELTS Score (4.0–9.0)' },
  CAT: { min: 0, max: 100, step: 1, label: 'CAT Percentile (0–100)' },
  None: { min: 0, max: 0, step: 1, label: 'No test score' },
}

const DEFAULT: UserProfile = {
  name: '', cgpa: 8.0, testType: 'GRE', testScore: 315, workExp: 0,
  annualIncome: 10, coBorrower: false, targetCountry: 'USA',
  targetCourse: 'MS Computer Science', targetTier: 'T2',
}

interface Props { onComplete: (p: UserProfile) => void }

export default function Onboarding({ onComplete }: Props) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<UserProfile>(DEFAULT)
  const [errors, setErrors] = useState<Partial<Record<keyof UserProfile, string>>>({})

  function set<K extends keyof UserProfile>(key: K, val: UserProfile[K]) {
    setForm(f => ({ ...f, [key]: val }))
    setErrors(e => ({ ...e, [key]: undefined }))
  }

  function validateStep(): boolean {
    const errs: Partial<Record<keyof UserProfile, string>> = {}
    if (step === 1) {
      if (!form.name.trim()) errs.name = 'Name is required'
      if (form.cgpa < 0 || form.cgpa > 10) errs.cgpa = 'CGPA must be 0–10'
      if (form.workExp < 0 || form.workExp > 30) errs.workExp = 'Work exp must be 0–30'
    }
    if (step === 2 && form.testType !== 'None') {
      const r = TEST_RANGES[form.testType]
      if (form.testScore < r.min || form.testScore > r.max)
        errs.testScore = `Score must be ${r.min}–${r.max}`
    }
    if (step === 3) {
      if (form.annualIncome <= 0) errs.annualIncome = 'Income must be positive'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function next() { if (validateStep()) setStep(s => s + 1) }
  function back() { setStep(s => s - 1) }
  function submit() { if (validateStep()) onComplete(form) }

  const progress = ((step - 1) / 3) * 100

  return (
    <div className="min-h-[calc(100vh-112px)] flex items-center justify-center px-4 py-10 bg-surface">
      <div className="w-full max-w-lg animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-primary mb-1">Build Your Student Plan</h1>
          <p className="text-muted text-sm">Students don&apos;t want a loan — they want a plan. Let&apos;s build yours.</p>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-medium text-muted mb-2">
            {['Personal', 'Test Scores', 'Financial', 'Goals'].map((l, i) => (
              <span key={l} className={step > i ? 'text-primary-light font-semibold' : ''}>{l}</span>
            ))}
          </div>
          <div className="h-1.5 bg-slate-200 rounded-full">
            <div className="h-full bg-primary-light rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-right text-xs text-muted mt-1">Step {step} of 4</p>
        </div>

        <div className="card animate-slide-up">
          {/* ── Step 1: Personal ── */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-bold text-text-main text-lg mb-4">Tell us about yourself</h2>
              <div>
                <label className="label">Full Name</label>
                <input className="input-field" placeholder="e.g. Priya Sharma" value={form.name} onChange={e => set('name', e.target.value)} />
                {errors.name && <p className="text-danger text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="label">Current CGPA (out of 10)</label>
                <div className="flex items-center gap-3">
                  <input type="range" min={0} max={10} step={0.1} value={form.cgpa}
                    onChange={e => set('cgpa', parseFloat(e.target.value))} className="flex-1" />
                  <span className="w-12 text-center font-bold text-primary-light text-sm bg-slate-50 border border-border rounded-lg py-1">{form.cgpa.toFixed(1)}</span>
                </div>
                {errors.cgpa && <p className="text-danger text-xs mt-1">{errors.cgpa}</p>}
              </div>
              <div>
                <label className="label">Work Experience (years)</label>
                <div className="flex items-center gap-3">
                  <input type="range" min={0} max={15} step={0.5} value={form.workExp}
                    onChange={e => set('workExp', parseFloat(e.target.value))} className="flex-1" />
                  <span className="w-12 text-center font-bold text-primary-light text-sm bg-slate-50 border border-border rounded-lg py-1">{form.workExp}yr</span>
                </div>
              </div>
            </div>
          )}

          {/* ── Step 2: Test Scores ── */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-bold text-text-main text-lg mb-4">Your test scores</h2>
              <div>
                <label className="label">Test Type</label>
                <div className="grid grid-cols-5 gap-2">
                  {(['GRE', 'GMAT', 'IELTS', 'CAT', 'None'] as TestType[]).map(t => (
                    <button key={t} onClick={() => { set('testType', t); set('testScore', TEST_RANGES[t].min || 0) }}
                      className={`py-2 rounded-xl text-sm font-medium border transition-all ${form.testType === t ? 'bg-primary text-white border-primary' : 'bg-white text-muted border-border hover:border-primary-light'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              {form.testType !== 'None' && (
                <div>
                  <label className="label">{TEST_RANGES[form.testType].label}</label>
                  <div className="flex items-center gap-3">
                    <input type="range"
                      min={TEST_RANGES[form.testType].min}
                      max={TEST_RANGES[form.testType].max}
                      step={TEST_RANGES[form.testType].step}
                      value={form.testScore}
                      onChange={e => set('testScore', parseFloat(e.target.value))} className="flex-1" />
                    <span className="w-14 text-center font-bold text-primary-light text-sm bg-slate-50 border border-border rounded-lg py-1">{form.testScore}</span>
                  </div>
                  {errors.testScore && <p className="text-danger text-xs mt-1">{errors.testScore}</p>}
                  <div className="mt-2 text-xs text-muted flex justify-between">
                    <span>{TEST_RANGES[form.testType].min}</span>
                    <span>{TEST_RANGES[form.testType].max}</span>
                  </div>
                </div>
              )}
              {form.testType === 'None' && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700">
                  ⚠️ No standardised test reduces Tier-1 probability. Consider taking GRE/GMAT/IELTS before applying.
                </div>
              )}
            </div>
          )}

          {/* ── Step 3: Financial ── */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-bold text-text-main text-lg mb-4">Financial background</h2>
              <div>
                <label className="label">Annual Family Income (₹ Lakhs)</label>
                <div className="flex items-center gap-3">
                  <input type="range" min={1} max={100} step={1} value={form.annualIncome}
                    onChange={e => set('annualIncome', parseInt(e.target.value))} className="flex-1" />
                  <span className="w-16 text-center font-bold text-primary-light text-sm bg-slate-50 border border-border rounded-lg py-1">₹{form.annualIncome}L</span>
                </div>
                {errors.annualIncome && <p className="text-danger text-xs mt-1">{errors.annualIncome}</p>}
              </div>
              <div>
                <label className="label">Co-borrower Available?</label>
                <div className="grid grid-cols-2 gap-3">
                  {[{ val: true, label: '✅ Yes, I have a co-borrower' }, { val: false, label: '❌ No co-borrower' }].map(opt => (
                    <button key={String(opt.val)} onClick={() => set('coBorrower', opt.val)}
                      className={`py-3 px-4 rounded-xl text-sm font-medium border transition-all text-left ${form.coBorrower === opt.val ? 'bg-primary text-white border-primary' : 'bg-white text-text-main border-border hover:border-primary-light'}`}>
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted mt-2">A co-borrower improves loan eligibility by up to 50%</p>
              </div>
            </div>
          )}

          {/* ── Step 4: Goals ── */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="font-bold text-text-main text-lg mb-4">Your goals</h2>
              <div>
                <label className="label">Target Country</label>
                <div className="grid grid-cols-3 gap-2">
                  {COUNTRIES.map(c => (
                    <button key={c.value} onClick={() => set('targetCountry', c.value)}
                      className={`py-2.5 rounded-xl text-sm font-medium border transition-all ${form.targetCountry === c.value ? 'bg-primary text-white border-primary' : 'bg-white text-text-main border-border hover:border-primary-light'}`}>
                      {c.flag} {c.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Target Course</label>
                <select className="input-field" value={form.targetCourse} onChange={e => set('targetCourse', e.target.value)}>
                  {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Preferred University Tier</label>
                <div className="grid grid-cols-3 gap-2">
                  {([['T1', '🏆 Tier 1', 'Top 20 globally'], ['T2', '🎯 Tier 2', 'Strong programs'], ['T3', '✅ Tier 3', 'High admit chance']] as [Tier, string, string][]).map(([val, lbl, sub]) => (
                    <button key={val} onClick={() => set('targetTier', val)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-medium border transition-all text-center ${form.targetTier === val ? 'bg-primary text-white border-primary' : 'bg-white text-text-main border-border hover:border-primary-light'}`}>
                      <div>{lbl}</div>
                      <div className={`mt-0.5 ${form.targetTier === val ? 'text-slate-300' : 'text-muted'}`}>{sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-6 pt-4 border-t border-border">
            {step > 1 ? (
              <button onClick={back} className="btn-ghost">← Back</button>
            ) : <div />}
            {step < 4 ? (
              <button onClick={next} className="btn-primary">Next →</button>
            ) : (
              <button onClick={submit} className="btn-accent">🚀 Build My Plan</button>
            )}
          </div>
        </div>

        {/* Demo hint */}
        <p className="text-center text-xs text-muted mt-4">
          All analysis runs locally · No data stored · <span className="text-accent">100% private</span>
        </p>
      </div>
    </div>
  )
}
