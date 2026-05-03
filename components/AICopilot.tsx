'use client'
import { useState, useRef, useEffect } from 'react'
import type { UserProfile, EngineOutput, ChatMessage } from '@/lib/types'
import { getOfflineResponse, SUGGESTED_QUESTIONS } from '@/lib/copilotResponses'

interface Props {
  profile: UserProfile
  engines: EngineOutput
  apiKey: string
  aiMode: boolean
  onToggleAIMode: () => void
  onApiKeyChange: (key: string) => void
}

export default function AICopilot({ profile, engines, apiKey, aiMode, onToggleAIMode, onApiKeyChange }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Hello ${profile.name}! I'm your Aarambh Copilot. Your profile shows Academic Strength ${engines.scores.academicStrength}/100 for ${profile.targetCourse} in ${profile.targetCountry}. How can I help you make the best decision?`,
      timestamp: Date.now(),
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showApiInput, setShowApiInput] = useState(false)
  const [localKey, setLocalKey] = useState(apiKey)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  async function send(text?: string) {
    const msg = (text || input).trim()
    if (!msg || loading) return
    setInput('')

    const userMsg: ChatMessage = { role: 'user', content: msg, timestamp: Date.now() }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    let response = ''

    if (aiMode && (apiKey || localKey)) {
      try {
        const res = await fetch('/api/copilot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: msg, profile, history: messages.slice(-6), apiKey: localKey || apiKey }),
        })
        const data = await res.json()
        if (data.error) throw new Error(data.error)
        response = data.response
      } catch {
        response = getOfflineResponse(msg, profile, engines) + ' (Note: AI mode unavailable, using offline logic.)'
      }
    } else {
      await new Promise(r => setTimeout(r, 300 + Math.random() * 200))
      response = getOfflineResponse(msg, profile, engines)
    }

    setMessages(prev => [...prev, { role: 'assistant', content: response, timestamp: Date.now() }])
    setLoading(false)
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary-light flex items-center justify-center text-white text-xs font-bold">AI</div>
            <div>
              <div className="text-sm font-semibold text-text-main">Aarambh Copilot</div>
              <div className="text-xs text-muted">{aiMode ? '✨ AI Enhanced' : '🔒 Offline Mode'}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onToggleAIMode}
              className={`text-xs px-2.5 py-1 rounded-full border font-medium transition-all ${aiMode ? 'bg-primary text-white border-primary' : 'text-muted border-border hover:border-primary-light'}`}>
              {aiMode ? '✨ AI On' : '✨ AI Off'}
            </button>
            <button onClick={() => setShowApiInput(s => !s)}
              className="text-xs text-muted hover:text-text-main transition-colors">⚙</button>
          </div>
        </div>

        {/* API key input */}
        {showApiInput && (
          <div className="mt-2 flex gap-2">
            <input
              type="password"
              className="input-field text-xs py-1.5 flex-1"
              placeholder="Paste Anthropic API key (sk-ant-...)"
              value={localKey}
              onChange={e => setLocalKey(e.target.value)}
            />
            <button onClick={() => { onApiKeyChange(localKey); setShowApiInput(false) }}
              className="btn-primary py-1.5 text-xs px-3">Save</button>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-3 py-2.5 text-sm leading-relaxed ${
              m.role === 'user'
                ? 'bg-primary-light text-white rounded-br-sm'
                : 'bg-slate-100 text-text-main rounded-bl-sm'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div className="px-3 pb-2 flex flex-wrap gap-1.5">
        {SUGGESTED_QUESTIONS.slice(0, 4).map(q => (
          <button key={q} onClick={() => send(q)}
            className="text-xs text-primary-light border border-primary-light px-2 py-1 rounded-full hover:bg-blue-50 transition-colors">
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-3 pb-3">
        <div className="flex gap-2">
          <input
            className="input-field text-sm flex-1"
            placeholder="Ask about admits, ROI, loans, strategy…"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
          />
          <button onClick={() => send()} disabled={!input.trim() || loading}
            className="btn-primary px-3 disabled:opacity-40 disabled:cursor-not-allowed">
            ↑
          </button>
        </div>
        <p className="text-xs text-muted text-center mt-1.5">
          {aiMode ? '✨ AI Enhanced Mode active' : '🔒 Offline · Enable AI Mode for Claude-powered responses'}
        </p>
      </div>
    </div>
  )
}
