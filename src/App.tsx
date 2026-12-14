import { useRef } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { profile, whatsappUrl } from './config'
import { useActiveSection, useScrolledPast, useSpotlight, useTheme } from './hooks'
import { Header, Intro, Socials, sections } from './components/Intro'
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
      <ParticleField />

      <Header active={active} scrolled={scrolled} theme={theme} onToggleTheme={toggleTheme} />

      <main id="conteudo" className="main">
        <Intro />
        <Projects />
        <Services />
        <About />
        <Contact />
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>
            <strong>{profile.name}</strong>
            <span>
              {profile.role} · {profile.city}
            </span>
          </p>
          <div className="footer-links">
            <a className="link" href={whatsappUrl()} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            {profile.email && (
              <a className="link" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            )}
            <span className="footer-socials">
              <Socials />
            </span>
          </div>
          <p className="footer-copy">© {new Date().getFullYear()}</p>
        </div>
      </footer>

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
            <WhatsappIcon size={24} />
            <span className="sr-only">Conversar no WhatsApp</span>
          </motion.a>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
