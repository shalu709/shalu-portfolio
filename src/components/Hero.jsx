import { motion } from 'framer-motion'
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } }
}
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 pt-20">
      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-violet-800/10 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-6"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-muted font-medium tracking-widest uppercase">Available for opportunities</span>
          </motion.div>

          {/* Headline */}
          <motion.div variants={fadeUp} className="overflow-hidden">
            <h1 className="font-display text-6xl sm:text-8xl md:text-[9rem] leading-none font-black tracking-tighter text-white uppercase">
              SHALU
            </h1>
          </motion.div>
          <motion.div variants={fadeUp} className="overflow-hidden -mt-4 md:-mt-8">
            <h1 className="font-display text-6xl sm:text-8xl md:text-[9rem] leading-none font-black tracking-tighter text-gradient uppercase">
              KUSHWAHA
            </h1>
          </motion.div>

          {/* Sub info row */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 mt-2">
            <span className="tag">Web Developer</span>
            <span className="tag">DSA / C++</span>
            <span className="tag">B.Sc. @ Sharda University</span>
            <span className="text-muted text-sm">📍 Noida, India</span>
          </motion.div>

          {/* Tagline */}
          <motion.p variants={fadeUp} className="max-w-xl text-base md:text-lg text-muted leading-relaxed">
            Self-taught web developer turning ideas into responsive, beautiful interfaces.
            Grinding DSA in C++ and building projects that <span className="text-text font-medium">actually ship.</span>
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-bg font-semibold text-sm hover:bg-violet-400 transition-all duration-200"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-muted hover:border-accent hover:text-accent transition-all duration-200 text-sm font-medium"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div variants={fadeUp} className="flex items-center gap-5 mt-4">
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
                className="text-muted hover:text-accent transition-colors duration-200"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <FiArrowDown size={16} />
        </motion.div>
      </motion.div>

      {/* Marquee strip */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-border overflow-hidden py-3">
        <div className="marquee-track text-muted text-xs tracking-widest uppercase select-none">
          {Array(8).fill('Web Developer · HTML · CSS · JavaScript · C++ · DSA · React · Git · ').join('')}
        </div>
      </div>
    </section>
  )
}
