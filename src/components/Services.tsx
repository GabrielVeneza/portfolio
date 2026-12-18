import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Code2, Store } from 'lucide-react'

const ease = [0.25, 1, 0.5, 1] as const

const services = [
  {
    icon: Store,
    title: 'Sites e landing pages',
    for: 'Lojas, restaurantes, clínicas, salões e autônomos',
    items: ['Feito sob medida', 'Botão de WhatsApp', 'Rápido e no Google', 'No seu domínio'],
    code: "site.publicar('seunegocio.com.br')",
  },
  {
    icon: Code2,
    title: 'Sistemas e aplicações web',
    for: 'Startups e equipes',
    items: ['Painéis e dashboards', 'Login e áreas restritas', 'Integração com APIs', 'React · Next.js · TypeScript'],
    code: 'sistema.conectar(api, equipe)',
  },
]

const steps = [
  { fn: 'conversa()', body: 'Você conta o que precisa, sem compromisso' },
  { fn: 'proposta()', body: 'Escopo, prazo e valor por escrito' },
  { fn: 'previa()', body: 'Você acompanha tudo por um link' },
  { fn: 'publicar()', body: 'No ar, e eu ensino a atualizar' },
]

export function Services() {
  const [tab, setTab] = useState(0)
  return (
    <section id="servicos" className="section wrap" aria-labelledby="servicos-title">
      <header className="section-head">
        <h2 id="servicos-title" className="section-title">
          Serviços
        </h2>
      </header>
      {/* no celular, um serviço por vez */}
      <div className="service-tabs" role="tablist" aria-label="Tipo de serviço">
        {services.map((s, i) => (
          <button
            key={s.title}
            type="button"
            role="tab"
            id={`svc-tab-${i}`}
            aria-selected={tab === i}
            aria-controls={`svc-${i}`}
            onClick={() => setTab(i)}
          >
            <s.icon size={17} strokeWidth={1.75} aria-hidden="true" />
            {i === 0 ? 'Sites' : 'Sistemas'}
          </button>
        ))}
      </div>
      <div className="services">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            id={`svc-${i}`}
            data-active={tab === i ? 'true' : undefined}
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
            <p className="service-code mono" aria-hidden="true">
              <span className="prompt">›</span> {s.code}
            </p>
          </motion.article>
        ))}
      </div>

      <h3 className="steps-title">Como funciona</h3>
      <motion.ol
        className="script"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.35 } } }}
      >
        {steps.map((s) => (
          <motion.li
            key={s.fn}
            className="script-line"
            variants={{
              hidden: { opacity: 0, y: 6, filter: 'blur(3px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease } },
            }}
          >
            <span className="script-fn mono">
              <span className="prompt" aria-hidden="true">›</span> {s.fn}
            </span>
            <span className="script-out">
              <Check size={15} strokeWidth={2.5} aria-hidden="true" />
              {s.body}
            </span>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  )
}
