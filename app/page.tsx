'use client'
import { useState, useMemo } from 'react'
import type { UserProfile } from '@/lib/types'
import { computeEngines } from '@/lib/engines'
import Onboarding from '@/components/Onboarding'
import ProfileCard from '@/components/ProfileCard'
import StrategyDashboard from '@/components/StrategyDashboard'
import ROIAnalysis from '@/components/ROIAnalysis'
import WhatIfSimulator from '@/components/WhatIfSimulator'
import JourneyTimeline from '@/components/JourneyTimeline'
import AICopilot from '@/components/AICopilot'

type Tab = 'overview' | 'roi' | 'whatif' | 'journey'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'roi', label: 'ROI & Loan', icon: '💹' },
  { id: 'whatif', label: 'What-If', icon: '🔮' },
  { id: 'journey', label: 'Journey', icon: '🗺️' },
]

export default function Home() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [tab, setTab] = useState<Tab>('overview')
  const [showCopilot, setShowCopilot] = useState(false)
  const [aiMode, setAiMode] = useState(false)
  const [apiKey, setApiKey] = useState('')

  const engines = useMemo(() => profile ? computeEngines(profile) : null, [profile])

  if (!profile || !engines) {
    return <Onboarding onComplete={setProfile} />
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 animate-fade-in">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-primary">{profile.name}&apos;s Decision Dashboard</h1>
          <p className="text-sm text-muted">{profile.targetCourse} · {profile.targetCountry} · Tier {profile.targetTier.replace('T', '')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowCopilot(s => !s)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-all ${showCopilot ? 'bg-primary text-white border-primary' : 'border-border text-muted hover:border-primary-light hover:text-primary-light'}`}>
            💬 Copilot {showCopilot ? '×' : ''}
          </button>
          <button onClick={() => setProfile(null)} className="btn-ghost text-xs">← Restart</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`tab-btn whitespace-nowrap flex items-center gap-1.5 ${tab === t.id ? 'tab-active' : 'tab-inactive'}`}>
            <span>{t.icon}</span> {t.label}
          </button>
        ))}
      </div>

      {/* Main layout */}
      <div className={`grid gap-5 ${showCopilot ? 'grid-cols-1 lg:grid-cols-[1fr_340px]' : 'grid-cols-1'}`}>
        {/* Left: content */}
        <div className="min-w-0">
          {tab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-5">
              <ProfileCard profile={profile} engines={engines} />
              <StrategyDashboard profile={profile} engines={engines} />
            </div>
          )}
          {tab === 'roi' && <ROIAnalysis profile={profile} engines={engines} />}
          {tab === 'whatif' && <WhatIfSimulator profile={profile} engines={engines} />}
          {tab === 'journey' && <JourneyTimeline profile={profile} engines={engines} />}
        </div>

        {/* Right: Copilot */}
        {showCopilot && (
          <div className="bg-white border border-border rounded-2xl shadow-sm h-[640px] flex flex-col overflow-hidden sticky top-20 animate-slide-up">
            <AICopilot
              profile={profile}
              engines={engines}
              apiKey={apiKey}
              aiMode={aiMode}
              onToggleAIMode={() => setAiMode(m => !m)}
              onApiKeyChange={setApiKey}
            />
          </div>
        )}
      </div>

      {/* Floating copilot button (mobile) */}
      {!showCopilot && (
        <button
          onClick={() => setShowCopilot(true)}
          className="fixed bottom-20 right-5 w-12 h-12 rounded-full bg-primary-light text-white shadow-lg flex items-center justify-center text-xl hover:scale-105 transition-transform z-40 lg:hidden"
          title="Open Copilot"
        >
          💬
        </button>
      )}
    </div>
  )
}
