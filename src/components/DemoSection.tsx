import { motion } from 'framer-motion'
import { Check, Flame, Lightbulb } from 'lucide-react'

const tasks = [
  { text: 'Review marketing deck', done: true },
  { text: 'Write project brief', done: true },
  { text: 'Team standup call', done: false },
]

const habits = [
  { name: 'Morning meditation', pct: 85, color: 'from-accent-cyan to-accent-blue' },
  { name: 'Read 20 pages', pct: 60, color: 'from-accent-purple to-accent-pink' },
]

export default function DemoSection() {
  const completedCount = tasks.filter((t) => t.done).length
  const progressPct = Math.round((completedCount / tasks.length) * 100)

  return (
    <section id="demo" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            See it <span className="text-gradient">in action</span>
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            A quick look at how Pulse AI helps you plan and track your day.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative max-w-3xl mx-auto"
        >
          <div className="bg-glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 glow-cyan">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">Today's Progress</p>
                <p className="text-3xl sm:text-4xl font-bold text-white mt-1">{progressPct}%</p>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/20">
                <Flame size={14} className="text-accent-cyan" />
                <span className="text-xs text-accent-cyan font-medium">3 day streak</span>
              </div>
            </div>

            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden mb-8">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${progressPct}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-pink"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Tasks</h3>
                <div className="space-y-3">
                  {tasks.map((task, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors"
                    >
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${
                        task.done
                          ? 'bg-gradient-to-br from-accent-cyan to-accent-blue'
                          : 'border border-white/20'
                      }`}>
                        {task.done && <Check size={12} className="text-white" strokeWidth={3} />}
                      </div>
                      <span className={`text-sm ${task.done ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                        {task.text}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Habits</h3>
                  <div className="space-y-3">
                    {habits.map((habit, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                        className="p-3 rounded-xl bg-white/[0.03] border border-white/5"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-300">{habit.name}</span>
                          <span className="text-xs font-semibold text-gray-500">{habit.pct}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${habit.pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.9 + i * 0.15, ease: 'easeOut' }}
                            className={`h-full rounded-full bg-gradient-to-r ${habit.color}`}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1.1 }}
                  className="p-4 rounded-xl bg-gradient-to-r from-accent-purple/10 to-accent-cyan/10 border border-accent-purple/20"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-purple/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Lightbulb size={16} className="text-accent-purple" />
                    </div>
                    <div>
                      <p className="text-xs text-accent-purple font-semibold uppercase tracking-wider mb-1">AI Tip of the Day</p>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        You're most focused between 9-11 AM. Schedule your hardest tasks in that window.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          <div className="absolute -inset-6 bg-gradient-to-r from-accent-cyan/10 to-accent-purple/10 rounded-3xl blur-3xl opacity-30 -z-10" />
        </motion.div>
      </div>
    </section>
  )
}
