export function About() {
  return (
    <section id="sobre" className="section wrap" aria-labelledby="sobre-title">
      <div className="about">
        <figure className="portrait">
          <img src="/gabriel.webp" alt="Foto de Gabriel Oliveira" width={800} height={800} loading="lazy" />
        </figure>
        <div className="about-text">
          <h2 id="sobre-title" className="section-title">
            Sobre
          </h2>
          <div className="prose">
            <p className="prose-lead">
              Sou o Gabriel, desenvolvedor web no Rio de Janeiro. Gosto de conversar direto com quem vai usar
              o que eu construo, explicar as coisas sem &ldquo;tecniquês&rdquo; e entregar algo que você consiga
              manter depois.
            </p>
            <p>
              Comecei com HTML, CSS e JavaScript e hoje trabalho principalmente com React, Next.js e
              TypeScript, construindo desde landing pages até sistemas com login, painéis e integração com
              APIs.
            </p>
            <p>
              Também vivo o dia a dia de TI e infraestrutura: já fiz painéis de inventário de equipamentos e
              de monitoramento de rede. Isso me ajuda a criar ferramentas que resolvem problemas reais, e não
              só telas bonitas.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
