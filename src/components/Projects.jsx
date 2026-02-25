import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ExternalLink, Pause, Volume2, VolumeX, ArrowUpRight } from 'lucide-react'

// ——— CORRECT IMAGE ASSIGNMENTS ———
// site-1.png  = HackTrading
// site-4.png  = AdamasAds
// site-5.png  = Método ATO
// site-6.png  = Lobos do Airbnb
// mentoria.png = Mentoria 5 Desafio
// scraper.png  = Price Tracker

const PROJECTS = [
  {
    id: 'hacktrading',
    title: 'HackTrading',
    link: 'https://hacktrading.com.br',
    image: '/images/site-1.png',
    category: 'Landing Page',
    tags: ['React', 'Tailwind'],
    accent: '#22c55e',
    description:
      'Comunidade definitiva para evolução consistente no trading. Dark theme profissional com design de alta conversão, depoimentos integrados e estratégias testadas para traders.',
  },
  {
    id: 'mentoria',
    title: 'Mentoria 5 Desafio',
    link: 'https://mentoria5desafio.com.br',
    image: '/images/mentoria.png',
    category: 'Landing Page',
    tags: ['React', 'Tailwind'],
    accent: '#eab308',
    description:
      'Site de mentoria para Sandra Tonidandel — "Gestão Estratégica para Escolas de Excelência". Design executivo voltado para líderes educacionais que buscam superávit estratégico.',
  },
  {
    id: 'metodoato',
    title: 'Método ATO',
    link: 'https://metodoato.com',
    image: '/images/site-5.png',
    category: 'Landing Page',
    tags: ['React', 'Tailwind'],
    accent: '#f59e0b',
    description:
      'LP premium para o Método ATO de Cristofer Leone. Visual dark com acentos dourados, voltada para profissionais que buscam excelência e expansão de impacto.',
  },
  {
    id: 'adamas',
    title: 'AdamasAds',
    link: 'https://adamasads.com',
    image: '/images/site-4.png',
    category: 'Site Institucional',
    tags: ['React', 'Tailwind'],
    accent: '#3b82f6',
    description:
      'Agência de tráfego pago — "Transformamos Dados em Resultados". Design corporativo azul transmitindo autoridade em análise estratégica e gestão de mídia paga.',
  },
  {
    id: 'pedro',
    title: 'Workshop Airbnb',
    link: 'https://lp-pedro.netlify.app',
    image: '/images/site-6.png',
    category: 'Landing Page',
    tags: ['React', 'Tailwind'],
    accent: '#f59e0b',
    description:
      'LP para Workshop "Lobos do Airbnb & Booking" — como faturar +300€/mês por alojamento. Tema dark/dourado com prova social e CTA otimizado para conversão.',
  },
]

