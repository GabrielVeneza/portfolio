import { motion, type Variants } from 'motion/react'
import { MapPin, Moon, Sun } from 'lucide-react'
import { profile, whatsappUrl } from '../config'
import type { Theme } from '../hooks'
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from './Icons'

export const sections = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'contato', label: 'Contato' },
]

const ease = [0.25, 1, 0.5, 1] as const

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

type Props = { active: string; theme: Theme; onToggleTheme: () => void }

export function ThemeButton({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const next = theme === 'dark' ? 'claro' : 'escuro'
  return (
    <button type="button" className="icon-btn" onClick={onToggle} aria-label={`Mudar para tema ${next}`} title={`Tema ${next}`}>
      {theme === 'dark' ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
    </button>
  )
}

export function Socials() {
  return (
    <>
      <a className="icon-btn" href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub (abre em nova aba)">
        <GithubIcon size={19} />
      </a>
      <a className="icon-btn" href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (abre em nova aba)">
        <LinkedinIcon size={18} />
      </a>
      <a className="icon-btn" href={profile.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram (abre em nova aba)">
        <InstagramIcon size={18} />
      </a>
    </>
  )
}

export function Intro({ active, theme, onToggleTheme }: Props) {
  return (
    <header className="intro">
      <motion.div variants={container} initial="hidden" animate="show">
        <motion.h1 variants={item} className="intro-name">
          {profile.name}
        </motion.h1>
        <motion.p variants={item} className="intro-role">
          {profile.role}{' '}
          <span className="intro-city">
            <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
            {profile.city}
          </span>
        </motion.p>
        <motion.p variants={item} className="intro-pitch">
          Crio sites, landing pages e sistemas web para pequenos negócios e startups. Rápidos, bonitos em
          qualquer tela e fáceis de manter.
        </motion.p>
        <motion.div variants={item} className="intro-actions">
          <a className="btn btn-primary" href={whatsappUrl()} target="_blank" rel="noreferrer">
            <WhatsappIcon size={18} />
            Conversar no WhatsApp
          </a>
          <a className="btn btn-ghost" href="#contato">
            Pedir orçamento
          </a>
        </motion.div>

        <motion.nav variants={item} className="nav" aria-label="Seções">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </motion.nav>
      </motion.div>

      <div className="stage" aria-hidden="true" />

      <motion.div
        className="intro-foot"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6, ease }}
      >
        <Socials />
        <span className="divider desktop-only" aria-hidden="true" />
        <span className="desktop-only">
          <ThemeButton theme={theme} onToggle={onToggleTheme} />
        </span>
      </motion.div>
    </header>
  )
}
