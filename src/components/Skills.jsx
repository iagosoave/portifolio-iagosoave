import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const SKILLS = [
  { name: 'React',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',          color: '#61dafb', cat: 'Frontend' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', color: '#f7df1e', cat: 'Frontend' },
  { name: 'Tailwind',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',color: '#06b6d4', cat: 'Frontend' },
  { name: 'Angular',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angularjs/angularjs-original.svg',   color: '#dd0031', cat: 'Frontend' },
  { name: 'Java',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',             color: '#ea2d2e', cat: 'Backend'  },
  { name: 'Spring',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',         color: '#6db33f', cat: 'Backend'  },
  { name: 'Python',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',         color: '#3776ab', cat: 'Backend'  },
  { name: 'Django',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg',            color: '#44b78b', cat: 'Backend'  },
  { name: 'Node.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',         color: '#339933', cat: 'Backend'  },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', color: '#336791', cat: 'Database' },
  { name: 'SQL',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',           color: '#4479a1', cat: 'Database' },
  { name: 'Supabase',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg',     color: '#3ecf8e', cat: 'Database' },
]

const CATS = ['Todos', 'Frontend', 'Backend', 'Database']

const CAT_COLORS = {
  Frontend: '#61dafb',
  Backend:  '#6db33f',
  Database: '#3ecf8e',
  Todos:    '#a8ff3e',
}

function SkillCard({ skill, i, inView }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      className="relative flex flex-col items-center gap-2.5 py-5 px-3 overflow-hidden"
      style={{
        background: '#0e0e10',
        border: `1px solid ${hovered ? skill.color + '35' : '#1c1c1c'}`,
        boxShadow: hovered ? `0 6px 28px ${skill.color}18` : 'none',
        transition: 'border-color 0.22s, box-shadow 0.22s',
      }}
      layout
      initial={{ opacity: 0, y: 22, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      transition={{ delay: i * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
    >
      {/* Top glow line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${skill.color}70, transparent)` }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.18 }}
      />

      {/* Icon */}
      <div className="relative w-9 h-9 flex items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: skill.color }}
          animate={{ opacity: hovered ? 0.12 : 0, scale: hovered ? 1.4 : 1 }}
          transition={{ duration: 0.2 }}
        />
        <img
          src={skill.icon}
          alt={skill.name}
          className="w-7 h-7 object-contain relative z-10"
          style={skill.name === 'Django' ? {
            filter: 'brightness(0) saturate(100%) invert(64%) sepia(60%) saturate(500%) hue-rotate(108deg)',
          } : undefined}
        />
      </div>

      <span
        className="font-['JetBrains_Mono'] text-[10px] tracking-wide text-center leading-tight transition-colors duration-200"
        style={{ color: hovered ? skill.color : '#525260' }}
      >
        {skill.name}
      </span>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos' ? SKILLS : SKILLS.filter((s) => s.cat === active)

  return (
    <section id="skills" className="relative py-24 md:py-32 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto" ref={ref}>

        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">Stack Tecnológico</span>
          <h2 className="font-['Syne'] font-black text-3xl sm:text-4xl md:text-5xl text-[#f0f0f0] mt-3">
            Tecnologias que{' '}
            <span className="gradient-text">domino</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          className="flex flex-wrap gap-2 mb-8"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.55 }}
        >
          {CATS.map((cat) => {
            const isActive = active === cat
            const c = CAT_COLORS[cat]
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="relative px-4 py-1.5 font-['JetBrains_Mono'] text-[11px] tracking-widest uppercase transition-all duration-200 overflow-hidden"
                style={{
                  background: isActive ? `${c}12` : 'transparent',
                  border: `1px solid ${isActive ? c + '40' : '#1c1c1c'}`,
                  color: isActive ? c : '#525260',
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="skills-tab"
                    className="absolute inset-0"
                    style={{ background: `${c}08` }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-3"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} i={i} inView={inView} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
