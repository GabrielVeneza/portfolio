/**
 * Dados de contato e perfil. Edite aqui — o resto do site lê deste arquivo.
 */
export const profile = {
  name: 'Gabriel Oliveira',
  role: 'Desenvolvedor web',
  city: 'Rio de Janeiro, RJ',

  /**
   * WhatsApp só com números, com DDI e DDD. Ex.: 5521912345678
   * Vazio = o botão abre o WhatsApp para o visitante escolher o contato.
   */
  whatsapp: '5521983533785',

  /** E-mail público de contato. Vazio = o formulário envia pelo WhatsApp. */
  email: 'gabrielvicenoliveira@gmail.com',

  /**
   * Opcional: ID de um formulário do Formspree (https://formspree.io), ex.: 'xyzabcd'.
   * Com ele preenchido, o formulário envia direto para o seu e-mail sem abrir nada.
   */
  formspreeId: '',

  /** Mensagem que já vem escrita quando o visitante abre o WhatsApp. */
  whatsappGreeting: 'Olá, Gabriel! Vi seu portfólio e quero conversar sobre um projeto.',

  social: {
    github: 'https://github.com/GabrielVeneza',
    linkedin: 'https://www.linkedin.com/in/gabrieloliveiraaa/',
    instagram: 'https://www.instagram.com/gabrielll_olive/',
  },
} as const

export function whatsappUrl(text: string = profile.whatsappGreeting) {
  const base = profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}
