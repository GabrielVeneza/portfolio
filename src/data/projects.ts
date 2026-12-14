/**
 * Projetos. Para adicionar um novo, copie um bloco e ajuste.
 * Imagens ficam em /public/projects (proporção 16:10, ~1280px de largura, .webp).
 */

export type Project = {
  title: string
  year: number
  kind: 'Site' | 'Landing page' | 'Sistema web' | 'Aplicação web' | 'Ferramenta'
  description: string
  stack: string[]
  image?: string
  live?: string
  repo?: string
  /** estudos/cursos: ficam no arquivo mas não aparecem no site */
  study?: boolean
}

export const featured: Project[] = [
  {
    title: 'Barbearia Seu Zé',
    year: 2026,
    kind: 'Sistema web',
    description:
      'Site de barbearia com agendamento online em 5 passos e painel do barbeiro: agenda do dia por profissional, status dos atendimentos, faturamento e histórico de clientes.',
    stack: ['React', 'TypeScript', 'Vite', 'React Router'],
    image: '/projects/barbearia.webp',
    live: 'https://barbearia-six-rho.vercel.app',
    repo: 'https://github.com/GabrielVeneza/barbearia',
  },
  {
    title: 'Hamburgueria Food Peek',
    year: 2024,
    kind: 'Landing page',
    description:
      'Landing page para hamburgueria: apresentação do produto, cardápio e chamada direta para o pedido, ajustada para celular.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/hamburguer.webp',
    live: 'https://hamburguer-landing.vercel.app',
    repo: 'https://github.com/GabrielVeneza/hamburguer-landing',
  },
  {
    title: 'Buscador de CEP',
    year: 2023,
    kind: 'Ferramenta',
    description:
      'Digite o CEP e veja rua, bairro, cidade e DDD na hora, consultando a API pública ViaCEP.',
    stack: ['React', 'Axios', 'Framer Motion'],
    image: '/projects/cep.webp',
    live: 'https://buscador-de-cep-five-rho.vercel.app',
    repo: 'https://github.com/GabrielVeneza/buscadordecep',
  },
]

export const archive: Project[] = [
  {
    title: 'Inventário TI',
    year: 2023,
    kind: 'Sistema web',
    description: 'Painel interno de TI: chamados e inventário de computadores e impressoras.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    repo: 'https://github.com/GabrielVeneza/inventario_ti',
  },
  {
    title: 'AluraTube (VenezaTube)',
    year: 2022,
    kind: 'Aplicação web',
    description: 'Plataforma de vídeos feita em curso da Alura, com perfil, busca e tema claro/escuro.',
    stack: ['Next.js', 'React', 'styled-components', 'Supabase'],
    repo: 'https://github.com/GabrielVeneza/aluraTube',
  },
  {
    title: 'Página de login',
    year: 2021,
    kind: 'Site',
    description: 'Tela de login e cadastro responsiva.',
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/GabrielVeneza/Login-Page',
    study: true,
  },
  {
    title: 'UniFi Status',
    year: 2025,
    kind: 'Sistema web',
    description: 'Monitoramento de dispositivos de rede Ubiquiti UniFi via API.',
    stack: ['React', 'TypeScript', 'Vite'],
    repo: 'https://github.com/GabrielVeneza/unifistatus',
  },
  {
    title: 'Scrap Coins',
    year: 2024,
    kind: 'Aplicação web',
    description: 'Cotação do dólar coletada por um robô de scraping em Node.',
    stack: ['React', 'TypeScript', 'Node.js', 'Puppeteer'],
    repo: 'https://github.com/GabrielVeneza/scrap-coins',
  },
  {
    title: 'CRUD React',
    year: 2024,
    kind: 'Aplicação web',
    description: 'Cadastro com criar, listar, editar e excluir.',
    stack: ['React'],
    repo: 'https://github.com/GabrielVeneza/crud-react',
    study: true,
  },
  {
    title: 'Lista de tarefas',
    year: 2024,
    kind: 'Aplicação web',
    description: 'To-do list em React.',
    stack: ['React'],
    repo: 'https://github.com/GabrielVeneza/todo-react',
    study: true,
  },
  {
    title: 'Landing Venus',
    year: 2022,
    kind: 'Landing page',
    description: 'Landing page de exemplo para startup.',
    stack: ['HTML', 'SCSS', 'JavaScript'],
    repo: 'https://github.com/GabrielVeneza/landingpagevenus',
    study: true,
  },
  {
    title: 'Clone Netflix',
    year: 2022,
    kind: 'Site',
    description: 'Estudo de interface: tela de entrada inspirada na Netflix.',
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/GabrielVeneza/Clone-Netflix',
    study: true,
  },
]
