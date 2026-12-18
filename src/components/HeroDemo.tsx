import { useEffect, useState } from 'react'
import { CalendarCheck, ChartColumn, Send } from 'lucide-react'

/**
 * Cartão sobre a foto da apresentação: uma linha de código é digitada e vira
 * a tela que o cliente ganha. Alterna entre três exemplos ligados aos projetos.
 * Ilustração: os dados são de exemplo.
 */

type Demo = { code: string; icon: typeof Send; title: string; detail: string; bars?: number[] }

const demos: Demo[] = [
  { code: "agendar('sex', '18h')", icon: CalendarCheck, title: 'Horário confirmado', detail: 'Sexta · 18h · Corte e barba' },
  { code: "pedido.enviar('whatsapp')", icon: Send, title: 'Pedido enviado no WhatsApp', detail: '1× Calabresa grande · borda catupiry' },
  { code: "painel.faturamento()", icon: ChartColumn, title: 'Faturamento da semana', detail: 'Seg a dom', bars: [38, 52, 44, 61, 72, 96, 84] },
]

const TYPE_MS = 34
const HOLD_MS = 3200

export function HeroDemo() {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState(reduce ? demos[0].code.length : 0)
  const demo = demos[i]
  const done = typed >= demo.code.length

  useEffect(() => {
    if (reduce) return
    let t: number
    const tick = () => {
      if (document.hidden) {
        t = window.setTimeout(tick, 500)
        return
      }
      if (!done) setTyped((n) => n + 1)
      else {
        setI((k) => (k + 1) % demos.length)
        setTyped(0)
      }
    }
    t = window.setTimeout(tick, done ? HOLD_MS : typed === 0 ? 450 : TYPE_MS)
    return () => window.clearTimeout(t)
  }, [typed, done, reduce])

  const Icon = demo.icon

  return (
    <div className="demo" aria-hidden="true">
      <p className="demo-code mono">
        <span className="demo-prompt">›</span>
        <span>{demo.code.slice(0, typed)}</span>
        {!done && <span className="demo-caret" />}
      </p>
      <div className="demo-out">
        {done && (
          <div key={i} className="demo-result">
            <span className="demo-icon">
              <Icon size={17} strokeWidth={2} />
            </span>
            <span className="demo-text">
              <strong>{demo.title}</strong>
              <span>{demo.detail}</span>
            </span>
            {demo.bars && (
              <span className="demo-bars">
                {demo.bars.map((h, k) => (
                  <span key={k} style={{ height: `${h}%`, animationDelay: `${0.15 + k * 0.05}s` }} />
                ))}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
