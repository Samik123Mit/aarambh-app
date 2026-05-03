import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { message, profile, history, apiKey } = await req.json()
    const key = apiKey || process.env.ANTHROPIC_API_KEY
    if (!key) return NextResponse.json({ error: 'No API key provided' }, { status: 401 })

    const client = new Anthropic({ apiKey: key })

    const system = `You are Aarambh Copilot, a concise and expert AI advisor for Indian students planning higher education.

Student Profile:
- Name: ${profile.name}
- CGPA: ${profile.cgpa}/10
- Test: ${profile.testType} ${profile.testScore}
- Work Exp: ${profile.workExp} years
- Family Income: ₹${profile.annualIncome}L/yr
- Co-borrower: ${profile.coBorrower ? 'Yes' : 'No'}
- Target: ${profile.targetCourse} in ${profile.targetCountry}
- Preferred Tier: ${profile.targetTier}

Respond in 2–3 sentences max. Be specific, use numbers, be actionable. Use ₹ for INR. Be encouraging but realistic.`

    const messages = [
      ...history.slice(-6).map((h: { role: string; content: string }) => ({ role: h.role as 'user' | 'assistant', content: h.content })),
      { role: 'user' as const, content: message }
    ]

    const res = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      system,
      messages,
    })

    const text = res.content[0].type === 'text' ? res.content[0].text : 'I could not generate a response.'
    return NextResponse.json({ response: text })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
