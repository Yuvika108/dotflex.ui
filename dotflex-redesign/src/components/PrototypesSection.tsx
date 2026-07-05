import React from 'react'
import { motion } from 'framer-motion'
import { Layout, Palette, Type, Smartphone } from 'lucide-react'
import { BentoCard } from './BentoCard'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
}

export function PrototypesSection() {
  const prototypes = [
    {
      id: 1,
      title: "Mobile Interface",
      description: "Sleek iOS-native feel with glassmorphism panels.",
      icon: Smartphone,
      accentClass: "group-hover:border-cyan-500/30",
      iconClass: "group-hover:text-cyan-400",
      barClass: "bg-gradient-to-r from-cyan-400 to-blue-500"
    },
    {
      id: 2,
      title: "Admin Dashboard",
      description: "High-density data visualization and control center.",
      icon: Layout,
      accentClass: "group-hover:border-purple-500/30",
      iconClass: "group-hover:text-purple-400",
      barClass: "bg-gradient-to-r from-purple-400 to-pink-500"
    },
    {
      id: 3,
      title: "Color System",
      description: "Semantic tokens for accessible contrast ratios.",
      icon: Palette,
      accentClass: "group-hover:border-amber-500/30",
      iconClass: "group-hover:text-amber-400",
      barClass: "bg-gradient-to-r from-amber-400 to-orange-500"
    },
    {
      id: 4,
      title: "Typography Scale",
      description: "Fluid responsive text sizing with variable fonts.",
      icon: Type,
      accentClass: "group-hover:border-emerald-500/30",
      iconClass: "group-hover:text-emerald-400",
      barClass: "bg-gradient-to-r from-emerald-400 to-teal-500"
    }
  ]

  return (
    <section id="prototypes" className="relative z-10 py-16 max-w-7xl mx-auto px-6 border-t border-[rgba(255,255,255,0.08)] w-full">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="mb-10 text-center"
      >
        <motion.span variants={fadeInUp} className="text-[0.585rem] font-semibold text-zinc-400 uppercase tracking-[0.3em] block mb-3">
          Showcase
        </motion.span>
        <motion.h2 variants={fadeInUp} className="text-[1.4625rem] sm:text-[1.755rem] font-bold font-display text-white tracking-tight">
          Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.4)]">Prototypes.</span>
        </motion.h2>
        <motion.p variants={fadeInUp} className="text-[0.8872rem] text-zinc-400 mt-3 font-medium max-w-xl mx-auto">
          Explore our latest interactive prototypes, featuring cutting-edge UI patterns and high-performance animations.
        </motion.p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {prototypes.map((proto) => (
          <motion.div key={proto.id} variants={fadeInUp} whileHover={{ y: -4 }}>
            <BentoCard className="h-full group flex flex-col p-6 shadow-2xl bg-[rgba(10,10,10,0.6)] backdrop-blur-3xl border-t border-[rgba(255,255,255,0.06)] border-x border-[rgba(255,255,255,0.02)] relative overflow-hidden">
              <div className="mb-5">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] transition-all duration-300 ${proto.accentClass}`}>
                  <proto.icon className={`w-5 h-5 text-zinc-400 transition-colors duration-300 ${proto.iconClass}`} />
                </div>
              </div>
              <h3 className="text-[0.8872rem] font-semibold text-white font-display mb-2 group-hover:text-teal-50 transition-colors">
                {proto.title}
              </h3>
              <p className="text-[0.7605rem] text-zinc-400 leading-relaxed flex-1 group-hover:text-zinc-300 transition-colors">
                {proto.description}
              </p>
              
              <div className="mt-6 h-[2px] w-full bg-zinc-800/40 relative overflow-hidden rounded-full">
                <div className={`absolute inset-y-0 left-0 w-1/4 group-hover:w-full transition-all duration-500 ease-out ${proto.barClass}`} />
              </div>
            </BentoCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
