import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { Button } from './ui'

export function GlobalNav() {
  const navigate = useNavigate()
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

  const handleScroll = (id: string) => {
    // If on homepage, scroll to element, else redirect to home first
    if (window.location.pathname === '/') {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/#${id}`)
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed top-0 left-0 right-0 z-50 w-full border-b border-[rgba(255,255,255,0.08)] bg-[rgba(0,0,0,0.8)] backdrop-blur-[24px] shadow-lg shadow-black/20 rounded-b-2xl"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <Link to="/" className="flex flex-1 items-center gap-2.5 group shrink-0 justify-start">
          <div className="w-8 h-8 border-2 border-[#c084fc] rounded-full flex items-center justify-center text-[#c084fc] font-mono text-[0.71rem] font-bold transition-transform duration-300 group-hover:scale-105">
            D
          </div>
          <span className="font-semibold text-white tracking-wider text-[0.8rem]">
            Dotflex.UI
          </span>
        </Link>
        <div className="hidden md:flex flex-1 items-center justify-center gap-6">
            <button
              onClick={() => handleScroll('services')}
              className="text-[0.71rem] font-medium text-zinc-200 hover:text-white transition-colors duration-200"
            >
              Services
            </button>
            <button
              onClick={() => handleScroll('tools')}
              className="text-[0.71rem] font-medium text-zinc-200 hover:text-white transition-colors duration-200"
            >
              Capabilities
            </button>
            <button
              onClick={() => handleScroll('process')}
              className="text-[0.71rem] font-medium text-zinc-200 hover:text-white transition-colors duration-200"
            >
              Process
            </button>
            <button
              onClick={() => handleScroll('contact')}
              className="text-[0.71rem] font-medium text-zinc-200 hover:text-white transition-colors duration-200"
            >
              Contact
            </button>
          </div>

          <div className="hidden md:flex flex-1 items-center justify-end gap-4 shrink-0 pl-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-zinc-200 hover:text-white hover:bg-white/5 transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
            </button>
            <Button
              variant="primary"
              onClick={() => navigate('/showroom')}
              className="text-[0.71rem] font-semibold px-4 py-2"
            >
              View Showroom
            </Button>
          </div>
      </div>
    </motion.nav>
  )
}
