export const siteConfig = {
  companyName: 'Veloze Store',
  whatsapp: '5511999999999',
  instagram: 'https://instagram.com/velozeweb',
  instagramLabel: '@velozeweb',
  address: 'Rua das Ideias, 123 - Sorocaba, SP',
  url: 'https://velozestore.com.br',
  footerCredit: 'Desenvolvido pela VelozeWeb',
  seo: {
    title: 'Veloze Store | Catalogo de produtos',
    description: 'Catalogo moderno de produtos com pedidos pelo WhatsApp.',
  },
};

export const themeConfig = {
  colors: {
    background: '#fbfaf7',
    surface: '#ffffff',
    text: '#1d1f24',
    muted: '#646b75',
    primary: '#0e7c66',
    primaryStrong: '#075f50',
    accent: '#f3b33d',
    border: '#e7e2d8',
  },
};

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
