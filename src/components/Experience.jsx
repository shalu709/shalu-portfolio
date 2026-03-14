import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiCalendar, FiMapPin } from 'react-icons/fi'

const timeline = [
  {
    year: '2024 – Present',
    role: 'Self-Taught Web Developer',
    org: 'Independent',
    location: 'Noida, India',
    desc: 'Building real-world HTML/CSS/JS projects and deploying them on GitHub. Exploring React and modern frontend tooling.',
    current: true,
  },
  {
    year: '2024 – Present',
    role: 'B.Sc. Student',
    org: 'Sharda University',
    location: 'Greater Noida, UP',
    desc: "Pursuing a bachelor's in science. Balancing academics with self-study in web development and DSA.",


    current: true,
  },
  {
    year: '2024',
    role: 'DSA Practitioner (C++)',
    org: 'Self-Study',
    location: 'Remote',
    desc: 'Solving data structures and algorithm challenges daily in C++. Documenting progress publicly on GitHub.',
    current: false,
  },
  {
    year: 'Alumni',
    role: 'Student',
    org: 'DAV School, Kathmandu',
    location: 'Nepal',
    desc: 'School foundation from DAV Kathmandu — developed a disciplined learning mindset.',
    current: false,
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-xs tracking-widest uppercase text-accent mb-4 font-medium">Journey</p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            My Story So Far
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent" />

          <div className="flex flex-col gap-10 pl-14 sm:pl-20">
            {timeline.map((item, i) => {
              const ref2 = useRef(null)
              const inView2 = useInView(ref2, { once: true, margin: '-60px' })
              return (
                <motion.div
                  key={i}
                  ref={ref2}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView2 ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Dot */}
                  <div className={`absolute -left-10 sm:-left-14 top-1.5 w-3 h-3 rounded-full border-2 ${item.current ? 'border-accent bg-accent/50' : 'border-muted bg-border'}`} />

                  <div className="glass glass-hover rounded-2xl p-6">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-text font-semibold text-base">{item.role}</h3>
                      {item.current && <span className="tag text-[10px] px-2 py-0.5">Current</span>}
                    </div>
                    <p className="text-accent text-sm font-medium mb-3">{item.org}</p>
                    <div className="flex flex-wrap gap-4 mb-3 text-xs text-muted">
                      <span className="flex items-center gap-1.5"><FiCalendar size={11} />{item.year}</span>
                      <span className="flex items-center gap-1.5"><FiMapPin size={11} />{item.location}</span>
                    </div>
                    <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
