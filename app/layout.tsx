import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aarambh – AI Student OS',
  description: 'From aspiration to admission to funding. One AI-native OS for every Indian student.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-surface font-sans antialiased min-h-screen flex flex-col">
        <header className="bg-primary text-white shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center font-bold text-primary text-sm">A</div>
              <div>
                <span className="font-bold text-base tracking-tight">Aarambh</span>
                <span className="text-accent text-xs ml-2 font-medium">AI Student OS</span>
              </div>
            </div>
            <div className="text-xs text-slate-400 hidden sm:block">
              From aspiration to admission to funding
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-primary text-slate-400 text-center py-3 text-xs border-t border-slate-700">
          Built for <span className="text-accent font-medium">Poonawalla Fincorp</span> · TenzorX 2026 · Team The Innovators
        </footer>
      </body>
    </html>
  )
}
