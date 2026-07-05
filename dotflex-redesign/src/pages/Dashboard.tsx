import React, { useState, useEffect } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Type, PenTool, LayoutTemplate, Smartphone, ArrowLeft, ArrowRight, Grid, Sun, Moon } from 'lucide-react'
import { BentoCard } from '../components'

export function Dashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  // Showroom menu items
  const sidebarItems = [
    { icon: Type, name: 'Naming Architecture', path: '/showroom/naming', desc: 'Syllables, Suffixes & trademark scanning' },
    { icon: PenTool, name: 'Vector Logo', path: '/showroom/logo', desc: 'Precision Bezier curves & aspect ratios' },
    { icon: LayoutTemplate, name: 'Physical Collateral', path: '/showroom/card', desc: 'Material & finish simulations' },
    { icon: Smartphone, name: 'Interface Tokens', path: '/showroom/ui', desc: 'Unified Design Token synchronizers' },
  ]

  const isHome = location.pathname === '/showroom' || location.pathname === '/showroom/'

  return (
    <div className="min-h-screen text-white flex flex-col font-sans">
      {/* Top Bar Navigation */}
      <header className="h-16 border-b border-[rgba(255,255,255,0.08)] bg-[rgba(10,10,10,0.8)] backdrop-blur-[24px] flex items-center justify-between px-6 z-20 shrink-0">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 border-2 border-[#00cfc8] rounded-full flex items-center justify-center text-[#00cfc8] font-mono text-[10px] font-bold transition-transform duration-300 group-hover:scale-105">
              D
            </div>
            <span className="font-semibold text-white tracking-wider text-[0.585rem] uppercase">
              Dotflex.UI
            </span>
          </Link>
          
          <div className="h-4 w-[1px] bg-[rgba(255,255,255,0.1)]" />
          
          <span className="text-[0.585rem] text-zinc-200 font-medium">
            Studio Showroom
          </span>
        </div>

        {/* Theme Toggle & Back to main site link */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-zinc-200 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-center cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
          </button>
          <Link 
            to="/" 
            className="flex items-center gap-1.5 text-[0.585rem] text-zinc-200 hover:text-white transition-colors duration-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return</span>
          </Link>
        </div>
      </header>

      {/* Main Grid: Sidebar + Canvas */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side Rail: Capabilities Index */}
        <aside className="w-64 border-r border-[rgba(255,255,255,0.08)] bg-[rgba(5,5,5,1)] flex flex-col justify-between p-4 shrink-0">
          <div className="space-y-6">
            <div className="text-[10px] font-medium text-zinc-100 uppercase tracking-widest px-3">
              Capabilities
            </div>
            <nav className="space-y-1">
              <Link 
                to="/showroom"
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[0.585rem] font-medium transition-all duration-200 ${
                  isHome 
                    ? 'bg-white text-black' 
                    : 'text-zinc-200 hover:text-white hover:bg-[rgba(255,255,255,0.05)]'
                }`}
              >
                <Grid className="h-4 w-4" />
                <span>Showroom Index</span>
              </Link>
              {sidebarItems.map((item, i) => {
                const isActive = location.pathname === item.path
                return (
                  <Link 
                    key={i}
                    to={item.path}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[0.585rem] font-medium transition-all duration-200 ${
                      isActive 
                        ? 'bg-white text-black' 
                        : 'text-zinc-200 hover:text-white hover:bg-[rgba(255,255,255,0.05)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`h-4 w-4 ${isActive ? 'text-black' : 'text-zinc-200'}`} />
                      <span>{item.name}</span>
                    </div>
                  </Link>
                )
              })}
            </nav>
          </div>

          <div className="border-t border-[rgba(255,255,255,0.08)] pt-4">
            <div className="p-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] rounded-lg text-center">
              <span className="block text-[10px] font-medium text-zinc-100">WORKSPACE STATUS</span>
              <span className="block text-[10px] font-medium text-brand-cyan mt-1 flex items-center justify-center gap-1.5 font-mono">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan animate-pulse"></span>
                ONLINE
              </span>
            </div>
          </div>
        </aside>

        {/* Content Canvas */}
        <main className="flex-1 overflow-y-auto p-8 custom-scrollbar relative">
          <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none z-0" />
          
          <div className="relative z-10">
            {isHome ? (
              /* Showroom Index / Home page */
              <div className="space-y-8 max-w-5xl">
                <div className="border-b border-[rgba(255,255,255,0.08)] pb-6 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan shrink-0">
                    <Grid className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h2 className="text-[0.975rem] font-bold font-display text-white">Digital Capabilities</h2>
                    <p className="text-[0.7605rem] text-zinc-200 mt-1">Explore real-time interactive configurations for our primary design suites.</p>
                  </div>
                </div>

                {/* Showcase Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sidebarItems.map((item, i) => (
                    <BentoCard 
                      key={i} 
                      className="p-6 cursor-pointer flex flex-col justify-between min-h-[160px]"
                      onClick={() => navigate(item.path)}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className={`h-8 w-8 rounded-md bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-center`}>
                            <item.icon className="h-4.5 w-4.5 text-zinc-100 group-hover:text-white" />
                          </div>
                          <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white text-[0.6825rem]">{item.name}</h4>
                          <p className="text-[0.7605rem] text-zinc-200 mt-1 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </BentoCard>
                  ))}
                </div>
              </div>
            ) : (
              <Outlet />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
