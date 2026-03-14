import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowRight } from 'react-icons/fi'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/3 to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs tracking-widest uppercase text-accent mb-6 font-medium">Contact</p>
          <h2 className="font-display text-5xl sm:text-7xl font-black text-white leading-tight mb-3">
            Let's
          </h2>
          <h2 className="font-display text-5xl sm:text-7xl font-black text-gradient leading-tight mb-8">
            Talk.
          </h2>
          <p className="text-muted text-base max-w-md mx-auto leading-relaxed mb-12">
            Whether it's a collaboration, an internship opportunity, or just a chat about tech — my inbox is open.
          </p>

          <a
            href="mailto:shalu@example.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-accent text-bg font-bold text-base hover:bg-violet-400 transition-all duration-200 mb-16 group"
          >
            Say Hello
            <FiArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>

          <div className="flex items-center justify-center gap-6 mt-4">
            {[
              { icon: FiGithub, href: 'https://github.com/shalu709', label: 'GitHub' },
              { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
              { icon: FiMail, href: 'mailto:shalu@example.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors duration-200 glass px-4 py-2.5 rounded-full border border-border hover:border-accent/30"
              >
                <Icon size={15} />
                {label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
