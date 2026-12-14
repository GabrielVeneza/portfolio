import { useRef } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { profile, whatsappUrl } from './config'
import { useActiveSection, useScrolledPast, useSpotlight, useTheme } from './hooks'
import { Intro, ThemeButton, sections } from './components/Intro'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { WhatsappIcon } from './components/Icons'
import { ParticleField } from './components/ParticleField'

const sectionIds = sections.map((s) => s.id)

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const active = useActiveSection(sectionIds)
  const spotRef = useRef<HTMLDivElement>(null)
  useSpotlight(spotRef)
  const scrolled = useScrolledPast(8)
  const pastIntro = useScrolledPast(520)
  const showFab = pastIntro && active !== 'contato'

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div ref={spotRef} className="spotlight" aria-hidden="true" />
      <ParticleField section={active} />

      <div className="shell">
        <div className="topbar" data-scrolled={scrolled}>
          <a href="#" className="topbar-name">
            {profile.name}
          </a>
          <ThemeButton theme={theme} onToggle={toggleTheme} />
        </div>

        <Intro active={active} theme={theme} onToggleTheme={toggleTheme} />

        <main id="conteudo" className="main">
          <Projects />
          <Services />
          <About />
          <Contact />
          <footer className="footer">
            <p>
              Projetado e desenvolvido por {profile.name} com React e Vite. Tipografia Geist.{' '}
              © {new Date().getFullYear()}
            </p>
          </footer>
        </main>
      </div>

      <AnimatePresence>
        {showFab && (
          <motion.a
            key="fab"
            className="btn btn-primary fab"
            href={whatsappUrl()}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          >
            <WhatsappIcon size={18} />
            WhatsApp
          </motion.a>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
