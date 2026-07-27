import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 100, -50, 0], y: [0, -80, 60, 0], scale: [1, 1.2, 0.9, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-accent-purple/15 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -80, 120, 0], y: [0, 100, -40, 0], scale: [1, 0.8, 1.3, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-32 w-[400px] h-[400px] rounded-full bg-accent-cyan/15 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 60, -80, 0], y: [0, -60, 80, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-accent-pink/10 blur-[100px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-purple/10 border border-accent-purple/20 text-accent-purple text-xs sm:text-sm font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-pulse" />
                AI-Powered Productivity
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight"
            >
              <span className="text-white">Plan smarter.</span>
              <br />
              <span className="text-gradient">Focus better.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              A modern AI-powered planner for tasks, habits and daily focus.
              Built for people who want to move fast and stay in sync.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <a
                href="#pricing"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-cyan text-white font-semibold text-base hover:shadow-xl hover:shadow-accent-purple/25 transition-all duration-300 hover:scale-[1.02]"
              >
                Start Free
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#demo"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-gray-300 font-semibold text-base hover:bg-white/5 hover:border-white/20 transition-all duration-300"
              >
                <Play size={16} className="text-accent-cyan" />
                Live Demo
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative bg-glass rounded-2xl sm:rounded-3xl p-5 sm:p-7 glow-purple max-w-md mx-auto">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Today's Focus</p>
                  <p className="text-xl sm:text-2xl font-bold text-white mt-0.5">78%</p>
                </div>
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 border border-white/10 flex items-center justify-center text-lg">
                  🎯
                </div>
              </div>

              <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden mb-5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '78%' }}
                  transition={{ duration: 1.5, delay: 1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-pink"
                />
              </div>

              <div className="space-y-3">
                {[
                  { text: 'Review marketing deck', done: true, color: 'from-accent-cyan to-accent-blue' },
                  { text: 'Write project brief', done: true, color: 'from-accent-purple to-accent-pink' },
                  { text: 'Team standup call', done: false, color: '' },
                ].map((task, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 1.2 + i * 0.15 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5"
                  >
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${
                      task.done
                        ? `bg-gradient-to-br ${task.color}`
                        : 'border border-white/20'
                    }`}>
                      {task.done && (
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm ${task.done ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                      {task.text}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.8 }}
                className="mt-4 p-3 rounded-xl bg-gradient-to-r from-accent-purple/10 to-accent-cyan/10 border border-accent-purple/20"
              >
                <p className="text-xs text-accent-purple font-medium flex items-center gap-1.5">
                  <span>✨</span> AI suggests: Start deep work before 11 AM for peak focus
                </p>
              </motion.div>
            </div>

            <div className="absolute -inset-4 bg-gradient-to-r from-accent-purple/20 to-accent-cyan/20 rounded-3xl blur-2xl opacity-40 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
