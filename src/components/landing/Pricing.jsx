import { motion } from 'framer-motion'
import Icon from '../common/Icon'

const plans = [
  {
    name: 'Starter',
    price: '$2,999',
    period: '/month',
    description: 'Perfect for growing platforms',
    features: [
      'Up to 100K moderation cases/month',
      'AI + Human review',
      'Basic analytics',
      'Email support',
      'Slack integration',
      'API access',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$9,999',
    period: '/month',
    description: 'For established platforms at scale',
    features: [
      'Up to 1M moderation cases/month',
      'Advanced AI + Human review',
      'Real-time analytics dashboard',
      '24/7 phone support',
      'Custom integrations',
      'API access with webhooks',
      'Custom policies',
      'Dedicated account manager',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    description: 'For massive platforms & custom needs',
    features: [
      'Unlimited moderation cases',
      'White-label options',
      'Custom AI models',
      'Dedicated infrastructure',
      'SLA guarantee (99.9%)',
      'On-premises deployment',
      'Custom integrations',
      'Dedicated team + support',
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-50 mb-4 tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Choose the perfect plan for your platform. All plans include our core moderation capabilities.
          </p>
        </motion.div>

        {/* Plans */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ staggerChildren: 0.15, delayChildren: 0 }}
          viewport={{ once: true }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className={`rounded-2xl p-8 border transition-all ${
                plan.highlighted
                  ? 'bg-black border-white/50 ring-1 ring-white/40 transform scale-[1.03]'
                  : 'bg-black border-white/10 hover:border-white/25'
              }`}
              whileHover={!plan.highlighted ? { y: -4 } : {}}
            >
              {plan.highlighted && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-black mb-4">
                  <span className="w-1.5 h-1.5 bg-black rounded-full" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">Most popular</span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-slate-100 mb-2">{plan.name}</h3>
              <p className="text-sm text-slate-500 mb-6">{plan.description}</p>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-slate-50">{plan.price}</span>
                  <span className="text-slate-500">{plan.period}</span>
                </div>
              </div>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-full font-semibold text-sm tracking-[0.18em] uppercase transition-all duration-200 mb-8 ${
                  plan.highlighted
                    ? 'bg-white hover:bg-transparent text-black hover:text-white border border-white'
                    : 'bg-transparent hover:bg-white/5 text-slate-200 border border-white/15'
                }`}
              >
                Get Started
              </button>

              {/* Features */}
              <div className="space-y-4">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Icon name="check" size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-400">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
