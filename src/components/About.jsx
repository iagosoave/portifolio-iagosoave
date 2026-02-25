import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, GraduationCap, Code2 } from 'lucide-react'

const STATS = [
  { value: '21', label: 'Anos' },
  { value: '12+', label: 'Techs' },
  { value: '10+', label: 'Projetos' },
  { value: '2', label: 'Anos exp.' },
]

function Reveal({ children, delay = 0, x = 0, y = 40 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, x, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, x: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="sobre" className="relative py-24 md:py-32 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Photo */}
          <Reveal x={-40} y={0}>
            <div className="relative w-full max-w-xs mx-auto md:mx-0">
              <div className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t border-l border-[#a8ff3e]" />
              <div className="absolute -top-2.5 -right-2.5 w-6 h-6 border-t border-r border-[#a8ff3e]" />
              <div className="absolute -bottom-2.5 -left-2.5 w-6 h-6 border-b border-l border-[#a8ff3e]" />
              <div className="absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b border-r border-[#a8ff3e]" />
              <div className="overflow-hidden">
                <img
                  src="/images/eu.jpg"
                  alt="Iago Soave"
                  className="w-full h-auto"
                  style={{ filter: 'contrast(1.06) brightness(0.97)' }}
                />
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <div className="space-y-7">
            <Reveal delay={0.1}>
              <span className="section-label">Sobre mim</span>
              <h2 className="font-['Syne'] font-black text-3xl sm:text-4xl text-[#f0f0f0] leading-tight mt-3">
                Código que{' '}
                <span className="gradient-text">resolve</span>{' '}
                problemas reais.
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <p style={{ color: '#6a6a78', lineHeight: '1.78' }}>
                Tenho 21 anos, formado em ADS pela{' '}
                <span style={{ color: '#f0f0f0' }}>FACENS</span> e trabalho com
                desenvolvimento fullstack há mais de 2 anos. Crio desde interfaces
                modernas em <span style={{ color: '#a8ff3e' }}>React</span> até
                APIs robustas com <span style={{ color: '#a8ff3e' }}>Spring Boot</span> e
                automações em <span style={{ color: '#a8ff3e' }}>Python</span>.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-col gap-2.5">
                {[
                  [MapPin, 'Sorocaba, São Paulo'],
                  [GraduationCap, 'ADS · FACENS'],
                  [Code2, 'Fullstack Developer'],
                ].map(([Icon, text]) => (
                  <div key={text} className="flex items-center gap-3 text-sm" style={{ color: '#6a6a78' }}>
                    <Icon size={13} style={{ color: '#a8ff3e' }} />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="grid grid-cols-4 gap-3 pt-5 border-t border-[#1c1c1c]">
                {STATS.map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <div className="font-['Syne'] font-black text-2xl" style={{ color: '#a8ff3e' }}>{value}</div>
                    <div className="font-['JetBrains_Mono'] text-[9px] uppercase tracking-wider mt-0.5" style={{ color: '#444450' }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
