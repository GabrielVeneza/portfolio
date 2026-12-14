import { motion } from 'motion/react'
import { Check } from 'lucide-react'

const ease = [0.25, 1, 0.5, 1] as const

const services = [
  {
    title: 'Sites e landing pages',
    for: 'Para pequenos negócios',
    body: 'Um site que apresenta seu negócio com clareza e leva o cliente direto para o seu WhatsApp. Ideal para restaurantes, lojas, clínicas, salões e profissionais autônomos.',
    items: [
      'Layout feito sob medida, perfeito no celular',
      'Botão de WhatsApp e formulário de contato',
      'Carregamento rápido e SEO básico para o Google',
      'Publicação no seu domínio',
    ],
  },
  {
    title: 'Aplicações web e sistemas',
    for: 'Para startups e empresas',
    body: 'Painéis, sistemas internos e produtos web para organizar processos e dados do dia a dia, com interfaces que a equipe entende sem treinamento.',
    items: [
      'React, Next.js e TypeScript',
      'Login e áreas restritas',
      'Dashboards e integração com APIs',
      'Código organizado para crescer depois',
    ],
  },
]

const steps = [
  { title: 'Conversa', body: 'Você me conta o que precisa e eu tiro as dúvidas, sem compromisso.' },
  { title: 'Proposta', body: 'Envio escopo, prazo e valor por escrito antes de começar.' },
  { title: 'Desenvolvimento', body: 'Você acompanha o projeto em um link de prévia e pede ajustes.' },
  { title: 'No ar', body: 'Publico o site e mostro como atualizar o que for preciso.' },
]

export function Services() {
  return (
    <section id="servicos" className="section wrap" aria-labelledby="servicos-title">
      <header className="section-head">
        <h2 id="servicos-title" className="section-title">
          Serviços
        </h2>
        <p className="section-sub">Dois tipos de trabalho, do site da sua loja ao sistema da sua equipe.</p>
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
            <h3>{s.title}</h3>
            <p className="for">{s.for}</p>
            <p className="body">{s.body}</p>
            <ul className="checks">
              {s.items.map((it) => (
                <li key={it}>
                  <Check size={15} strokeWidth={2.25} aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <h3 className="steps-title">Como funciona</h3>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title} className="step">
            <span className="step-n mono" aria-hidden="true">
              {i + 1}
            </span>
            <h4>{s.title}</h4>
            <p>{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
