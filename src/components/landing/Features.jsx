import { motion } from 'framer-motion'
import Icon from '../common/Icon'

const features = [
  {
    id: 1,
    icon: 'bot',
    title: 'Intelligent Detection',
    description: 'ML-powered system detects violations across text, images, and user behavior. Continuously learns from moderator decisions.',
    color: '#6366f1',
  },
  {
    id: 2,
    icon: 'compare',
    title: 'Human-in-the-Loop',
    description: 'Moderators review AI decisions with full context. Override when needed and teach the system to improve.',
    color: '#10b981',
  },
  {
    id: 3,
    icon: 'shield',
    title: 'Comprehensive Coverage',
    description: 'Handle hate speech, spam, harassment, dangerous content, CSAM detection, and custom policy enforcement.',
    color: '#f59e0b',
  },
  {
    id: 4,
    icon: 'audit',
    title: 'Complete Audit Trail',
    description: 'Every decision logged with full context. Track moderator actions, AI confidence scores, and policy changes.',
    color: '#ef4444',
  },
  {
    id: 5,
    icon: 'chart',
    title: 'Real-Time Analytics',
    description: 'Monitor moderation metrics, moderator performance, violation trends, and system health in real-time dashboards.',
    color: '#8b5cf6',
  },
  {
    id: 6,
    icon: 'lock',
    title: 'Enterprise Security',
    description: 'Role-based access control, encryption, secure API integrations, and compliance with GDPR, CCPA standards.',
    color: '#06b6d4',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Features() {
  return (
    <section id="features" className="py-24 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-50 mb-4 tracking-tight">
            Built for modern teams
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Everything you need to maintain a safe, trustworthy community with minimum overhead
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              className="bg-black border border-white/10 rounded-2xl p-8 hover:border-white/25 transition-all hover:-translate-y-1.5 hover:shadow-[0_0_80px_rgba(255,255,255,0.05)]"
              whileHover={{ y: -8 }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 relative border border-white/20 bg-white/5"
              >
                <Icon name={feature.icon} size={24} className="text-slate-100" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