// ——— SECTION REVEAL ———
function SectionReveal({ children, delay = 0, direction = 'up' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })
  const initial = {
    opacity: 0,
    y: direction === 'up' ? 45 : direction === 'down' ? -45 : 0,
    x: direction === 'left' ? 45 : direction === 'right' ? -45 : 0,
    scale: 0.96,
  }
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, y: 0, x: 0, scale: 1 } : initial}
      transition={{ delay, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ——— VIDEO PROJECT ———
function VideoProject({ inView }) {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [muted, setMuted] = useState(true)
  const [controls, setControls] = useState(false)

  const togglePlay = () => {
    if (!videoRef.current) return
    playing ? videoRef.current.pause() : videoRef.current.play()
    setPlaying(!playing)
  }
  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !muted
    setMuted(!muted)
  }

  return (
    <motion.div
      className="relative overflow-hidden"
      style={{ background: '#0e0e10', border: '1px solid #1c1c1c' }}
      initial={{ opacity: 0, y: 50, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setControls(true)}
      onMouseLeave={() => setControls(false)}
    >
      {/* Video — autoplay, muted, loop */}
      <div className="relative w-full">
        <video
          ref={videoRef}
          src="/video/blackshade.mp4"
          className="w-full h-auto block"
          autoPlay
          muted={muted}
          loop
          playsInline
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        {/* Inline controls */}
        <AnimatePresence>
          {controls && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-3"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex gap-3 items-center">
                <button onClick={togglePlay} className="text-white/60 hover:text-white transition-colors">
                  {playing ? <Pause size={15} /> : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </button>
                <button onClick={toggleMute} className="text-white/60 hover:text-white transition-colors">
                  {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
              </div>
              <span className="font-['JetBrains_Mono'] text-[9px] text-white/30 tracking-widest uppercase">Black Shade</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info */}
      <div className="p-6 sm:p-8 border-t border-[#1c1c1c]">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
          <div>
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-widest uppercase" style={{ color: 'rgba(168,255,62,0.45)' }}>
              Agência Publicitária · São Paulo
            </span>
            <div className="flex items-center gap-3 mt-1.5 mb-3">
              <h3 className="font-['Syne'] font-black text-2xl sm:text-3xl text-[#f0f0f0]">
                Black Shade
              </h3>
              <a
                href="https://blackshadefilms.com.br/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 px-3 py-1 font-['JetBrains_Mono'] text-[9px] tracking-widest uppercase transition-all duration-200 hover:border-[rgba(168,255,62,0.4)] hover:text-[#a8ff3e]"
                style={{ border: '1px solid rgba(168,255,62,0.18)', color: 'rgba(168,255,62,0.5)' }}
              >
                <ExternalLink size={9} />
                Ver Site
              </a>
            </div>
            <p style={{ color: '#6a6a78', fontSize: '0.875rem', lineHeight: '1.72', maxWidth: '520px' }}>
              Desenvolvimento completo da identidade digital da Black Shade, agência
              publicitária de São Paulo. Animações cinematográficas, visual sofisticado
              e alta performance para captação de clientes premium.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:justify-end sm:max-w-[180px]">
            {['React', 'Tailwind', 'Framer Motion'].map((t) => (
              <span key={t} className="px-2.5 py-1 font-['JetBrains_Mono'] text-[9px] tracking-wider uppercase"
                style={{ background: 'rgba(168,255,62,0.06)', border: '1px solid rgba(168,255,62,0.14)', color: 'rgba(168,255,62,0.65)' }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ——— SCRAPER CARD ———
function ScraperCard({ inView }) {
  return (
    <motion.div
      className="relative overflow-hidden"
      style={{ background: '#0e0e10', border: '1px solid #1c1c1c' }}
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: 0.1, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -7, boxShadow: '0 14px 40px rgba(34,197,94,0.1)' }}
    >
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #22c55e50, transparent)' }} />
      <img src="/images/scraper.png" alt="Price Scraper" className="w-full h-auto block" />
      <div className="p-5">
        <span className="font-['JetBrains_Mono'] text-[9px] tracking-widest uppercase" style={{ color: 'rgba(34,197,94,0.55)' }}>
          Sistema Web · Python + Django
        </span>
        <div className="flex items-center gap-3 mt-1 mb-2">
          <h3 className="font-['Syne'] font-bold text-lg text-[#f0f0f0]">Price Scraper</h3>
          <a
            href="https://scrapingmonitarpreco.netlify.app/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 px-3 py-1 font-['JetBrains_Mono'] text-[9px] tracking-widest uppercase transition-all duration-200 hover:border-[rgba(34,197,94,0.4)] hover:text-[#22c55e]"
            style={{ border: '1px solid rgba(34,197,94,0.18)', color: 'rgba(34,197,94,0.5)' }}
          >
            <ExternalLink size={9} />
            Ver Site
          </a>
        </div>
        <p style={{ color: '#6a6a78', fontSize: '0.8rem', lineHeight: '1.68' }}>
          Monitoramento de preços em tempo real. Rastreia variações em KaBuM!, Trocafone e Dafiti
          com histórico detalhado e alertas de queda de preço automáticos.
        </p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {['Python', 'Django', 'React', 'PostgreSQL'].map((t) => (
            <span key={t} className="px-2 py-0.5 font-['JetBrains_Mono'] text-[8px] tracking-wider uppercase"
              style={{ background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.18)', color: 'rgba(34,197,94,0.65)' }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ——— AGENCY CARD ———
function AgencyCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false)
  return (
    <motion.div
      className="relative overflow-hidden"
      style={{
        background: '#0e0e10',
        border: `1px solid ${hovered ? project.accent + '28' : '#1c1c1c'}`,
        boxShadow: hovered ? `0 14px 44px ${project.accent}0d` : 'none',
        transition: 'border-color 0.22s, box-shadow 0.28s',
      }}
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: (index + 2) * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -7 }}
    >
      <motion.div
        className="h-px w-full"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}55, transparent)` }}
        animate={{ opacity: hovered ? 1 : 0.3 }}
      />

      {/* Full image — no crop */}
      <div className="relative overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-auto block"
          animate={{ scale: hovered ? 1.03 : 1 }}
          transition={{ duration: 0.55 }}
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, #0e0e10 0%, transparent 50%)` }} />

        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 font-['JetBrains_Mono'] text-[10px] tracking-wider uppercase text-white"
                style={{ background: 'rgba(8,8,8,0.65)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink size={11} /> Ver Site
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <span className="font-['JetBrains_Mono'] text-[9px] tracking-widest uppercase" style={{ color: `${project.accent}70` }}>
              {project.category}
            </span>
            <h3 className="font-['Syne'] font-bold text-base sm:text-lg text-[#f0f0f0] mt-0.5">{project.title}</h3>
          </div>
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="mt-1 w-7 h-7 flex items-center justify-center shrink-0 transition-all duration-200"
            style={{
              border: `1px solid ${hovered ? project.accent + '45' : '#252528'}`,
              color: hovered ? project.accent : '#444450',
            }}
          >
            <ArrowUpRight size={12} />
          </a>
        </div>
        <p style={{ color: '#6a6a78', fontSize: '0.78rem', lineHeight: '1.65' }} className="line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.tags.map((t) => (
            <span key={t} className="px-2 py-0.5 font-['JetBrains_Mono'] text-[8px] tracking-wider uppercase"
              style={{ background: `${project.accent}08`, border: `1px solid ${project.accent}1e`, color: `${project.accent}70` }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ——— SECTION ———
export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-70px' })

  return (
    <section id="projetos" className="relative py-24 md:py-32 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto" ref={ref}>

        <motion.div
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">Projetos</span>
          <h2 className="font-['Syne'] font-black text-3xl sm:text-4xl md:text-5xl text-[#f0f0f0] mt-3">
            O que eu <span className="gradient-text">construí</span>
          </h2>
        </motion.div>

        {/* Video — featured */}
        <div className="mb-5">
          <VideoProject inView={inView} />
        </div>

        {/* Grid: scraper + 5 agency sites */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <ScraperCard inView={inView} />
          {PROJECTS.map((p, i) => (
            <AgencyCard key={p.id} project={p} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
