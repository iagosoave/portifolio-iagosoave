import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, MessageCircle, ArrowUpRight } from 'lucide-react'

const LINKS = [
  { label: 'Email',    display: 'iagosoave@gmail.com',          href: 'mailto:iagosoave@gmail.com',        Icon: Mail,          accent: '#a8ff3e' },
  { label: 'GitHub',   display: 'github.com/iagosoave',         href: 'https://github.com/iagosoave',      Icon: Github,        accent: '#f0f0f0' },
  { label: 'LinkedIn', display: 'linkedin.com/in/iagosoave',    href: 'https://linkedin.com/in/iagosoave', Icon: Linkedin,      accent: '#0ea5e9' },
  { label: 'WhatsApp', display: '+55 (15) 99715-5627',          href: 'https://wa.me/5515997155627',       Icon: MessageCircle, accent: '#22c55e' },
]

function Reveal({ children, delay = 0, x = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: x === 0 ? 36 : 0, x, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, x: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function ContactLink({ link, index, inView }) {
  const { label, display, href, Icon, accent } = link
  return (
    <motion.a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noreferrer"
      className="group flex items-center gap-4 p-4 sm:p-5 transition-all duration-220"
      style={{ background: '#0e0e10', border: '1px solid #1c1c1c' }}
      initial={{ opacity: 0, x: -22 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.09, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 6 }}
      onHoverStart={(e) => {
        e.currentTarget.style.borderColor = accent + '28'
        e.currentTarget.style.boxShadow = `0 4px 28px ${accent}0d`
      }}
      onHoverEnd={(e) => {
        e.currentTarget.style.borderColor = '#1c1c1c'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div className="w-0.5 self-stretch rounded-full" style={{ background: accent, opacity: 0.35 }} />
      <div className="w-9 h-9 flex items-center justify-center shrink-0 rounded-sm"
        style={{ background: accent + '0e', border: `1px solid ${accent}1c` }}
      >
        <Icon size={15} style={{ color: accent }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-['JetBrains_Mono'] text-[9px] uppercase tracking-[0.15em]" style={{ color: '#3a3a42' }}>{label}</div>
        <div className="font-['JetBrains_Mono'] text-xs sm:text-[0.78rem] truncate mt-0.5" style={{ color: '#7a7a88' }}>{display}</div>
      </div>
      <ArrowUpRight size={14} className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
        style={{ color: '#2a2a32' }}
      />
    </motion.a>
  )
}

// Code snippet decoration
const CODE_LINES = [
  { tokens: [{ t: 'const ', c: '#7c3aed' }, { t: 'developer', c: '#a8ff3e' }, { t: ' = {', c: '#6a6a78' }] },
  { tokens: [{ t: '  name: ', c: '#6a6a78' }, { t: '"Iago Soave"', c: '#f0f0f0' }, { t: ',', c: '#6a6a78' }] },
  { tokens: [{ t: '  location: ', c: '#6a6a78' }, { t: '"Sorocaba, SP"', c: '#f0f0f0' }, { t: ',', c: '#6a6a78' }] },
  { tokens: [{ t: '  stack: ', c: '#6a6a78' }, { t: '["React", "Spring", "Python"]', c: '#f0f0f0' }, { t: ',', c: '#6a6a78' }] },
  { tokens: [{ t: '  available: ', c: '#6a6a78' }, { t: 'true', c: '#22c55e' }] },
  { tokens: [{ t: '}', c: '#6a6a78' }] },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })

  return (
    <section id="contato" className="relative py-24 md:py-32 px-5 sm:px-8" ref={ref}>

      {/* Subtle bg glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(168,255,62,0.04) 0%, transparent 70%)', filter: 'blur(50px)' }}
      />

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="section-label">Contato</span>
              <h2 className="font-['Syne'] font-black text-3xl sm:text-4xl md:text-5xl text-[#f0f0f0] leading-tight mt-3 mb-5">
                Vamos construir algo{' '}
                <span className="gradient-text">incrível</span>{' '}
                juntos?
              </h2>
              <p style={{ color: '#6a6a78', lineHeight: '1.78', fontSize: '0.88rem' }}>
                Disponível para projetos freelance, parcerias e oportunidades.
                Se você tem uma ideia e precisa de alguém que entregue com excelência, é comigo.
              </p>
            </motion.div>

            {/* Code snippet */}
            <motion.div
              className="mt-8 hidden lg:block"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.6 }}
            >
              <div
                className="p-5 font-['JetBrains_Mono'] text-xs leading-7"
                style={{ background: '#0d0d10', border: '1px solid #1a1a22' }}
              >
                {/* Window dots */}
                <div className="flex gap-1.5 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </div>
                {CODE_LINES.map((line, li) => (
                  <motion.div
                    key={li}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + li * 0.08, duration: 0.4 }}
                  >
                    {line.tokens.map((tok, ti) => (
                      <span key={ti} style={{ color: tok.c }}>{tok.t}</span>
                    ))}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — links */}
          <div className="space-y-2">
            {LINKS.map((link, i) => (
              <ContactLink key={link.label} link={link} index={i} inView={inView} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid #141418' }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <div className="font-['Syne'] font-black text-sm tracking-wider">
            <span style={{ color: '#a8ff3e' }}>I</span>
            <span style={{ color: '#f0f0f0' }}>AGO </span>
            <span style={{ color: '#a8ff3e' }}>S</span>
            <span style={{ color: '#f0f0f0' }}>OAVE</span>
            <span className="font-['JetBrains_Mono'] font-normal text-[10px] tracking-widest ml-3" style={{ color: '#333340' }}>
              Fullstack Developer
            </span>
          </div>
          <div className="font-['JetBrains_Mono'] text-[10px] tracking-wider" style={{ color: '#2a2a32' }}>
            React · Spring · Python · {new Date().getFullYear()}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
