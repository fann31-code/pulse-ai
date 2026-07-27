import { motion } from 'framer-motion'
import { Brain, BarChart3, Sparkles } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'Smart Planning',
    description: 'AI organizes your tasks by priority and energy levels so you always know what to work on next.',
    gradient: 'from-accent-cyan to-accent-blue',
    glowColor: 'rgba(6, 182, 212, 0.12)',
  },
  {
    icon: BarChart3,
    title: 'Habit Tracking',
    description: 'Build streaks, track progress, and visualize your consistency with beautiful habit charts.',
    gradient: 'from-accent-purple to-accent-pink',
    glowColor: 'rgba(168, 85, 247, 0.12)',
  },
  {
    icon: Sparkles,
    title: 'AI Suggestions',
    description: 'Get real-time tips on focus, breaks, and scheduling — like a personal productivity coach.',
    gradient: 'from-accent-pink to-orange-400',
    glowColor: 'rgba(236, 72, 153, 0.12)',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            Everything you need to{' '}
            <span className="text-gradient">stay focused</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Powerful features wrapped in a clean, modern interface designed to keep you in the zone.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-7 sm:p-8 rounded-2xl bg-glass border border-white/5 hover:border-white/15 transition-all duration-300 cursor-default"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `0 0 40px ${feature.glowColor}, inset 0 0 40px ${feature.glowColor}` }}
                />

                <div className={`relative z-10 w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className="text-white" />
                </div>

                <h3 className="relative z-10 text-lg sm:text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="relative z-10 text-sm sm:text-base text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
