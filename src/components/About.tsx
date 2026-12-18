const skills = ['React', 'Next.js', 'TypeScript', 'Node.js', 'APIs', 'TI e infraestrutura']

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
          <p className="prose-lead">
            Sou o Gabriel, desenvolvedor web no Rio. Explico sem &ldquo;tecniquês&rdquo; e entrego algo que você
            consegue manter. Também trabalho com TI e infraestrutura, então faço ferramentas para problemas reais.
          </p>
          <ul className="tags about-tags" aria-label="Tecnologias">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
