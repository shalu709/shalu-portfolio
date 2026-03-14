import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiCode2, FiLayout, FiTerminal, FiGitBranch, FiDatabase, FiPackage } from 'react-icons/fi'

const skills = [
  { label: 'HTML5', level: 90, icon: FiLayout },
  { label: 'CSS3', level: 85, icon: FiLayout },
  { label: 'JavaScript', level: 70, icon: FiCode2 },
  { label: 'C++', level: 75, icon: FiTerminal },
  { label: 'Git & GitHub', level: 80, icon: FiGitBranch },
  { label: 'Java', level: 65, icon: FiPackage },
  { label: 'SQL / Databases', level: 60, icon: FiDatabase },
  { label: 'React (Learning)', level: 40, icon: FiCode2 },
]

function SkillBar({ label, level, icon: Icon, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="glass glass-hover rounded-2xl p-5"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-text font-medium text-sm">
          <Icon size={15} className="text-accent" />
          {label}
        </div>
        <span className="text-accent text-xs font-semibold">{level}%</span>
      </div>
      <div className="h-1.5 bg-border rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-accent to-violet-400 rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-violet-900/10 blur-[100px] pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs tracking-widest uppercase text-accent mb-4 font-medium">Skills</p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            My Toolkit
          </h2>
          <p className="text-muted max-w-md mb-12 text-base leading-relaxed">
            Technologies I work with and skills I'm actively building—honest percentages, no fluff.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((s, i) => (
            <SkillBar key={s.label} {...s} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  )
}
