import { useLayoutEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { flushSync } from 'react-dom'
import { motion } from 'motion/react'
import { ArrowUpRight, Check, ChevronDown, Maximize2, X } from 'lucide-react'
import { archive, featured, type Project } from '../data/projects'
import { GithubIcon } from './Icons'

/** Runs a state change inside a View Transition when the browser supports it. */
function withTransition(update: () => void) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (!doc.startViewTransition || reduce) return update()
  doc.startViewTransition(() => flushSync(update))
}

const canTilt = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

function tilt(e: RPointerEvent<HTMLElement>) {
  if (!canTilt()) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  el.style.setProperty('--ry', `${(px - 0.5) * 10}deg`)
  el.style.setProperty('--rx', `${(0.5 - py) * 8}deg`)
  el.style.setProperty('--gx', `${px * 100}%`)
  el.style.setProperty('--gy', `${py * 100}%`)
}
function untilt(e: RPointerEvent<HTMLElement>) {
  const el = e.currentTarget
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}

function ProjectDialog({ project, index, onClose }: { project: Project; index: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-labelledby="lightbox-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="lightbox-inner">
        <img
          src={project.image}
          alt={`Tela do projeto ${project.title}`}
          width={1280}
          height={800}
          style={{ viewTransitionName: `shot-${index}` }}
        />
        <div className="lightbox-bar">
          <div>
            <h3 id="lightbox-title">{project.title}</h3>
            <p>{project.description}</p>
          </div>
          <div className="lightbox-actions">
            {project.live && (
              <a className="btn btn-primary" href={project.live} target="_blank" rel="noreferrer">
                Abrir site
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </a>
            )}
            {project.repo && (
              <a className="btn btn-ghost" href={project.repo} target="_blank" rel="noreferrer">
                <GithubIcon size={16} />
                Código
              </a>
            )}
          </div>
        </div>
        <button type="button" className="icon-btn lightbox-close" onClick={onClose} aria-label="Fechar">
          <X size={20} strokeWidth={1.75} />
        </button>
      </div>
    </dialog>
  )
}

const ease = [0.25, 1, 0.5, 1] as const

function Shot({ project, index, isOpen, morph, onOpen, eager }: { project: Project; index: number; isOpen: boolean; morph: boolean; onOpen: () => void; eager?: boolean }) {
  if (!project.image) return null
  return (
    <motion.figure
      className="shot"
      initial={eager ? false : { clipPath: 'inset(0 0 14% 0)', opacity: 0.001 }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1, transitionEnd: { clipPath: 'none' } }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, ease }}
    >
      <button
        type="button"
        className="shot-btn"
        onClick={onOpen}
        onPointerMove={tilt}
        onPointerLeave={untilt}
        aria-label={`Ampliar a tela de ${project.title}`}
      >
        <img
          src={project.image}
          alt=""
          width={1280}
          height={800}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          // só o print clicado participa da transição; com nome, os outros também iriam para a camada da animação e cobririam a janela
          style={{ viewTransitionName: morph && !isOpen ? `shot-${index}` : 'none' }}
        />
        <span className="shot-glare" aria-hidden="true" />
        <span className="shot-hint" aria-hidden="true">
          <Maximize2 size={14} strokeWidth={2} />
          Ampliar
        </span>
      </button>
    </motion.figure>
  )
}

function Links({ project }: { project: Project }) {
  return (
    <p className="project-links">
      {project.live && (
        <a className="link" href={project.live} target="_blank" rel="noreferrer">
          Ver o site no ar
          <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          <span className="sr-only"> de {project.title} (abre em nova aba)</span>
        </a>
      )}
      {project.repo && (
        <a className="link link-quiet" href={project.repo} target="_blank" rel="noreferrer">
          Código
          <span className="sr-only"> de {project.title} no GitHub (abre em nova aba)</span>
        </a>
      )}
    </p>
  )
}

const Stack = ({ project }: { project: Project }) => (
  <p className="project-stack">
    <span className="sr-only">Feito com: </span>
    {project.stack.join(' · ')}
  </p>
)

export function Projects() {
  const [open, setOpen] = useState<number | null>(null)
  const [morph, setMorph] = useState<number | null>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)

  const openAt = (i: number) => {
    lastTrigger.current = document.activeElement as HTMLElement
    flushSync(() => setMorph(i))
    withTransition(() => setOpen(i))
  }
  const close = () => {
    withTransition(() => setOpen(null))
    lastTrigger.current?.focus({ preventScroll: true })
  }

  const [lead, ...rest] = featured
  const others = archive.filter((p) => !p.study).sort((a, b) => b.year - a.year)

  return (
    <section id="projetos" className="section wrap" aria-labelledby="projetos-title">
      <header className="section-head">
        <h2 id="projetos-title" className="section-title">
          Projetos
        </h2>
        <p className="section-sub">Sites e sistemas publicados, que você pode abrir e testar agora.</p>
      </header>

      <article className="case">
        <Shot project={lead} index={0} isOpen={open === 0} morph={morph === 0} onOpen={() => openAt(0)} eager />
        <div className="case-body">
          <div>
            <h3 className="case-title">{lead.title}</h3>
            <p className="project-meta">
              {lead.kind} <span className="mono">{lead.year}</span>
            </p>
            <p className="case-desc">{lead.description}</p>
            <Links project={lead} />
          </div>
          <div>
            {lead.highlights && (
              <ul className="checks">
                {lead.highlights.map((h) => (
                  <li key={h}>
                    <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
            {lead.note && <p className="case-note">{lead.note}</p>}
            <Stack project={lead} />
          </div>
        </div>
      </article>

      <ul className="project-grid">
        {rest.map((p, i) => (
          <li key={p.title} className="project">
            <Shot project={p} index={i + 1} isOpen={open === i + 1} morph={morph === i + 1} onOpen={() => openAt(i + 1)} />
            <h3 className="project-title">{p.title}</h3>
            <p className="project-meta">
              {p.kind} <span className="mono">{p.year}</span>
            </p>
            <p className="project-desc">{p.description}</p>
            <Links project={p} />
          </li>
        ))}
      </ul>

      {open !== null && <ProjectDialog project={featured[open]} index={open} onClose={close} />}

      <details className="archive">
        <summary>
          <span>
            Mais projetos técnicos <span className="archive-count">{others.length}</span>
          </span>
          <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
        </summary>
        <ul className="archive-list">
          {others.map((p) => (
            <li key={p.title}>
              <a href={p.repo} target="_blank" rel="noreferrer">
                <span className="mono archive-year">{p.year}</span>
                <span className="archive-name">
                  {p.title}
                  <span className="sr-only"> (código no GitHub, abre em nova aba)</span>
                </span>
                <span className="archive-desc">{p.description}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="link archive-more" href="https://github.com/GabrielVeneza" target="_blank" rel="noreferrer">
          Ver tudo no GitHub
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </details>
    </section>
  )
}
