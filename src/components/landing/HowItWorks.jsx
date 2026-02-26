import { motion } from 'framer-motion'
import Icon from '../common/Icon'

const steps = [
  {
    number: '01',
    title: 'Content Detection',
    description: 'New content is automatically scanned with our ML models. AI generates initial classification and confidence scores.',
    icon: 'search',
  },
  {
    number: '02',
    title: 'Moderation Review',
    description: 'Cases sent to human moderators with AI recommendations. They review context, make decisions, and provide feedback.',
    icon: 'user',
  },
  {
    number: '03',
    title: 'Action & Learning',
    description: 'Actions taken (remove, restrict, warn). System learns from decisions to improve future accuracy.',
    icon: 'lightning',
  },
  {
    number: '04',
    title: 'Audit & Analytics',
    description: 'Complete audit trail logged. Metrics tracked for compliance, reporting, and continuous improvement.',
    icon: 'chart',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-50 mb-4 tracking-tight">How GuardLayer works</h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A streamlined workflow combining AI intelligence and human judgment
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Arrow connector (hide on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-10 w-20 h-0.5 border-t border-dashed border-white/20" />
              )}

              <div className="bg-black border border-white/10 rounded-2xl p-8 h-full">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/25 mb-4">
                    <span className="text-sm font-mono font-semibold text-slate-100">{step.number}</span>
                  </div>
                  <Icon name={step.icon} size={28} className="text-slate-100 mb-4" />
                  <h3 className="text-lg font-semibold text-slate-100 tracking-tight">{step.title}</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
