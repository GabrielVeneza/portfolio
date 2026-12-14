import { useEffect, useRef } from 'react'

/**
 * Live particle monogram. Particles assemble into a glyph inside the
 * `.stage` element, re-form per section, flee the pointer and spring back.
 * A few ambient motes drift across the whole viewport.
 *
 * Canvas 2D only. Pauses when the tab is hidden, uses fewer particles on
 * small/touch screens, and renders a static frame under reduced motion.
 */

const SHAPES: Record<string, string> = {
  top: 'GO',
  projetos: '</>',
  servicos: '{ }',
  sobre: 'Oi!',
  contato: '@',
}

type P = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; accent: boolean; delay: number }
type Mote = { x: number; y: number; vx: number; vy: number; r: number }

function sampleGlyph(text: string, count: number, maxW: number, maxH: number) {
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  const fontSize = 200
  ctx.font = `700 ${fontSize}px 'Geist Variable', ui-sans-serif, system-ui, sans-serif`
  const m = ctx.measureText(text)
  const w = Math.ceil(m.width) + 20
  const h = Math.ceil(fontSize * 0.95)
  c.width = w
  c.height = h
  ctx.font = `700 ${fontSize}px 'Geist Variable', ui-sans-serif, system-ui, sans-serif`
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 10, h / 2)
  const data = ctx.getImageData(0, 0, w, h).data
  const pts: [number, number][] = []
  const step = 3
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < w; x += step) if (data[(y * w + x) * 4 + 3] > 128) pts.push([x, y])

  const scale = Math.min(maxW / w, maxH / h)
  // normalise around the centre
  const out: [number, number][] = []
  for (let i = 0; i < count; i++) {
    const p = pts[Math.floor((i / count) * pts.length)] ?? [w / 2, h / 2]
    out.push([(p[0] - w / 2) * scale, (p[1] - h / 2) * scale])
  }
  return out
}

export function ParticleField({ section }: { section: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef(section)
  const api = useRef<{ setShape: (k: string) => void } | null>(null)

  useEffect(() => {
    sectionRef.current = section
    api.current?.setShape(section)
  }, [section])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const small = window.innerWidth < 1024
    const COUNT = small || coarse ? 520 : 1300
    const MOTES = small ? 26 : 60
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2)

    let W = 0
    let H = 0
    let raf = 0
    let running = false
    const pointer = { x: -9999, y: -9999, active: false }
    let colors = { dot: '#8a90a0', accent: '#f2b45c' }
    let shapeKey = ''
    let offsets: [number, number][] = []

    const particles: P[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: 0,
      vy: 0,
      tx: 0,
      ty: 0,
      accent: Math.random() < 0.16,
      delay: 0,
    }))
    const motes: Mote[] = Array.from({ length: MOTES }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.2 + 0.6,
    }))

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      colors = {
        dot: cs.getPropertyValue('--text-3').trim() || colors.dot,
        accent: cs.getPropertyValue('--accent').trim() || colors.accent,
      }
    }

    const stageBox = () => {
      const el = document.querySelector<HTMLElement>('.stage')
      if (!el) return null
      const r = el.getBoundingClientRect()
      return r.width > 0 && r.height > 0 ? r : null
    }

    const buildShape = (key: string) => {
      const box = stageBox()
      if (!box) return
      const text = SHAPES[key] ?? SHAPES.top
      offsets = sampleGlyph(text, COUNT, box.width * 0.95, box.height * 1.15)
      // nearest-ish assignment: sort both by x so morphs sweep rather than scramble
      const order = particles.map((_, i) => i).sort((a, b) => particles[a].x - particles[b].x)
      const targets = offsets.map((o, i) => ({ o, i })).sort((a, b) => a.o[0] - b.o[0])
      order.forEach((pi, k) => {
        const t = targets[k].o
        particles[pi].tx = t[0]
        particles[pi].ty = t[1]
        particles[pi].delay = reduce ? 0 : Math.floor((k / COUNT) * 18)
      })
      shapeKey = key
    }

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = Math.floor(W * dpr)
      canvas.height = Math.floor(H * dpr)
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildShape(shapeKey || currentKey())
      if (reduce) draw(true)
    }

    const currentKey = () => (window.scrollY < 160 ? 'top' : sectionRef.current)

    const draw = (snap = false) => {
      const box = stageBox()
      const cx = box ? box.left + box.width / 2 : W / 2
      const cy = box ? box.top + box.height / 2 : H / 2
      ctx.clearRect(0, 0, W, H)

      // ambient motes
      ctx.fillStyle = colors.dot
      ctx.globalAlpha = 0.35
      for (const m of motes) {
        if (!snap) {
          m.x += m.vx
          m.y += m.vy
          if (m.x < -10) m.x = W + 10
          if (m.x > W + 10) m.x = -10
          if (m.y < -10) m.y = H + 10
          if (m.y > H + 10) m.y = -10
        }
        ctx.beginPath()
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
        ctx.fill()
      }

      const R = small ? 70 : 110
      const R2 = R * R
      const size = small ? 1.7 : 1.9
      // two passes: neutral then accent, to keep fillStyle changes to two
      for (let pass = 0; pass < 2; pass++) {
        ctx.fillStyle = pass ? colors.accent : colors.dot
        ctx.globalAlpha = pass ? 0.95 : 0.7
        for (const p of particles) {
          if (p.accent !== !!pass) continue
          const tx = cx + p.tx
          const ty = cy + p.ty
          if (snap) {
            p.x = tx
            p.y = ty
          } else if (p.delay > 0) {
            p.delay--
          } else {
            p.vx += (tx - p.x) * 0.045
            p.vy += (ty - p.y) * 0.045
            if (pointer.active) {
              const dx = p.x - pointer.x
              const dy = p.y - pointer.y
              const d2 = dx * dx + dy * dy
              if (d2 < R2 && d2 > 0.01) {
                const d = Math.sqrt(d2)
                const f = (1 - d / R) * 7
                p.vx += (dx / d) * f
                p.vy += (dy / d) * f
              }
            }
            p.vx *= 0.8
            p.vy *= 0.8
            p.x += p.vx
            p.y += p.vy
          }
          if (p.y < -4 || p.y > H + 4) continue
          ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size)
        }
      }
      ctx.globalAlpha = 1
    }

    const loop = () => {
      const k = currentKey()
      if (k !== shapeKey) buildShape(k)
      draw()
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduce) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    api.current = {
      setShape: (key) => {
        const k = window.scrollY < 160 ? 'top' : key
        if (k !== shapeKey) buildShape(k)
        if (reduce) draw(true)
      },
    }

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
    }
    const onUp = () => {
      if (coarse) onLeave()
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onScroll = () => {
      if (reduce) {
        const k = currentKey()
        if (k !== shapeKey) buildShape(k)
        draw(true)
      }
    }

    const themeObserver = new MutationObserver(() => {
      readColors()
      if (reduce) draw(true)
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    let ro: ResizeObserver | null = null
    document.fonts.ready.then(() => {
      readColors()
      resize()
      if (reduce) draw(true)
      else start()
      ro = new ResizeObserver(() => buildShape(shapeKey || currentKey()))
      const stage = document.querySelector('.stage')
      if (stage) ro.observe(stage)
    })

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onMove, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      stop()
      themeObserver.disconnect()
      ro?.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />
}
