# Portfólio — Gabriel Oliveira

Site pessoal em React + Vite + TypeScript. Tema escuro/claro, animações com `motion`, 100% responsivo.

## Rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera /dist
```

## Personalizar

| O quê | Onde |
|---|---|
| WhatsApp, e-mail, Formspree, redes sociais | `src/config.ts` |
| Projetos (destaques e tabela "Outros projetos") | `src/data/projects.ts` |
| Imagens dos projetos (16:10, ~1280px, .webp) | `public/projects/` |
| Texto "Sobre" e tecnologias | `src/components/About.tsx` |
| Serviços e "Como funciona" | `src/components/Services.tsx` |
| Foto | `public/gabriel.jpg` |

**Formulário de contato:** com `formspreeId` preenchido, envia direto para o seu e-mail (crie um formulário grátis em formspree.io). Sem ele, abre o e-mail (se `email` estiver preenchido) ou o WhatsApp com a mensagem pronta.

## Publicar na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Em vercel.com → *Add New Project* → importe o repositório. A Vercel detecta Vite sozinha (build `npm run build`, saída `dist`).
