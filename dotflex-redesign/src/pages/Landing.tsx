import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Type, PenTool, LayoutTemplate, Smartphone, ArrowRight } from 'lucide-react'
import { Button } from '../components/ui'
import { BentoCard, PrototypesSection } from '../components'
import { GlobalNav, Footer } from '../components'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
}

export function Landing() {
  const navigate = useNavigate()
  const { scrollY } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0])
  const heroY = useTransform(scrollY, [0, 400], [0, 100])
  const bgY = useTransform(scrollY, [0, 800], [0, 200])

  const videoRef = useRef<HTMLVideoElement>(null)

  const tools = [
    { id: 'naming', name: 'Naming Architecture', desc: 'Bespoke syllable systems, structured word marks, and deliberate naming matrices.', icon: Type, path: '/showroom/naming' },
    { id: 'logo', name: 'Vector Identity', desc: 'Precision bezier layout systems, grid frameworks, and high-fidelity output structures.', icon: PenTool, path: '/showroom/logo' },
    { id: 'card', name: 'Physical Collateral', desc: 'Bespoke paper layouts, material specifications, and simulated edge-gilding details.', icon: LayoutTemplate, path: '/showroom/card' },
    { id: 'ui', name: 'Interface Design', desc: 'Figma token sync, responsive layout variables, and custom CSS components.', icon: Smartphone, path: '/showroom/ui' }
  ]

  useEffect(() => {
    let lastScrollY = window.scrollY
    let pauseTimeout: NodeJS.Timeout | null = null

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const video = videoRef.current

      if (!video) return

      // Play only if scrolling down
      if (currentScrollY > lastScrollY) {
        if (pauseTimeout) {
          clearTimeout(pauseTimeout)
          pauseTimeout = null
        }

        if (video.paused) {
          video.play().catch(() => { })
        }

        // Pause 150ms after scrolling stops
        pauseTimeout = setTimeout(() => {
          if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause()
          }
        }, 150)
      } else if (currentScrollY < lastScrollY) {
        // Pause immediately if scrolling up
        if (!video.paused) {
          video.pause()
        }
      }

      lastScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    // Initialize paused
    if (videoRef.current) {
      videoRef.current.pause()
    }

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (pauseTimeout) clearTimeout(pauseTimeout)
    }
  }, [])

  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 300)
    }
  }, [])

  return (
    <div className="min-h-screen text-white flex flex-col font-sans relative overflow-hidden">
      {/* Background Dot Grid */}
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none z-0 fixed" />

      {/* Global Navigation */}
      <GlobalNav />

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-12 max-w-full min-h-[75vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0 hero-gradient-overlay pointer-events-none" />
        <div className="absolute inset-0 z-0 dot-grid opacity-30 pointer-events-none" />

        <motion.div
          className="relative z-10 max-w-7xl mx-auto w-full px-6 flex flex-col items-center"
          style={{ opacity: heroOpacity, y: heroY }}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-[0.9945rem] leading-[1.326rem] text-purple-400/90 mb-6 backdrop-blur-md shadow-2xl">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
            Dotflex.UI 2.0 is live
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-[2.4863rem] sm:text-[2.9835rem] md:text-[3.978rem] lg:text-[4.9725rem] font-semibold tracking-tight font-display text-white max-w-4xl text-center mx-auto leading-[1.1] mb-4 drop-shadow-lg pb-2">
            Premium digital identities,<br />engineered with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-fuchsia-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.5)]">precision.</span>
          </motion.h1>
          <motion.div variants={fadeInUp} className="w-full max-w-4xl mx-auto mt-8 mb-4" style={{ perspective: "1500px" }}>
            <motion.div 
              initial={{ rotateX: -90, transformOrigin: "bottom center" }}
              animate={{ rotateX: 0 }}
              transition={{ duration: 1.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="laptop-frame relative z-20"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="laptop-screen">
                {/* Content */}
                <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
                  <span className="text-zinc-500 font-mono text-[0.6825rem]">Dotflex.UI Workspace</span>
                </div>
              </div>
            </motion.div>
            <div className="laptop-base relative z-10" />
          </motion.div>

          {/* Grid Info / Subtext */}
          <div className="w-full flex flex-col items-center gap-6 pt-6 border-t border-[rgba(255,255,255,0.08)] mt-4">
            <motion.p variants={fadeInUp} className="text-[1.5084rem] leading-[2.1547rem] text-zinc-200 max-w-xl text-center mx-auto">
              A design engineering studio crafting deliberate brand systems, type interfaces, and production-ready design tokens for technical teams.
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
              <Button variant="primary" size="lg" onClick={() => navigate('/showroom')} className="w-full sm:w-auto min-w-[200px] text-[1.02rem] leading-[1.53rem]">
                Explore Showroom
              </Button>
              <Button variant="secondary" size="lg" onClick={() => { document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) }} className="w-full sm:w-auto min-w-[160px] text-[1.02rem] leading-[1.53rem]">
                Our Approach
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Prototypes Section */}
      <PrototypesSection />

      {/* Services Section */}
      <section id="services" className="relative z-10 py-8 max-w-7xl mx-auto px-6 border-t border-[rgba(255,255,255,0.08)] w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center max-w-2xl mx-auto mb-6 space-y-2"
        >
          <motion.span variants={fadeInUp} className="text-[0.585rem] font-semibold text-zinc-400 uppercase tracking-[0.3em]">Capabilities</motion.span>
          <motion.h2 variants={fadeInUp} className="text-[1.17rem] md:text-[1.4625rem] font-bold font-display text-white tracking-tight">
            Uncompromised <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.4)]">Quality.</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[0.8872rem] text-zinc-400 mt-2 font-medium">We construct foundational design systems specifically for forward-looking enterprises.</motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {/* Pillar 1 */}
          <motion.div variants={fadeInUp} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <BentoCard className="group relative flex flex-col min-h-[220px] w-full p-6 shadow-2xl bg-[rgba(10,10,10,0.6)] backdrop-blur-3xl border-t border-[rgba(255,255,255,0.06)] border-x border-[rgba(255,255,255,0.02)]">
              {/* Top Row: badge + label */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[0.585rem] font-mono font-bold text-purple-400 bg-purple-500/20 border border-purple-500/30 rounded-md px-2.5 py-1">01</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono">Structure</span>
              </div>
              {/* Content */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-[0.6825rem] font-semibold text-white font-display mb-2 group-hover:text-teal-50 transition-colors">Brand Architecture</h3>
                <p className="text-[0.7605rem] text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                  Foundational identities built on geometric logic, structural naming matrices, and deliberate typographic pairings.
                </p>
              </div>
              {/* Bottom accent */}
              <div className="mt-4 h-[2px] w-full bg-zinc-800/40 relative overflow-hidden rounded-full">
                <div className="absolute inset-y-0 left-0 w-1/4 group-hover:w-full bg-gradient-to-r from-purple-400 via-purple-400 to-transparent transition-all duration-500 ease-out" />
              </div>
            </BentoCard>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div variants={fadeInUp} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <BentoCard className="group relative flex flex-col min-h-[220px] w-full p-6 shadow-2xl bg-[rgba(10,10,10,0.6)] backdrop-blur-3xl border-t border-[rgba(255,255,255,0.06)] border-x border-[rgba(255,255,255,0.02)]">
              {/* Top Row: badge + label */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[0.585rem] font-mono font-bold text-purple-400 bg-purple-500/20 border border-purple-500/30 rounded-md px-2.5 py-1">02</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono">Execution</span>
              </div>
              {/* Content */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-[0.6825rem] font-semibold text-white font-display mb-2 group-hover:text-teal-50 transition-colors">Visual Systems</h3>
                <p className="text-[0.7605rem] text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                  Visual guidelines engineered around hyper-minimal rulesets — path weights, proportional grids, and optical clarity.
                </p>
              </div>
              {/* Bottom accent */}
              <div className="mt-4 h-[2px] w-full bg-zinc-800/40 relative overflow-hidden rounded-full">
                <div className="absolute inset-y-0 left-0 w-1/4 group-hover:w-full bg-gradient-to-r from-purple-400 via-purple-400 to-transparent transition-all duration-500 ease-out" />
              </div>
            </BentoCard>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div variants={fadeInUp} whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <BentoCard className="group relative flex flex-col min-h-[220px] w-full p-6 shadow-2xl bg-[rgba(10,10,10,0.6)] backdrop-blur-3xl border-t border-[rgba(255,255,255,0.06)] border-x border-[rgba(255,255,255,0.02)]">
              {/* Top Row: badge + label */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[0.585rem] font-mono font-bold text-purple-400 bg-purple-500/20 border border-purple-500/30 rounded-md px-2.5 py-1">03</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-mono">Scale</span>
              </div>
              {/* Content */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="text-[0.6825rem] font-semibold text-white font-display mb-2 group-hover:text-teal-50 transition-colors">Interface Tokens</h3>
                <p className="text-[0.7605rem] text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                  Production-ready design token systems with micro-animations, razor-sharp spacing, and optimized color contrasts.
                </p>
              </div>
              {/* Bottom accent */}
              <div className="mt-4 h-[2px] w-full bg-zinc-800/40 relative overflow-hidden rounded-full">
                <div className="absolute inset-y-0 left-0 w-1/4 group-hover:w-full bg-gradient-to-r from-purple-400 via-purple-400 to-transparent transition-all duration-500 ease-out" />
              </div>
            </BentoCard>
          </motion.div>
        </motion.div>

      </section>

      {/* Interactive Capabilities List */}
      <section id="tools" className="relative z-10 py-8 border-t border-[rgba(255,255,255,0.08)] w-full bg-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-6"
          >
            <motion.span variants={fadeInUp} className="text-[0.585rem] font-semibold text-zinc-400 uppercase tracking-[0.3em]">Interactive Instruments</motion.span>
            <motion.h2 variants={fadeInUp} className="text-[1.17rem] md:text-[1.4625rem] font-bold font-display mt-2 text-white tracking-tight">
              Design Systems <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300 drop-shadow-[0_0_15px_rgba(192,132,252,0.4)]">Showroom.</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-[0.8872rem] text-zinc-400 mt-2 font-medium">Select a workspace utility below to test and preview code-ready configurations in real time.</motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {tools.map((tool) => (
              <motion.div
                key={tool.id}
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(tool.path)}
                className="group p-6 rounded-2xl glass hover:border-purple-400/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.06)] cursor-pointer transition-all duration-300 flex items-start gap-4 shadow-xl relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="relative z-10 h-10 w-10 shrink-0 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-zinc-400 group-hover:text-purple-400 group-hover:border-purple-500/50 transition-all duration-500 group-hover:-translate-y-1">
                  <div className="absolute -inset-2 bg-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <tool.icon className="h-5 w-5 relative z-10 transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="relative z-10 flex-1">
                  <h4 className="text-[0.6825rem] font-semibold text-white flex items-center justify-between">
                    {tool.name}
                    <ArrowRight className="h-4 w-4 text-zinc-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all duration-300" />
                  </h4>
                  <p className="text-[0.7605rem] text-zinc-200 mt-1 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Onboarding / Process */}
      <section id="process" className="relative z-10 py-10 max-w-4xl mx-auto px-6 text-center border-t border-[rgba(255,255,255,0.08)] w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.span variants={fadeInUp} className="text-[0.585rem] font-semibold text-zinc-400 uppercase tracking-[0.3em] mb-3 block">Deployment</motion.span>
          <motion.h2 variants={fadeInUp} className="text-[1.4625rem] sm:text-[1.755rem] font-bold font-display mb-4 tracking-tight text-white">
            Streamlined <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300 drop-shadow-[0_0_15px_rgba(192,132,252,0.4)]">execution.</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[0.8872rem] text-zinc-400 mb-6 max-w-2xl mx-auto font-medium leading-relaxed">
            Our process eliminates friction. We deliver comprehensive brand guidelines and component libraries directly to your engineering team.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col items-center gap-6">
            <Button variant="primary" size="lg" onClick={() => navigate('/showroom')} className="min-w-[220px] shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)]">
              View Live Examples
            </Button>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-[rgba(255,255,255,0.08)] mt-2 font-mono text-[10px] uppercase tracking-wider">
              <span className="flex items-center gap-2 text-zinc-300"><span className="h-1 w-1 bg-purple-400 rounded-full" /> Ready-to-use tokens</span>
              <span className="flex items-center gap-2 text-zinc-300"><span className="h-1 w-1 bg-purple-400 rounded-full" /> Figma synchronization</span>
              <span className="flex items-center gap-2 text-zinc-300"><span className="h-1 w-1 bg-purple-400 rounded-full" /> Comprehensive guidelines</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
