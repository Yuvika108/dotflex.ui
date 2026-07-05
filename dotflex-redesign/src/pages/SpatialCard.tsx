import React, { useState, useRef } from 'react'
import { Eye, Printer, ShieldCheck, LayoutTemplate } from 'lucide-react'
import { Button } from '../components/ui'
import { BentoCard } from '../components'

export function SpatialCard() {
  const [density, setDensity] = useState<'400gsm Matte' | 'Frosted Polycarbonate' | 'Heavy Cotton'>('400gsm Matte')
  const [foil, setFoil] = useState<'None' | 'Matte Silver' | 'Burnished Gold' | 'Holographic Foil'>('None')
  const [spotUv, setSpotUv] = useState(false)

  // Card element 3D rotation coordinates
  const containerRef = useRef<HTMLDivElement>(null)
  const [rotate, setRotate] = useState({ x: 0, y: 0 })
  const [glow, setGlow] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    
    // Calculate coordinates from -0.5 to 0.5
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    
    // Rotate limits
    setRotate({
      x: -y * 30, // vertical pitch
      y: x * 30   // horizontal yaw
    })

    // Highlight position for metallic foil/gloss reflection
    setGlow({
      x: (e.clientX - rect.left) / rect.width * 100,
      y: (e.clientY - rect.top) / rect.height * 100
    })
  }

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 })
    setGlow({ x: 50, y: 50 })
  }

  // Get dynamic card surface styling depending on selected density
  const getCardSurfaceStyle = () => {
    switch (density) {
      case 'Frosted Polycarbonate':
        return 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.15)] backdrop-blur-[12px]'
      case 'Heavy Cotton':
        return 'bg-[#121218] border-[rgba(255,255,255,0.06)] shadow-[0_0_40px_rgba(0,0,0,0.5)] font-serif'
      default: // 400gsm Matte
        return 'bg-[#0F0F16] border-[rgba(255,255,255,0.08)] shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
    }
  }

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="border-b border-[rgba(255,255,255,0.08)] pb-6 flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
          <LayoutTemplate className="h-4.5 w-4.5" />
        </div>
        <div>
          <h2 className="text-[0.975rem] font-bold font-display text-white">Spatial Cards Workbench</h2>
          <p className="text-[0.7605rem] text-zinc-200 mt-1">Simulate premium finishes, physical weight profiles, and 3D lighting feedback.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Central Viewport Area (8 Cols) */}
        <div className="lg:col-span-8 border border-[rgba(255,255,255,0.08)] bg-[#050508] rounded-2xl p-12 min-h-[450px] flex items-center justify-center relative overflow-hidden">
          {/* Dot grid */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:24px_24px]" />
          
          {/* Perspective Container */}
          <div 
            style={{ perspective: 1000 }} 
            className="w-full max-w-md h-64 flex items-center justify-center"
          >
            {/* The 3D Rotating Card */}
            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
                transformStyle: 'preserve-3d',
                transition: rotate.x === 0 ? 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)' : 'none'
              }}
              className={`w-[400px] h-[220px] rounded-xl border p-8 flex flex-col justify-between relative cursor-grab active:cursor-grabbing select-none transition-all duration-300 ${getCardSurfaceStyle()}`}
            >
              {/* Dynamic Foil Reflection / Spot UV sheen overlay */}
              <div 
                className="absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-300 opacity-40 mix-blend-color-dodge"
                style={{
                  background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, ${
                    foil === 'Burnished Gold' ? 'rgba(251, 191, 36, 0.4)' : 
                    foil === 'Matte Silver' ? 'rgba(255, 255, 255, 0.3)' : 
                    foil === 'Holographic Foil' ? 'radial-gradient(circle, #ff007f 10%, #00f0ff 50%, #7f00ff 100%)' :
                    spotUv ? 'rgba(255, 255, 255, 0.15)' : 'transparent'
                  }, transparent 50%)`,
                }}
              />

              {/* Card Header Content */}
              <div className="flex justify-between items-start" style={{ transform: 'translateZ(20px)' }}>
                <div>
                  <div className="text-white font-bold tracking-widest text-[10px] uppercase font-mono">DOTFLEX.UI</div>
                  <div className="text-[8px] text-zinc-100 font-mono mt-0.5">WORK_ID: #832791</div>
                </div>
                {/* Simulated Chip/Core */}
                <div className="h-6 w-8 rounded bg-gradient-to-br from-zinc-700 to-zinc-800 border border-zinc-600 flex items-center justify-center opacity-80">
                  <div className="grid grid-cols-3 gap-0.5 w-4 h-3">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="bg-zinc-600 rounded-[1px]" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Content */}
              <div className="space-y-1" style={{ transform: 'translateZ(30px)' }}>
                <div className="text-white font-semibold tracking-wider text-[0.6825rem] font-display">KORTEX LABS</div>
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-mono text-zinc-200">NEURAL COMPUTING PLATFORM</span>
                  {foil !== 'None' && (
                    <span 
                      className={`text-[8px] font-mono font-bold ${
                        foil === 'Burnished Gold' ? 'text-amber-400' : 
                        foil === 'Matte Silver' ? 'text-zinc-100' : 'bg-gradient-to-r from-cyan-400 via-white to-cyan-300 bg-clip-text text-transparent'
                      }`}
                    >
                      {foil} Finish
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-4 left-6 flex items-center gap-2 font-mono text-[9px] text-zinc-100">
            <Eye className="h-3.5 w-3.5" />
            <span>INTERACTIVE WebGL_LITE VIEWPORT</span>
          </div>
        </div>

        {/* Material Matrix Panel (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <BentoCard className="p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] pb-4 mb-4">
              <Printer className="h-4 w-4 text-brand-cyan" />
              <h3 className="text-[0.6825rem] font-semibold uppercase tracking-wider font-mono text-zinc-200">Material Matrix</h3>
            </div>

            {/* Surface Density */}
            <div className="space-y-2">
              <label className="text-[0.585rem] font-mono text-zinc-100 uppercase">Surface Density</label>
              <div className="flex flex-col gap-2">
                {(['400gsm Matte', 'Frosted Polycarbonate', 'Heavy Cotton'] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setDensity(opt)}
                    className={`w-full text-left py-2.5 px-4 text-[0.45rem] rounded-xl border transition-colors duration-200 ${
                      density === opt 
                        ? 'border-brand-cyan bg-brand-cyan/10 text-brand-cyan' 
                        : 'border-[rgba(255,255,255,0.08)] bg-[rgba(8,8,12,0.4)] text-zinc-200 hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Foil Layer */}
            <div className="space-y-2">
              <label className="text-[0.585rem] font-mono text-zinc-100 uppercase">Foil Overlay</label>
              <div className="grid grid-cols-2 gap-2">
                {(['None', 'Matte Silver', 'Burnished Gold', 'Holographic Foil'] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setFoil(opt as 'None' | 'Matte Silver' | 'Burnished Gold' | 'Holographic Foil')}
                    className={`py-2 px-1 text-[10px] font-mono rounded-lg border text-center transition-colors duration-200 ${
                      foil === opt 
                        ? 'border-brand-cyan bg-brand-cyan/10 text-brand-cyan' 
                        : 'border-[rgba(255,255,255,0.08)] bg-[rgba(8,8,12,0.4)] text-zinc-200 hover:text-white'
                    }`}
                  >
                    {opt === 'None' ? 'No Foil' : opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Coating (Spot UV) */}
            <div className="space-y-2">
              <span className="text-[0.585rem] font-mono text-zinc-100 uppercase">Spot Coatings</span>
              <div className="flex items-center justify-between border border-[rgba(255,255,255,0.08)] bg-[rgba(8,8,12,0.4)] rounded-xl p-3.5">
                <span className="text-[0.585rem] text-zinc-100">Spot UV Gloss</span>
                <button
                  type="button"
                  onClick={() => setSpotUv(!spotUv)}
                  className={`w-10 h-6 rounded-full p-1 transition-colors duration-300 ${
                    spotUv ? 'bg-brand-cyan' : 'bg-zinc-800'
                  }`}
                >
                  <div className={`h-4 w-4 rounded-full bg-[#08080C] transition-transform duration-300 ${
                    spotUv ? 'translate-x-4' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>

      {/* Footer / Export */}
      <div className="border-t border-[rgba(255,255,255,0.08)] pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-100">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
          <span>PRINT COMPLIANT SPECIFICATION [CMYK_300DPI]</span>
        </div>
        <Button variant="trace" size="sm" className="w-full sm:w-auto">
          Export Print-Ready PDF
        </Button>
      </div>
    </div>
  )
}
