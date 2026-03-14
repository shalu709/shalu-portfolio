import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiCode, FiBookOpen, FiZap } from 'react-icons/fi'

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs tracking-widest uppercase text-accent mb-4 font-medium">About Me</p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <FadeIn delay={0.1}>
              <h2 className="font-display text-4xl sm:text-5xl font-black text-white leading-tight mb-8">
                Building the web,<br />
                <span className="text-gradient">one line at a time.</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-muted leading-relaxed text-base mb-5">
                Hey! I'm <span className="text-text font-semibold">Shalu Kushwaha</span>, a B.Sc. student at Sharda University and a self-taught web developer passionate about building clean, functional interfaces with HTML, CSS, and JavaScript.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-muted leading-relaxed text-base mb-5">
                Alongside frontend development, I'm grinding <span className="text-text font-semibold">Data Structures & Algorithms in C++</span> — sharpening my problem-solving fundamentals every day.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <p className="text-muted leading-relaxed text-base">
                I love shipping real projects — from carpool apps to project management tools. Each build teaches me something new, and I document the journey on GitHub.
              </p>
            </FadeIn>
          </div>

          <div className="flex flex-col gap-4">
            {[
              {
                icon: FiCode,
                title: 'Frontend Development',
                desc: 'Crafting responsive, pixel-perfect UIs with HTML, CSS & JavaScript. Exploring React for modern component-driven apps.',
              },
              {
                icon: FiZap,
                title: 'DSA & Problem Solving',
                desc: 'Consistently solving data structures and algorithm problems in C++ to build a strong CS foundation.',
              },
              {
                icon: FiBookOpen,
                title: 'Continuous Learning',
                desc: 'B.Sc. student at Sharda University + self-study. Learning by building, failing, and shipping real projects.',
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <FadeIn key={title} delay={0.15 * (i + 1)}>
                <div className="glass glass-hover rounded-2xl p-6 flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="text-text font-semibold mb-1 text-sm">{title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
