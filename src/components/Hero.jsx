import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const ROLES = [
  'Desenvolvedor Fullstack',
  'React & Spring Developer',
  'Python & Django Dev',
  'UI Builder',
]

const CODE_SYMBOLS = [
  '<div>', '</>', '{ }', '=>', 'async', 'await', 'const',
  '[ ]', '&&', 'useState', 'import', '.map()', 'return',
  'git push', 'SELECT *', '@Component', 'axios', 'npm run',
]

function CodeParticle({ symbol, startX, delay, duration }) {
  return (
    <motion.span
      className="absolute select-none pointer-events-none"
      style={{
        left: `${startX}%`,
        bottom: '-5%',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: `${0.55 + Math.random() * 0.4}rem`,
        color: `rgba(168, 255, 62, ${0.07 + Math.random() * 0.08})`,
      }}
      animate={{ y: [0, '-115vh'], opacity: [0, 0.7, 0.7, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'linear',
        times: [0, 0.08, 0.92, 1],
      }}
    >
      {symbol}
    </motion.span>
  )
}

function useTypewriter(words) {
  const [text, setText] = useState('')
  const [idx, setIdx] = useState(0)
  const [del, setDel] = useState(false)
  const [pause, setPause] = useState(false)

  useEffect(() => {
    if (pause) {
      const t = setTimeout(() => { setPause(false); setDel(true) }, 2000)
      return () => clearTimeout(t)
    }
    const word = words[idx]
    if (!del) {
      if (text.length < word.length) {
        const t = setTimeout(() => setText(word.slice(0, text.length + 1)), 70)
        return () => clearTimeout(t)
      }
      setPause(true)
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), 38)
        return () => clearTimeout(t)
      }
      setDel(false)
      setIdx((i) => (i + 1) % words.length)
    }
  }, [text, del, pause, idx, words])

  return text
}

const particles = CODE_SYMBOLS.flatMap((sym, si) =>
  Array.from({ length: 2 }, (_, j) => ({
    id: `${si}-${j}`,
    symbol: sym,
    startX: 2 + Math.random() * 96,
    delay: (si * 2 + j * 8.5) % 18,
    duration: 14 + Math.random() * 14,
  }))
)

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-5 sm:px-8">

      {/* Code particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <CodeParticle key={p.id} {...p} />
        ))}
      </div>

      {/* Radial spotlight */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[80vh]"
          style={{ background: 'radial-gradient(ellipse at center, rgba(168,255,62,0.04) 0%, transparent 65%)' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">

        {/* Label */}
        <motion.div
          className="flex justify-center mb-7"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <span className="section-label">Fullstack Developer · Sorocaba, SP</span>
        </motion.div>

        {/* IAGO */}
        <div className="overflow-hidden mb-1">
          <motion.h1
            className="font-['Syne'] font-black leading-[0.88] tracking-tighter select-none text-[#f0f0f0]"
            style={{ fontSize: 'clamp(4.5rem, 17vw, 14rem)' }}
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            IAGO
          </motion.h1>
        </div>

        {/* SOAVE */}
        <div className="overflow-hidden mb-8">
          <motion.h2
            className="font-['Syne'] font-black leading-[0.9] tracking-[0.08em] select-none"
            style={{ fontSize: 'clamp(2.8rem, 9.5vw, 8rem)' }}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span style={{ color: '#a8ff3e' }}>SOA</span>
            <span style={{ color: '#f0f0f0' }}>VE</span>
          </motion.h2>
        </div>

        {/* Typewriter */}
        <motion.p
          className="font-['JetBrains_Mono'] text-sm sm:text-base tracking-widest uppercase mb-10 h-6"
          style={{ color: '#555560' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          {typed}
          <span className="typing-cursor" />
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
        >
          <motion.button
            onClick={() => document.querySelector('#projetos')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-9 py-3.5 font-['Syne'] font-bold text-sm tracking-widest uppercase text-[#080808] bg-[#a8ff3e]"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Ver Projetos
          </motion.button>
          <motion.button
            onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-9 py-3.5 font-['Syne'] font-bold text-sm tracking-widest uppercase text-[#a8ff3e]"
            style={{ border: '1px solid rgba(168,255,62,0.25)' }}
            whileHover={{ borderColor: 'rgba(168,255,62,0.55)', background: 'rgba(168,255,62,0.05)' }}
            whileTap={{ scale: 0.97 }}
          >
            Contato
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll line */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-12 origin-top"
        style={{ background: 'linear-gradient(to bottom, #a8ff3e40, transparent)' }}
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: [0, 1, 0] }}
        transition={{ delay: 2, duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #080808, transparent)' }}
      />
    </section>
  )
}
