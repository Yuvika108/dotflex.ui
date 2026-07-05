import React, { useState } from 'react'
import { Sparkles, Check, AlertCircle, Loader2, Type } from 'lucide-react'
import { Button } from '../components/ui'
import { BentoCard } from '../components'

interface GeneratedName {
  name: string
  fit: number
  domain: string
  domainAvailable: boolean
  trademark: 'Clear' | 'Registered' | 'Pending'
}

export function NamingCore() {
  const [keywords, setKeywords] = useState('neural computing cloud')
  const [style, setStyle] = useState<'Abstract' | 'Compound' | 'Neologism'>('Abstract')
  const [maxLength, setMaxLength] = useState(12)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<GeneratedName[]>([
    { name: 'NEURAL LOGIC', fit: 98, domain: '.io Available', domainAvailable: true, trademark: 'Clear' },
    { name: 'KORTEX LABS', fit: 95, domain: '.com Available', domainAvailable: true, trademark: 'Clear' },
    { name: 'CLOUD RAMP', fit: 89, domain: '.ai Available', domainAvailable: true, trademark: 'Pending' },
  ])

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate generation delay
    setTimeout(() => {
      const generated: Record<typeof style, GeneratedName[]> = {
        Abstract: [
          { name: 'KORTEX', fit: 99, domain: '.io Available', domainAvailable: true, trademark: 'Clear' },
          { name: 'NEURONIC', fit: 96, domain: '.ai Available', domainAvailable: true, trademark: 'Clear' },
          { name: 'NUBIS', fit: 92, domain: '.com Taken', domainAvailable: false, trademark: 'Clear' },
        ],
        Compound: [
          { name: 'CLOUDGRID', fit: 97, domain: '.io Available', domainAvailable: true, trademark: 'Clear' },
          { name: 'BRAINCLOUD', fit: 94, domain: '.net Available', domainAvailable: true, trademark: 'Pending' },
          { name: 'GRIDCOMPUTE', fit: 88, domain: '.com Taken', domainAvailable: false, trademark: 'Registered' },
        ],
        Neologism: [
          { name: 'SYNAPTOX', fit: 98, domain: '.ai Available', domainAvailable: true, trademark: 'Clear' },
          { name: 'COGNITRON', fit: 95, domain: '.io Available', domainAvailable: true, trademark: 'Clear' },
          { name: 'NEXUSYNC', fit: 91, domain: '.com Available', domainAvailable: true, trademark: 'Clear' },
        ]
      }
      
      setResults(generated[style])
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="border-b border-[rgba(255,255,255,0.08)] pb-6 flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
          <Type className="h-4.5 w-4.5" />
        </div>
        <div>
          <h2 className="text-[0.975rem] font-bold font-display text-white">Naming Core</h2>
          <p className="text-[0.7605rem] text-zinc-200 mt-1">Linguistic matrix engine optimized for trademark availability and semantic matching.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Config Panel */}
        <form onSubmit={handleGenerate} className="lg:col-span-4 space-y-5">
          <BentoCard className="p-6 space-y-5">
            <h3 className="text-[0.6825rem] font-semibold uppercase tracking-wider text-zinc-200 font-mono">Parameters</h3>
            
            {/* Keywords */}
            <div className="space-y-2">
              <label className="text-[0.585rem] font-mono text-zinc-100 uppercase">Seed Keywords</label>
              <input 
                type="text" 
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                required
                className="w-full bg-[rgba(8,8,12,0.8)] border border-[rgba(255,255,255,0.08)] rounded-xl py-2.5 px-3.5 text-[0.45rem] focus:outline-none focus:border-brand-cyan text-white"
              />
            </div>

            {/* Linguistic parameters */}
            <div className="space-y-2">
              <label className="text-[0.585rem] font-mono text-zinc-100 uppercase">Linguistic Formula</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Abstract', 'Compound', 'Neologism'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStyle(opt)}
                    className={`py-2 px-1 text-[10px] font-mono rounded-lg border text-center transition-colors duration-200 ${
                      style === opt 
                        ? 'border-brand-cyan bg-brand-cyan/10 text-brand-cyan' 
                        : 'border-[rgba(255,255,255,0.08)] bg-[rgba(8,8,12,0.4)] text-zinc-200 hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Constraints */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[0.585rem]">
                <label className="font-mono text-zinc-100 uppercase">Max Length</label>
                <span className="font-mono text-zinc-100">{maxLength} Chars</span>
              </div>
              <input 
                type="range" 
                min={6}
                max={20}
                value={maxLength}
                onChange={(e) => setMaxLength(Number(e.target.value))}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
              />
            </div>

            <Button type="submit" variant="trace" className="w-full mt-4" disabled={loading}>
              {loading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                  <span>Analyzing Lexicons...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  <span>Generate Names</span>
                </div>
              )}
            </Button>
          </BentoCard>
        </form>

        {/* Right Column: Output Slate */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-[0.6825rem] font-mono text-zinc-200 uppercase tracking-wider px-2">Generated Brand Identities</h3>
          
          <div className="space-y-4">
            {results.map((res, i) => (
              <div 
                key={i}
                className="border border-[rgba(255,255,255,0.08)] bg-[rgba(15,15,23,0.5)] backdrop-blur-[24px] p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-300 hover:border-[rgba(255,255,255,0.12)]"
              >
                <div>
                  <h4 className="text-[0.6825rem] font-bold font-display text-white tracking-wide">{res.name}</h4>
                  <div className="flex flex-wrap items-center gap-4 mt-2 font-mono text-[10px]">
                    <span className="text-brand-cyan bg-brand-cyan/10 px-2 py-0.5 rounded border border-brand-cyan/20">
                      {res.fit}% Semantic Fit
                    </span>
                    <span className={`flex items-center gap-1 ${res.domainAvailable ? 'text-brand-cyan' : 'text-zinc-100'}`}>
                      <Check className="h-3 w-3" /> {res.domain}
                    </span>
                    <span className={`flex items-center gap-1 ${res.trademark === 'Clear' ? 'text-emerald-400' : 'text-amber-400'}`}>
                      <AlertCircle className="h-3 w-3" /> TM: {res.trademark}
                    </span>
                  </div>
                </div>

                <Button variant="outline" size="sm">
                  Select Name
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
