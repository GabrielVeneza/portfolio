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
    // trava a rolagem da página atrás enquanto a janela está aberta
    const root = document.documentElement
    const gap = window.innerWidth - root.clientWidth
    const prev = { overflow: root.style.overflow, pad: root.style.paddingRight }
    root.style.overflow = 'hidden'
    if (gap > 0) root.style.paddingRight = `${gap}px` // sem pulo quando a barra de rolagem some
    return () => {
      root.style.overflow = prev.overflow
      root.style.paddingRight = prev.pad
    }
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
            <p className="project-meta">
              {project.kind} <span className="mono">{project.year}</span>
            </p>
            <p className="lightbox-desc">{project.description}</p>
            {project.highlights && (
              <ul className="checks lightbox-checks">
                {project.highlights.map((h) => (
                  <li key={h}>
                    <Check size={16} strokeWidth={2.25} aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
            )}
            <p className="project-stack">
              <span className="sr-only">Feito com: </span>
              {project.stack.join(' · ')}
              {project.note && <> · {project.note}</>}
            </p>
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
        aria-label={`${project.title}: ver detalhes`}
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
          Ver detalhes
        </span>
      </button>
    </motion.figure>
  )
}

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

  const railRef = useRef<HTMLUListElement>(null)
  const [slide, setSlide] = useState(0)
  const onRailScroll = () => {
    const el = railRef.current
    if (!el || el.scrollWidth <= el.clientWidth) return
    const card = el.firstElementChild as HTMLElement | null
    if (card) setSlide(Math.round(el.scrollLeft / (card.offsetWidth + 16)))
  }
  const others = archive.filter((p) => !p.study).sort((a, b) => b.year - a.year)

  return (
    <section id="projetos" className="section wrap" aria-labelledby="projetos-title">
      <header className="section-head section-head-row">
        <h2 id="projetos-title" className="section-title">
          Projetos
        </h2>
        <p className="gallery-hint" aria-hidden="true">
          Toque para ver detalhes
        </p>
      </header>

      <ul className="gallery" ref={railRef} onScroll={onRailScroll}>
        {featured.map((p, i) => (
          // o último, se ficaria sozinho na linha das duas colunas, ocupa a largura toda como o primeiro
          <li
            key={p.title}
            className={`card${i === 0 || (i === featured.length - 1 && i % 2 === 1) ? ' card-lead' : ''}`}
          >
            <Shot project={p} index={i} isOpen={open === i} morph={morph === i} onOpen={() => openAt(i)} eager={i === 0} />
            <div className="card-body">
              <h3 className="card-title">{p.title}</h3>
              <p className="card-tagline">{p.tagline ?? p.kind}</p>
              {p.live && (
                <a className="card-url mono" href={p.live} target="_blank" rel="noreferrer">
                  <span className="card-url-dot" aria-hidden="true" />
                  {new URL(p.live).host}
                  <span className="sr-only"> (abre o site em nova aba)</span>
                </a>
              )}
              {p.tags && (
                <ul className="tags" aria-label="Destaques">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
      <div className="gallery-dots" aria-hidden="true">
        {featured.map((p, i) => (
          <span key={p.title} data-on={i === slide ? 'true' : undefined} />
        ))}
      </div>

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
