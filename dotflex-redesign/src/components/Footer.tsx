import React from 'react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer id="contact" className="w-full relative overflow-hidden py-20 bg-[#0a0a0a] text-white border-t border-[rgba(255,255,255,0.08)]">


      <div className="max-w-[1400px] mx-auto px-10 flex flex-col lg:flex-row justify-between gap-12 lg:gap-[60px] relative z-10">
        
        {/* Brand Column */}
        <div className="flex-initial lg:flex-[1.5]">
          <Link to="/" className="flex items-center gap-2.5 mb-6 group w-fit">
            <div className="w-8 h-8 border-2 border-[#00cfc8] rounded-full flex items-center justify-center text-[#00cfc8] font-mono text-[0.585rem] font-bold transition-transform duration-300 group-hover:scale-105">
              D
            </div>
            <span className="font-display font-medium text-[0.975rem] text-white">Dotflex.UI</span>
          </Link>
          
          <p className="text-zinc-400 text-[0.7605rem] font-mono leading-relaxed mb-6 max-w-xs">
            Brands born among the stars.<br />
            Your identity,<br />
            launched from deep space.
          </p>

          <div className="flex gap-2.5">
            <a href="#" className="w-9 h-9 flex items-center justify-center text-[0.585rem] text-white border border-white/15 bg-white/5 rounded-lg transition-all duration-300 hover:border-purple-500/50 hover:text-purple-400 hover:-translate-y-0.5 hover:bg-purple-500/20">
              tw
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center text-[0.585rem] text-white border border-white/15 bg-white/5 rounded-lg transition-all duration-300 hover:border-purple-500/50 hover:text-purple-400 hover:-translate-y-0.5 hover:bg-purple-500/20">
              in
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center text-[0.585rem] text-white border border-white/15 bg-white/5 rounded-lg transition-all duration-300 hover:border-purple-500/50 hover:text-purple-400 hover:-translate-y-0.5 hover:bg-purple-500/20">
              ig
            </a>
          </div>
        </div>

        {/* Services Column */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="mb-4 font-mono font-medium text-[14px] tracking-widest uppercase text-white">Services</h3>
          <ul className="space-y-3">
            <li><Link to="/showroom/naming" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Brand Identity</Link></li>
            <li><Link to="/showroom/logo" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">AI Logo Studio</Link></li>
            <li><Link to="/showroom/card" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Business Cards</Link></li>
            <li><Link to="/showroom/ui" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">UI/UX Design</Link></li>
          </ul>
        </div>

        {/* Tools Column */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="mb-4 font-mono font-medium text-[14px] tracking-widest uppercase text-white">Tools</h3>
          <ul className="space-y-3">
            <li><Link to="/showroom/naming" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Name Generator</Link></li>
            <li><Link to="/showroom/logo" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Logo Builder</Link></li>
            <li><Link to="/showroom/card" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Card Maker</Link></li>
            <li><Link to="/showroom/ui" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">UI Launchpad</Link></li>
          </ul>
        </div>

        {/* Company Column */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="mb-4 font-mono font-medium text-[14px] tracking-widest uppercase text-white">Company</h3>
          <ul className="space-y-3">
            <li><Link to="/#process" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Process</Link></li>
            <li><Link to="/#contact" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Contact</Link></li>
            <li><Link to="/showroom" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Launch Orbit</Link></li>
            <li><a href="#" className="text-zinc-400 hover:text-purple-400 text-[0.585rem] transition-colors duration-200">Privacy</a></li>
          </ul>
        </div>

      </div>

      {/* Watermark Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center text-[14vw] md:text-[20vw] lg:text-[14vw] font-black tracking-tighter leading-none text-white/[0.035] select-none pointer-events-none z-0">
        Dotflex.UI
      </div>
    </footer>
  )
}
