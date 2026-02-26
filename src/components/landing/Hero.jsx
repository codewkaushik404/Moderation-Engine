import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import Icon from '../common/Icon'

export default function Hero() {
  const navigate = useNavigate()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  }

  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden">
      {/* Contour-style background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-16 rounded-[2.5rem] border border-white/10" />
        <div className="absolute inset-24 rounded-[2.5rem] border border-white/5" />
        <div className="absolute inset-32 rounded-[2.5rem] border border-white/5" />
        <motion.div
          className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-[3rem] border border-white/15 bg-[radial-gradient(circle_at_0_0,#ffffff15,transparent_60%)]"
          animate={{ y: [0, 20, -10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -right-32 bottom-0 h-[520px] w-[520px] rounded-[3.5rem] border border-white/10 bg-[radial-gradient(circle_at_100%_100%,#ffffff18,transparent_55%)]"
          animate={{ y: [0, -30, 10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Copy */}
        <div>
          <motion.div variants={itemVariants} className="mb-8 inline-flex">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-slate-200">
                GuardLayer Moderation Engine
              </span>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 text-slate-50 tracking-tight"
          >
            Precision
            <span className="mx-2 inline-block align-baseline text-[0.65em] tracking-[0.35em] uppercase text-slate-500">
              content
            </span>
            control at scale.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-slate-400 mb-10 max-w-xl leading-relaxed"
          >
            A unified surface for reviewing, routing, and auditing every decision your platform makes. Built for teams who
            need clarity over chaos, not another noisy dashboard.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 sm:items-center mb-10"
          >
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3 rounded-full border border-white/40 bg-white text-black font-semibold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-transparent hover:text-white transition-colors duration-200"
            >
              Launch moderation workspace
              <Icon name="chevron" size={18} className="translate-y-[0.5px]" />
            </button>
            <button className="px-8 py-3 rounded-full border border-white/15 text-slate-200 text-sm font-medium flex items-center justify-center gap-2 hover:border-white/40 hover:bg-white/5 transition-colors duration-200">
              <Icon name="play" size={18} />
              View 3‑minute walkthrough
            </button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-8 text-xs uppercase tracking-[0.16em] text-slate-500"
          >
            <div>
              <div className="text-sm font-semibold text-slate-100 mb-1">99.2% signal precision</div>
              <div>Across language + abuse classes</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-100 mb-1">Sub‑3s triage</div>
              <div>Median time to first action</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-100 mb-1">Full decision trail</div>
              <div>Every event, every override</div>
            </div>
          </motion.div>
        </div>

        {/* Visual panel */}
        <motion.div
          variants={itemVariants}
          className="relative h-[340px] md:h-[420px] lg:h-[460px] rounded-[2.5rem] border border-white/15 bg-gradient-to-br from-slate-900 via-black to-slate-950 overflow-hidden"
        >
          <div className="absolute inset-6 rounded-[2rem] border border-white/10" />
          <div className="absolute inset-10 rounded-[2rem] border border-white/5" />
          <div className="absolute inset-0 opacity-70">
            <div className="absolute inset-[-120px] bg-[radial-gradient(circle_at_0_0,#ffffff12,transparent_55%),radial-gradient(circle_at_100%_0,#ffffff10,transparent_55%),radial-gradient(circle_at_0_100%,#ffffff08,transparent_55%),radial-gradient(circle_at_100%_100%,#ffffff12,transparent_55%)]" />
          </div>
          <div className="absolute inset-8 grid grid-cols-4 grid-rows-6 gap-1 opacity-25">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                // eslint-disable-next-line react/no-array-index-key
                key={i}
                className="border border-white/10 rounded-[999px]"
              />
            ))}
          </div>
          <div className="absolute bottom-6 left-8 right-8 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-slate-400">
            <span>Live queues · Policies · Signals</span>
            <span className="text-slate-300">GuardLayer / 2024</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
