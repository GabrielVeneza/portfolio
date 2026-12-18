import { useState, type FormEvent } from 'react'
import { ChevronDown, CircleCheck, Mail, Send } from 'lucide-react'
import { profile, whatsappUrl } from '../config'
import { WhatsappIcon } from './Icons'

type Kind = 'Site ou landing page' | 'Sistema ou aplicação web' | 'Ainda não sei'
const kinds: Kind[] = ['Site ou landing page', 'Sistema ou aplicação web', 'Ainda não sei']

type Errors = Partial<Record<'name' | 'reply' | 'message', string>>
type Status = 'idle' | 'sending' | 'sent' | 'opened' | 'error'

function validate(data: { name: string; reply: string; message: string }): Errors {
  const e: Errors = {}
  if (!data.name.trim()) e.name = 'Diga como posso te chamar.'
  if (!data.reply.trim()) e.reply = 'Deixe um e-mail ou WhatsApp para eu responder.'
  else if (!/@/.test(data.reply) && data.reply.replace(/\D/g, '').length < 10)
    e.reply = 'Use um e-mail válido ou um telefone com DDD.'
  if (data.message.trim().length < 10) e.message = 'Conte um pouco mais sobre o projeto (pelo menos uma frase).'
  return e
}

export function Contact() {
  const [kind, setKind] = useState<Kind>('Site ou landing page')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  // no celular o formulário fica recolhido: o WhatsApp é o caminho principal
  const [formOpen, setFormOpen] = useState(() => window.matchMedia('(min-width: 900px)').matches)

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault()
    const form = ev.currentTarget
    const fd = new FormData(form)
    const data = {
      name: String(fd.get('name') ?? ''),
      reply: String(fd.get('reply') ?? ''),
      message: String(fd.get('message') ?? ''),
    }
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    const text = `Olá, Gabriel! Sou ${data.name}.\nTipo de projeto: ${kind}\n\n${data.message}\n\nContato: ${data.reply}`

    if (profile.formspreeId) {
      setStatus('sending')
      try {
        const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, kind }),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent')
        form.reset()
      } catch {
        setStatus('error')
      }
      return
    }

    if (profile.email) {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Projeto: ${kind} (${data.name})`,
      )}&body=${encodeURIComponent(text)}`
    } else {
      window.open(whatsappUrl(text), '_blank', 'noopener')
    }
    setStatus('opened')
  }

  const sendLabel = profile.formspreeId ? 'Enviar mensagem' : profile.email ? 'Enviar por e-mail' : 'Enviar pelo WhatsApp'

  const errorProps = (key: keyof Errors) =>
    errors[key] ? { 'aria-invalid': true as const, 'aria-describedby': `${key}-error` } : {}

  return (
    <section id="contato" className="section wrap contact" aria-labelledby="contato-title">
      <div className="contact-intro">
        <h2 id="contato-title" className="contact-lead">
          Tem um projeto? Vamos conversar.
        </h2>
        <p className="contact-sub">
          Respondo rápido e mando uma proposta sem compromisso.
        </p>
        <div className="contact-actions">
          <a className="btn btn-primary btn-lg" href={whatsappUrl()} target="_blank" rel="noreferrer">
            <WhatsappIcon size={18} />
            Conversar no WhatsApp
          </a>
          {profile.email && (
            <a className="btn btn-ghost btn-lg" href={`mailto:${profile.email}`}>
              <Mail size={17} strokeWidth={1.75} />
              {profile.email}
            </a>
          )}
        </div>
      </div>

      <button
        type="button"
        className="form-toggle"
        aria-expanded={formOpen}
        aria-controls="contato-form"
        onClick={() => setFormOpen((o) => !o)}
      >
        <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
        Prefere escrever? Use o formulário
        <ChevronDown size={18} strokeWidth={1.75} aria-hidden="true" />
      </button>

      <form id="contato-form" className="form" noValidate onSubmit={onSubmit} hidden={!formOpen}>
        <h3 className="form-title">Prefere escrever? Deixe os detalhes aqui</h3>
        <div className="form-row">
          <div className="field">
            <label htmlFor="name">Seu nome</label>
            <input id="name" name="name" className="input" autoComplete="name" placeholder="Maria Souza" {...errorProps('name')} />
            {errors.name && (
              <span id="name-error" className="error">
                {errors.name}
              </span>
            )}
          </div>
          <div className="field">
            <label htmlFor="reply">E-mail ou WhatsApp</label>
            <input
              id="reply"
              name="reply"
              className="input"
              autoComplete="email"
              placeholder="voce@email.com ou (21) 9…"
              {...errorProps('reply')}
            />
            {errors.reply && (
              <span id="reply-error" className="error">
                {errors.reply}
              </span>
            )}
          </div>
        </div>

        <fieldset className="field">
          <legend>O que você precisa?</legend>
          <div className="choices">
            {kinds.map((k) => (
              <label key={k} className="choice">
                <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
                <span>{k}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="message">
            Sobre o projeto
          </label>
          <textarea
            id="message"
            name="message"
            className="input"
            rows={5}
            placeholder="Tenho uma barbearia e quero um site com os serviços, fotos e um botão para agendar…"
            {...errorProps('message')}
          />
          {errors.message && (
            <span id="message-error" className="error">
              {errors.message}
            </span>
          )}
        </div>

        <div className="form-foot">
          <button className="btn btn-ghost" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? <span className="spinner" aria-hidden="true" /> : <Send size={16} strokeWidth={2} />}
            {status === 'sending' ? 'Enviando…' : sendLabel}
          </button>
          {!profile.formspreeId && (
            <span className="form-note">
              {profile.email ? 'Abre seu app de e-mail com a mensagem pronta.' : 'Abre o WhatsApp com a mensagem pronta.'}
            </span>
          )}
        </div>

        <div aria-live="polite">
          {status === 'sent' && (
            <p className="form-status">
              <CircleCheck size={18} aria-hidden="true" />
              Mensagem enviada! Respondo em breve no contato que você deixou.
            </p>
          )}
          {status === 'opened' && (
            <p className="form-status">
              <CircleCheck size={18} aria-hidden="true" />
              Sua mensagem está pronta no {profile.email ? 'e-mail' : 'WhatsApp'}. É só confirmar o envio por lá.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status" role="alert">
              Não consegui enviar agora. Tente de novo em instantes ou me chame direto no{' '}
              <a className="link" href={whatsappUrl()} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              .
            </p>
          )}
        </div>
      </form>
    </section>
  )
}
