import React, { useState } from 'react'
import { Code, Share2, Check, RefreshCw, Smartphone } from 'lucide-react'
import { Button } from '../components/ui'
import { BentoCard } from '../components'

export function UIArchitect() {
  const [activeColor, setActiveColor] = useState('#22D3EE') // Cyber Cyan
  const [activeTab, setActiveTab] = useState<'tailwind' | 'css' | 'json'>('tailwind')
  const [figmaSyncStatus, setFigmaSyncStatus] = useState<'idle' | 'syncing' | 'completed'>('idle')

  const colors = [
    { value: '#22D3EE', name: 'Cyber Cyan' },
    { value: '#06B6D4', name: 'Deep Cyan' },
    { value: '#FFFFFF', name: 'Solid White' },
    { value: '#3F3F46', name: 'Muted Gray' }
  ]

  const handleFigmaSync = () => {
    setFigmaSyncStatus('syncing')
    setTimeout(() => {
      setFigmaSyncStatus('completed')
      setTimeout(() => setFigmaSyncStatus('idle'), 3000)
    }, 1500)
  }

  // Pre-compiled code exports based on active color
  const getTailwindCode = () => {
    return `module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "${activeColor}",
          secondary: "#0F0F17",
          void: "#08080C",
        }
      },
      boxShadow: {
        glow: "0 0 30px ${activeColor}33"
      }
    }
  }
}`
  }

  const getCssCode = () => {
    return `:root {
  --color-primary: ${activeColor};
  --color-secondary: #0f0f17;
  --color-bg-void: #08080c;
  --shadow-glow: 0 0 30px ${activeColor}33;
  --border-radius-card: 16px;
}`
  }

  const getJsonCode = () => {
    return `{
  "global": {
    "primary": { "value": "${activeColor}", "type": "color" },
    "secondary": { "value": "#0f0f17", "type": "color" },
    "radius": { "value": "16px", "type": "dimension" }
  }
}`
  }

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="border-b border-[rgba(255,255,255,0.08)] pb-6 flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
          <Smartphone className="h-4.5 w-4.5" />
        </div>
        <div>
          <h2 className="text-[0.975rem] font-bold font-display text-white">UI Architect Token Studio</h2>
          <p className="text-[0.7605rem] text-zinc-200 mt-1">Design-to-code compiler that packages theme variables directly for engineering environments.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Workspace Monitor (6 Cols) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[0.6825rem] font-mono text-zinc-200 uppercase tracking-wider">Live Workspace Monitor</h3>
            {/* Color Palette Swatches */}
            <div className="flex items-center gap-2">
              {colors.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setActiveColor(c.value)}
                  style={{ backgroundColor: c.value }}
                  className={`h-5 w-5 rounded-full border transition-transform duration-200 ${
                    activeColor === c.value 
                      ? 'border-white scale-125' 
                      : 'border-transparent hover:scale-110'
                  }`}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className="border border-[rgba(255,255,255,0.08)] bg-[#050508] rounded-2xl p-6 space-y-6 min-h-[400px]">
            {/* 1. Component: Nav Block */}
            <div className="border border-[rgba(255,255,255,0.05)] bg-[rgba(15,15,23,0.6)] p-3 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded bg-zinc-800" />
                <span className="text-[10px] font-mono text-zinc-200">NAV_BAR</span>
              </div>
              <div className="h-1.5 w-16 rounded" style={{ backgroundColor: activeColor }} />
            </div>

            {/* 2. Component: CTA Card */}
            <div className="border border-[rgba(255,255,255,0.05)] bg-[rgba(15,15,23,0.4)] p-6 rounded-xl space-y-4">
              <div className="h-2.5 w-32 rounded bg-zinc-850" />
              <div className="h-1.5 w-full rounded bg-zinc-850" />
              <div className="h-1.5 w-3/4 rounded bg-zinc-850" />
              <div className="flex items-center justify-between pt-2">
                <div className="h-6 w-16 rounded bg-zinc-850" />
                <div className="h-7 w-24 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold text-black" style={{ backgroundColor: activeColor }}>
                  ACTION_BTN
                </div>
              </div>
            </div>

            {/* 3. Component: Chart widget */}
            <div className="border border-[rgba(255,255,255,0.05)] bg-[rgba(15,15,23,0.4)] p-5 rounded-xl space-y-4">
              <div className="text-[9px] font-mono text-zinc-100">ENGINE_TELEMETRY</div>
              <div className="h-20 flex items-end gap-3 pt-4">
                {[55, 80, 45, 95, 70].map((h, i) => (
                  <div key={i} className="flex-1 bg-zinc-800/50 rounded-t-sm h-full flex flex-col justify-end">
                    <div 
                      className="rounded-t-sm transition-all duration-500" 
                      style={{ 
                        height: `${h}%`, 
                        backgroundColor: activeColor,
                        boxShadow: `0 0 15px ${activeColor}33`
                      }} 
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Code Inspector (6 Cols) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[0.6825rem] font-mono text-zinc-200 uppercase tracking-wider">Code Inspector</h3>
          </div>

          <div className="border border-[rgba(255,255,255,0.08)] bg-[#050508] rounded-2xl flex flex-col overflow-hidden h-[400px]">
            {/* Header Tabs */}
            <div className="bg-[#0A0A0F] border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between px-4 shrink-0">
              <div className="flex gap-2">
                {(['tailwind', 'css', 'json'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    className={`py-3 px-3 text-[10px] font-mono uppercase border-b-2 transition-all duration-200 ${
                      activeTab === t 
                        ? 'border-brand-cyan text-white' 
                        : 'border-transparent text-zinc-100 hover:text-zinc-100'
                    }`}
                  >
                    {t === 'tailwind' ? 'tailwind.config.js' : t === 'css' ? 'root.css' : 'tokens.json'}
                  </button>
                ))}
              </div>
              <Code className="h-4 w-4 text-zinc-600" />
            </div>

            {/* Code Body */}
            <div className="flex-1 overflow-auto p-6 custom-scrollbar text-zinc-100 font-mono text-[0.585rem] leading-relaxed bg-[#050508]">
              <pre className="whitespace-pre">
                {activeTab === 'tailwind' && getTailwindCode()}
                {activeTab === 'css' && getCssCode()}
                {activeTab === 'json' && getJsonCode()}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Sync bar */}
      <div className="border-t border-[rgba(255,255,255,0.08)] pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-100">
          <Share2 className="h-3.5 w-3.5 text-brand-cyan" />
          <span>REAL-TIME VARIABLE STREAMING COMPLIANT</span>
        </div>
        <Button 
          variant="trace" 
          size="sm" 
          onClick={handleFigmaSync} 
          disabled={figmaSyncStatus !== 'idle'}
          className="w-full sm:w-auto"
        >
          {figmaSyncStatus === 'syncing' ? (
            <div className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4 animate-spin text-white" />
              <span>Connecting to Figma API...</span>
            </div>
          ) : figmaSyncStatus === 'completed' ? (
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-400" />
              <span>Sync Completed!</span>
            </div>
          ) : (
            <span>Sync Direct to Figma API</span>
          )}
        </Button>
      </div>
    </div>
  )
}
