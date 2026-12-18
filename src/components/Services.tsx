import { motion } from 'motion/react'
import { Code2, Eye, FileText, MessageCircle, Rocket, Store } from 'lucide-react'

const ease = [0.25, 1, 0.5, 1] as const

const services = [
  {
    icon: Store,
    title: 'Sites e landing pages',
    for: 'Lojas, restaurantes, clínicas, salões e autônomos',
    items: ['Feito sob medida', 'Botão de WhatsApp', 'Rápido e no Google', 'No seu domínio'],
  },
  {
    icon: Code2,
    title: 'Sistemas e aplicações web',
    for: 'Startups e equipes',
    items: ['Painéis e dashboards', 'Login e áreas restritas', 'Integração com APIs', 'React · Next.js · TypeScript'],
  },
]

const steps = [
  { icon: MessageCircle, title: 'Conversa', body: 'Sem compromisso' },
  { icon: FileText, title: 'Proposta', body: 'Escopo, prazo e valor por escrito' },
  { icon: Eye, title: 'Prévia', body: 'Você acompanha por um link' },
  { icon: Rocket, title: 'No ar', body: 'Publicado, e eu ensino a atualizar' },
]

export function Services() {
  return (
    <section id="servicos" className="section wrap" aria-labelledby="servicos-title">
      <header className="section-head">
        <h2 id="servicos-title" className="section-title">
          Serviços
        </h2>
      </header>
      <div className="services">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            className="service"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.7, ease, delay: i * 0.1 }}
          >
            <span className="service-icon" aria-hidden="true">
              <s.icon size={22} strokeWidth={1.75} />
            </span>
            <h3>{s.title}</h3>
            <p className="for">{s.for}</p>
            <ul className="tags">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <h3 className="steps-title">Como funciona</h3>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} className="step">
            <span className="step-icon" aria-hidden="true">
              <s.icon size={20} strokeWidth={1.75} />
              <span className="step-n mono">{i + 1}</span>
            </span>
            <h4>{s.title}</h4>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
