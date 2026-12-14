const stack = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Tailwind CSS',
  'HTML e CSS',
  'Supabase',
]

export function About() {
  return (
    <section id="sobre" className="section" aria-labelledby="sobre-title">
      <h2 id="sobre-title" className="section-title">
        Sobre
      </h2>
      <div className="about">
        <figure className="portrait">
          <img src="/gabriel.webp" alt="Foto de Gabriel Oliveira" width={800} height={800} loading="lazy" />
        </figure>
        <div className="prose">
          <p>
            Sou o Gabriel, desenvolvedor web no <strong>Rio de Janeiro</strong>. Comecei com HTML, CSS e
            JavaScript e hoje trabalho principalmente com <strong>React, Next.js e TypeScript</strong>,
            construindo desde landing pages até sistemas com login, painéis e integração com APIs.
          </p>
          <p>
            Também vivo o dia a dia de <strong>TI e infraestrutura</strong>: já fiz painéis de inventário de
            equipamentos e de monitoramento de rede. Isso me ajuda a criar ferramentas que resolvem problemas
            reais, e não só telas bonitas.
          </p>
          <p>
            Gosto de conversar direto com quem vai usar o que eu construo, explicar as coisas sem
            &ldquo;tecniquês&rdquo; e entregar algo que você consiga manter depois.
          </p>
          <div>
            <p>Tecnologias que uso no dia a dia:</p>
            <ul className="stack-list">
              {stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
