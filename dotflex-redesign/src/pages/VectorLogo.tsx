import React, { useState } from 'react'
import { Download, Sliders, Layers, RefreshCw, ZoomIn, ZoomOut, PenTool } from 'lucide-react'
import { Button } from '../components/ui'
import { BentoCard } from '../components'

export function VectorLogo() {
  const [complexity, setComplexity] = useState(4)
  const [symmetry, setSymmetry] = useState(true)
  const [fillet, setFillet] = useState(8)
  const [activeAnchor, setActiveAnchor] = useState<number | null>(null)
  
  // Anchors for the SVG paths
  const anchors = [
    { x: 150, y: 150 },
    { x: 250, y: 100 },
    { x: 350, y: 150 },
    { x: 250, y: 300 },
    { x: 250, y: 200 }
  ]

  const handleAnchorClick = (index: number) => {
    setActiveAnchor(index === activeAnchor ? null : index)
  }

  return (
    <div className="space-y-8 max-w-6xl h-[calc(100vh-10rem)] flex flex-col justify-between">
      <div className="border-b border-[rgba(255,255,255,0.08)] pb-4 shrink-0 flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
          <PenTool className="h-4.5 w-4.5" />
        </div>
        <div>
          <h2 className="text-[0.975rem] font-bold font-display text-white">Vector Logo Studio</h2>
          <p className="text-[0.7605rem] text-zinc-200 mt-1">Multi-modal generative engine outputs precise mathematical bezier nodes and SVG anchors.</p>
        </div>
      </div>

      {/* Main Studio Split */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-hidden min-h-0">
        {/* Central Vector Canvas (8 Cols) */}
        <div className="lg:col-span-8 border border-[rgba(255,255,255,0.08)] bg-[#050508] rounded-2xl relative overflow-hidden flex items-center justify-center min-h-[350px]">
          {/* Absolute Dot Grid Backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:20px_20px]" />
          
          {/* Grid coordinates labels */}
          <div className="absolute top-4 left-6 text-[10px] font-mono text-zinc-600">GRID_SPACE: VECTOR_COMPILER_v1.0</div>
          <div className="absolute bottom-4 left-6 text-[10px] font-mono text-zinc-600">X: 500px | Y: 400px</div>

          {/* SVG Vector Drawing */}
          <svg className="w-[500px] h-[400px] relative z-10" viewBox="0 0 500 400">
            {/* Background shape layers based on complexity */}
            {complexity >= 2 && (
              <polygon 
                points="250,80 370,150 370,270 250,340 130,270 130,150" 
                fill="none" 
                stroke="rgba(139, 92, 246, 0.15)" 
                strokeWidth="2" 
                strokeDasharray="4 4"
              />
            )}
            
            {complexity >= 3 && (
              <circle 
                cx="250" 
                cy="200" 
                r="120" 
                fill="none" 
                stroke="rgba(34, 211, 238, 0.15)" 
                strokeWidth="1.5"
              />
            )}

            {/* Main Generated Logo Paths */}
            <path 
              d={`M ${anchors[0].x} ${anchors[0].y} 
                  Q ${anchors[1].x} ${anchors[1].y - fillet * 2} ${anchors[2].x} ${anchors[2].y}
                  T ${anchors[3].x + (symmetry ? 0 : 30)} ${anchors[3].y}
                  T ${anchors[4].x} ${anchors[4].y} Z`}
              fill="url(#logo-gradient)" 
              stroke="rgba(255,255,255,0.8)" 
              strokeWidth="2.5"
              style={{ transition: 'all 0.5s ease' }}
            />

            {/* Interactive Vector Coordinate Anchors */}
            {anchors.map((anc, idx) => (
              <g key={idx} className="cursor-pointer group" onClick={() => handleAnchorClick(idx)}>
                {/* Highlight Glow Ring */}
                <circle 
                  cx={anc.x} 
                  cy={anc.y} 
                  r="10" 
                  className={`fill-transparent transition-all duration-300 ${
                    activeAnchor === idx ? 'stroke-brand-cyan opacity-80' : 'group-hover:stroke-brand-cyan opacity-40'
                  }`}
                  strokeWidth="1"
                />
                {/* Center Node */}
                <circle 
                  cx={anc.x} 
                  cy={anc.y} 
                  r="4" 
                  className={`transition-all duration-300 ${
                    activeAnchor === idx ? 'fill-brand-cyan scale-125' : 'fill-white group-hover:fill-brand-cyan'
                  }`}
                />
                {/* Coordinates tooltip */}
                {activeAnchor === idx && (
                  <foreignObject x={anc.x + 12} y={anc.y - 12} width="80" height="24">
                    <div className="bg-[#0F0F17] border border-[rgba(255,255,255,0.12)] text-[8px] font-mono text-zinc-100 px-1.5 py-0.5 rounded shadow">
                      NODE_{idx}: {anc.x}, {anc.y}
                    </div>
                  </foreignObject>
                )}
              </g>
            ))}

            {/* Gradient definition */}
            <defs>
              <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>

          {/* Canvas Mini Control Panel */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="h-8 w-8 bg-[#0F0F17] hover:bg-zinc-800 text-zinc-200 hover:text-white border border-[rgba(255,255,255,0.06)] rounded-lg flex items-center justify-center transition-colors duration-200">
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button className="h-8 w-8 bg-[#0F0F17] hover:bg-zinc-800 text-zinc-200 hover:text-white border border-[rgba(255,255,255,0.06)] rounded-lg flex items-center justify-center transition-colors duration-200">
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button className="h-8 w-8 bg-[#0F0F17] hover:bg-zinc-800 text-zinc-200 hover:text-white border border-[rgba(255,255,255,0.06)] rounded-lg flex items-center justify-center transition-colors duration-200">
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Floating Parameter Controls (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <BentoCard className="p-8 space-y-6 flex-1 justify-start">
            <div className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.06)] pb-4 mb-4">
              <Sliders className="h-4 w-4 text-brand-cyan" />
              <h3 className="text-[0.6825rem] font-semibold uppercase tracking-wider font-mono text-zinc-200">Node Parameters</h3>
            </div>

            {/* Geometric Complexity */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[0.585rem]">
                <span className="font-mono text-zinc-100 uppercase">Geometric Complexity</span>
                <span className="font-mono text-zinc-100">Level {complexity}</span>
              </div>
              <input 
                type="range" 
                min={1}
                max={5}
                value={complexity}
                onChange={(e) => setComplexity(Number(e.target.value))}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
              />
            </div>

            {/* Symmetry locking */}
            <div className="space-y-2">
              <span className="text-[0.585rem] font-mono text-zinc-100 uppercase">Visual Balance Axis</span>
              <div className="flex items-center justify-between border border-[rgba(255,255,255,0.08)] bg-[rgba(8,8,12,0.4)] rounded-xl p-3.5">
                <span className="text-[0.585rem] text-zinc-100">Symmetry Locking</span>
                <button
                  type="button"
                  onClick={() => setSymmetry(!symmetry)}
                  className={`w-10 h-6 rounded-full p-1 transition-colors duration-300 ${
                    symmetry ? 'bg-brand-cyan' : 'bg-zinc-800'
                  }`}
                >
                  <div className={`h-4 w-4 rounded-full bg-[#08080C] transition-transform duration-300 ${
                    symmetry ? 'translate-x-4' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            </div>

            {/* Fillet */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[0.585rem]">
                <span className="font-mono text-zinc-100 uppercase">Anchor Point Fillet</span>
                <span className="font-mono text-zinc-100">{fillet}px</span>
              </div>
              <input 
                type="range" 
                min={0}
                max={15}
                value={fillet}
                onChange={(e) => setFillet(Number(e.target.value))}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-cyan"
              />
            </div>
          </BentoCard>
        </div>
      </div>

      {/* Footer / Export Bar */}
      <div className="border-t border-[rgba(255,255,255,0.08)] pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-100">
          <Layers className="h-3.5 w-3.5 text-zinc-600" />
          <span>FORMATS: SVG | EPS | JSX</span>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button variant="outline" size="sm" className="flex-1 sm:flex-initial flex items-center justify-center gap-2">
            <Download className="h-4 w-4" /> Download .eps
          </Button>
          <Button variant="trace" size="sm" className="flex-1 sm:flex-initial flex items-center justify-center gap-2">
            <Download className="h-4 w-4" /> Export Scalable .svg
          </Button>
        </div>
      </div>
    </div>
  )
}
