import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiArrowRight } from 'react-icons/fi'

const projects = [
  {
    title: 'Mayra Kurochi',
    type: 'Frontend / UI',
    desc: 'A visually rich website with modern HTML/CSS techniques. Clean layout, smooth UI, and pixel-perfect design.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/shalu709/Mayra_Kurochi',
    color: '#a78bfa',
  },
  {
    title: 'Car Pool App',
    type: 'Full Stack App',
    desc: 'A carpool app that helps people share rides daily. Saves money, reduces traffic, and makes commuting more social and eco-friendly.',
    tags: ['Java', 'OOP', 'App Design'],
    github: 'https://github.com/shalu709/car-pool',
    color: '#34d399',
  },
  {
    title: 'Carpool Database',
    type: 'Backend / Database',
    desc: 'Database design for a carpool system storing users, ride details, and bookings with relational foreign key structure.',
    tags: ['SQL', 'DB Design', 'Relational'],
    github: 'https://github.com/shalu709/Carpool',
    color: '#f59e0b',
  },
  {
    title: 'ProManage',
    type: 'Project Tool',
    desc: 'A project management application built with Java, focused on task organization and team productivity workflows.',
    tags: ['Java', 'OOP', 'Productivity'],
    github: 'https://github.com/shalu709/promanage',
    color: '#f472b6',
  },
  {
    title: 'DSA Journey (C++)',
    type: 'Learning Log',
    desc: 'A curated repository of Data Structures and Algorithm problems solved in C++, documenting my daily coding grind.',
    tags: ['C++', 'DSA', 'Algorithms'],
    github: 'https://github.com/shalu709/DSA-Journey-CPP',
    color: '#60a5fa',
  },
  {
    title: 'Portfolio Website',
    type: 'Personal Branding',
    desc: 'A dark glassmorphism portfolio site showcasing my work, skills and growth as a developer. This very site!',
    tags: ['HTML', 'CSS', 'Design'],
    github: 'https://github.com/shalu709/portfolio',
    color: '#a78bfa',
  },
]

function ProjectCard({ project, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="glass glass-hover rounded-3xl p-6 flex flex-col gap-4 group relative overflow-hidden cursor-pointer"
    >
      {/* Glow */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}15 0%, transparent 70%)` }}
          />
        )}
      </AnimatePresence>

      <div className="flex items-start justify-between gap-2">
        <span className="tag" style={{ color: project.color, borderColor: `${project.color}30`, background: `${project.color}10` }}>
          {project.type}
        </span>
        <div className="flex items-center gap-2">
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="text-muted hover:text-accent transition-colors" onClick={e => e.stopPropagation()}>
            <FiGithub size={16} />
          </a>
        </div>
      </div>

      <div>
        <h3 className="text-text font-semibold text-lg mb-2 group-hover:text-white transition-colors">{project.title}</h3>
        <p className="text-muted text-sm leading-relaxed">{project.desc}</p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map(tag => (
          <span key={tag} className="text-xs text-muted/70 bg-white/5 px-2 py-0.5 rounded-md font-mono">{tag}</span>
        ))}
      </div>

      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 text-xs text-accent font-medium group-hover:gap-2 transition-all duration-200"
      >
        View on GitHub <FiArrowRight size={12} />
      </a>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-32 px-6 relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-accent/5 blur-[120px] pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-xs tracking-widest uppercase text-accent mb-4 font-medium">Projects</p>
          <h2 className="font-display text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
            Things I've Built
          </h2>
          <p className="text-muted max-w-md text-base leading-relaxed">
            A collection of projects from my GitHub — real work, real learning.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
