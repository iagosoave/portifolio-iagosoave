import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

// Animated divider between sections
function SectionDivider() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="relative max-w-5xl mx-auto px-5 sm:px-8 py-2">
      <div className="relative h-px overflow-hidden">
        <div className="absolute inset-0" style={{ background: '#1a1a20' }} />
        <motion.div
          className="absolute inset-y-0 left-0"
          style={{ background: 'linear-gradient(90deg, transparent, #a8ff3e40, #a8ff3e60, transparent)' }}
          initial={{ x: '-100%' }}
          animate={inView ? { x: '200%' } : { x: '-100%' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="bg-[#080808] text-[#f0f0f0] min-h-screen overflow-x-hidden">
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Contact />
      </main>
    </div>
  )
}
