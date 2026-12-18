import { useEffect, useState } from 'react'
import { motion, type Variants } from 'motion/react'
import { ArrowDown, MapPin, Menu, Moon, Sun, X } from 'lucide-react'
import { profile, whatsappUrl } from '../config'
import type { Theme } from '../hooks'
import { HeroDemo } from './HeroDemo'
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

type HeaderProps = { active: string; scrolled: boolean; theme: Theme; onToggleTheme: () => void }

/** Barra fixa no topo: nome, seções e tema. No celular as seções abrem num menu. */
export function Header({ active, scrolled, theme, onToggleTheme }: HeaderProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="header" data-scrolled={scrolled} data-open={open}>
      <div className="header-inner">
        <a href="#" className="header-name" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <nav id="menu" className="nav" aria-label="Seções">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined} onClick={() => setOpen(false)}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-tools">
          <ThemeButton theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function Intro() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <motion.div className="hero-text" variants={container} initial="hidden" animate="show">
        <motion.h1 variants={item} id="hero-title" className="hero-name">
          {profile.name}
        </motion.h1>
        <motion.p variants={item} className="hero-role">
          {profile.role}
          <span className="hero-city">
            <MapPin size={16} strokeWidth={1.75} aria-hidden="true" />
            {profile.city}
          </span>
        </motion.p>
        <motion.p variants={item} className="hero-pitch">
          Faço sites que levam o cliente direto para o seu WhatsApp e sistemas que organizam o dia a dia
          do seu negócio. Rápidos, bonitos no celular e fáceis de manter.
        </motion.p>
        <motion.div variants={item} className="hero-actions">
          <a className="btn btn-primary btn-lg" href={whatsappUrl()} target="_blank" rel="noreferrer">
            <WhatsappIcon size={18} />
            Conversar no WhatsApp
          </a>
          <a className="btn btn-ghost btn-lg" href="#projetos">
            Ver projetos
            <ArrowDown size={17} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>

      <div className="hero-visual">
        <motion.figure
          className="hero-photo"
          initial={{ opacity: 0, clipPath: 'inset(8% 8% 8% 8% round 12px)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 12px)' }}
          transition={{ duration: 1.1, ease, delay: 0.15 }}
        >
          <img src="/hero.webp" alt="Gabriel Oliveira" width={1280} height={853} fetchPriority="high" />
        </motion.figure>
        <HeroDemo />
      </div>
    </section>
  )
}
