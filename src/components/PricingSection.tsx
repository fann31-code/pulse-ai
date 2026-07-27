import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'For getting started with basic productivity tools.',
    features: ['3 daily tasks', 'Basic habit tracking', '1 AI suggestion/day', 'Weekly summary'],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/month',
    description: 'For power users who want full AI-powered productivity.',
    features: ['Unlimited tasks', 'Advanced habit analytics', 'Unlimited AI coaching', 'Focus score & insights', 'Priority support', 'Custom themes'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Simple, transparent <span className="text-gradient">pricing</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Start free, upgrade when you're ready. No hidden fees.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-2xl p-7 sm:p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-glass border-2 border-accent-purple/40 glow-purple'
                  : 'bg-glass border border-white/5 hover:border-white/15'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan text-white text-xs font-semibold">
                  Recommended
                </span>
              )}

              <h3 className="text-lg font-bold text-white">{plan.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl sm:text-5xl font-extrabold text-white">{plan.price}</span>
                <span className="text-gray-500 text-sm">{plan.period}</span>
              </div>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">{plan.description}</p>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.highlighted
                        ? 'bg-gradient-to-br from-accent-purple to-accent-cyan'
                        : 'bg-white/10'
                    }`}>
                      <Check size={12} className="text-white" strokeWidth={3} />
                    </div>
                    <span className="text-sm text-gray-300">{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`mt-8 w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-accent-purple to-accent-cyan text-white hover:shadow-xl hover:shadow-accent-purple/25 hover:scale-[1.02]'
                    : 'border border-white/10 text-gray-300 hover:bg-white/5 hover:border-white/20'
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
