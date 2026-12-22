/**
 * Projetos. Para adicionar um novo, copie um bloco e ajuste.
 * Imagens ficam em /public/projects (proporção 16:10, ~1280px de largura, .webp).
 */

export type Project = {
  title: string
  year: number
  kind: 'Site' | 'Landing page' | 'Sistema web' | 'Aplicação web' | 'Ferramenta'
  /** uma frase sobre o resultado, na língua de quem contrata (aparece ao ampliar) */
  description: string
  /** destaques: linha curta que aparece no cartão (até ~7 palavras) */
  tagline?: string
  /** destaques: 2 ou 3 etiquetas do que o projeto faz */
  tags?: string[]
  stack: string[]
  image?: string
  live?: string
  repo?: string
  /** só no estudo de caso: o que o projeto entrega, em itens curtos */
  highlights?: string[]
  /** aviso curto, ex.: projeto de demonstração */
  note?: string
  /** estudos/cursos: ficam no arquivo mas não aparecem no site */
  study?: boolean
}

/** O primeiro vira o estudo de caso em destaque; os seguintes aparecem lado a lado. */
export const featured: Project[] = [
  {
    title: 'Barbearia Seu Zé',
    tagline: 'Agendamento online e painel do barbeiro',
    tags: ['Agenda online', 'Confirmação no WhatsApp', 'Painel de faturamento'],
    year: 2026,
    kind: 'Sistema web',
    description:
      'O cliente escolhe o serviço, o barbeiro e o horário pelo celular, sem precisar ligar. Do outro lado, o barbeiro tem um painel com a agenda do dia, os clientes e o faturamento da semana.',
    highlights: [
      'Agendamento online em 5 passos, só com horários livres',
      'Confirmação pronta para mandar no WhatsApp',
      'Painel com agenda por barbeiro, faltas e cancelamentos',
      'Resumo de faturamento e histórico de cada cliente',
    ],
    note: 'Barbearia fictícia, feita como demonstração.',
    stack: ['React', 'TypeScript', 'Vite'],
    image: '/projects/barbearia.webp',
    live: 'https://barbearia-six-rho.vercel.app',
    repo: 'https://github.com/GabrielVeneza/barbearia',
  },
  {
    title: 'A+ Boutique Imobiliária',
    tagline: 'Site de imobiliária com busca e assistente de IA',
    tags: ['Busca em linguagem natural', 'Mapa dos imóveis', 'Retorno para investidor'],
    year: 2026,
    kind: 'Site',
    description:
      'Site de uma imobiliária de alto padrão no Rio, com lançamentos, prontos e aluguel. O visitante descreve o que procura do seu jeito, vê os imóveis no mapa com preço e bairro sempre à mostra e, se for investir, calcula o aluguel e o retorno estimados. A Ana, assistente com IA, responde sobre os imóveis e leva a conversa até um corretor.',
    highlights: [
      'Busca por bairro, quartos, preço ou frase livre, com filtros e mapa',
      'Assistente Ana: chat com IA que conhece o catálogo inteiro',
      'Calculadora de retorno e aluguel estimado para investidores',
      'Painel /admin para cores, textos, usuários e a IA do chat',
    ],
    note: 'Projeto para cliente, em versão de prévia. Os imóveis do site são exemplos.',
    stack: ['Next.js', 'TypeScript', 'Leaflet', 'IA'],
    image: '/projects/amais.webp',
    live: 'https://amais-boutique.vercel.app',
  },
  {
    title: 'Bigode Banho e Tosa',
    tagline: 'Banho e tosa com agenda pelo porte do bicho',
    tags: ['Preço pelo porte', 'Lembrete de vacina', 'Painel da loja'],
    year: 2026,
    kind: 'Sistema web',
    description:
      'O tutor marca o banho pelo celular: o preço, o tempo e os horários livres saem do porte do cão ou do pelo do gato, e a confirmação chega pronta no WhatsApp. No painel, a loja acompanha cada bicho do banho à entrega, guarda a ficha com vacinas e observações e avisa o tutor quando a vacina vence ou é hora de voltar.',
    highlights: [
      'Agendamento pelo porte, com horário próprio para gatos',
      'Confirmação e lembretes prontos no WhatsApp',
      'Agenda por tosador com as etapas banho, secagem e pronto',
      'Ficha de cada pet com vacinas, observações e últimos banhos',
    ],
    note: 'Pet shop fictício, feito como demonstração.',
    stack: ['React', 'TypeScript', 'Vite'],
    image: '/projects/bigode.webp',
    live: 'https://bigode-banho-e-tosa.vercel.app',
    repo: 'https://github.com/GabrielVeneza/bigode-banho-e-tosa',
  },
  {
    title: 'Alinho Ortodontia',
    tagline: 'Landing de clínica com agenda no WhatsApp',
    tags: ['Odontograma animado', 'Agendamento por horário', 'Comparador de aparelhos'],
    year: 2026,
    kind: 'Landing page',
    description:
      'Landing de clínica de ortodontia: os dentes se alinham na tela enquanto o paciente simula o tratamento mês a mês. Ele compara os aparelhos, escolhe dia e horário e a mensagem de agendamento chega pronta no WhatsApp da clínica.',
    highlights: [
      'Odontograma animado que mostra o tratamento acontecendo',
      'Agendamento com tratamento, dia e horário livres',
      'Comparação dos aparelhos e respostas para as dúvidas de sempre',
      'Barra de agendamento fixa no celular',
    ],
    note: 'Clínica fictícia, feita como demonstração.',
    stack: ['React', 'TypeScript', 'Vite'],
    image: '/projects/alinho.webp',
    live: 'https://landing-odonto-gamma.vercel.app',
    repo: 'https://github.com/GabrielVeneza/alinho-ortodontia',
  },
  {
    title: 'Pizzaria Fornalha',
    tagline: 'Cardápio digital com pedido no WhatsApp',
    tags: ['Meio a meio e bordas', 'Entrega por bairro', 'Painel do dono'],
    year: 2026,
    kind: 'Aplicação web',
    description:
      'Cardápio digital: o cliente monta a pizza (tamanho, meio a meio, borda), vê a entrega do bairro e envia o pedido pronto no WhatsApp. O dono pausa sabores, muda preços e cria cupons num painel.',
    note: 'Pizzaria fictícia, feita como demonstração.',
    stack: ['React', 'TypeScript', 'Vite'],
    image: '/projects/cardapio.webp',
    live: 'https://cardapio-gray-nu.vercel.app',
    repo: 'https://github.com/GabrielVeneza/cardapio-pizzaria',
  },
  {
    title: 'TreinoCerto',
    tagline: 'App de treino com login e histórico de cargas',
    tags: ['Instala no celular', 'Funciona sem internet', 'Evolução de carga'],
    year: 2026,
    kind: 'Aplicação web',
    description:
      'App de academia para usar no celular: mostra o treino do dia, marca cada série feita, controla o descanso com cronômetro e guarda a carga de cada exercício para ver a evolução semana a semana. Cada pessoa tem a sua conta e o seu plano, que pode editar.',
    highlights: [
      'Treino do dia com progresso e sequência da semana',
      'Registro série a série, com cronômetro de descanso',
      'Histórico com a diferença de carga em relação ao último treino',
      'Instala como app e continua registrando sem internet',
    ],
    note: 'Pede uma conta para entrar. O print usa dados de exemplo.',
    stack: ['React', 'Vite', 'Supabase', 'Framer Motion'],
    image: '/projects/treinocerto.webp',
    live: 'https://treino-certo-azure.vercel.app',
  },
]

export const archive: Project[] = [
  {
    title: 'Hamburgueria Food Peek',
    tagline: 'Landing page com pedido no WhatsApp',
    tags: ['Cardápio', 'Pedido no WhatsApp', '100% celular'],
    year: 2024,
    kind: 'Landing page',
    description: 'Página de hamburgueria que mostra o cardápio e leva o cliente direto para o pedido no WhatsApp.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/hamburguer.webp',
    live: 'https://hamburguer-landing.vercel.app',
    repo: 'https://github.com/GabrielVeneza/hamburguer-landing',
  },
  {
    title: 'Buscador de CEP',
    year: 2023,
    kind: 'Ferramenta',
    description: 'Digite o CEP e veja rua, bairro, cidade e DDD na hora, sem cadastro.',
    stack: ['React', 'Axios', 'Framer Motion'],
    image: '/projects/cep.webp',
    live: 'https://buscador-de-cep-five-rho.vercel.app',
    repo: 'https://github.com/GabrielVeneza/buscadordecep',
  },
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
