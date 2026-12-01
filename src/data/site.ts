export type Lang = 'tr' | 'en';

export const contact = {
  email: 'kaan@theviacoder.com',
  // Numara girilince WhatsApp butonları kendiliğinden görünür. Biçim: 905xxxxxxxxx
  whatsapp: '905303922283',
  phone: '+90 530 392 22 83',
  // Web3Forms gibi bir form servisi anahtarı girilirse form doğrudan e-postaya düşer; boşsa WhatsApp'a yönlendirir.
  formEndpoint: 'https://api.web3forms.com/submit',
  formKey: '4318a5a8-1b0b-4990-baf2-4182f4163e4c',
};

// Çerezsiz ziyaretçi sayacı: goatcounter.com'da açılan hesabın kodu (ör. 'theviacoder'). Boşsa sayaç yüklenmez.
export const analytics = { goatcounter: 'theviacoder' };

export const socials = [
  { id: 'instagram', name: 'Instagram', handle: '@theviacoder.studio', url: 'https://www.instagram.com/theviacoder.studio/' },
  { id: 'tiktok', name: 'TikTok', handle: '@theviacoder', url: 'https://www.tiktok.com/@theviacoder' },
  { id: 'youtube', name: 'YouTube', handle: 'Theviacoder Studio', url: 'https://www.youtube.com/@theviacoder' },
];

export const routes = {
  home: { tr: '/', en: '/en/' },
  products: { tr: '/urunler/', en: '/en/products/' },
  services: { tr: '/hizmetler/', en: '/en/services/' },
  pricing: { tr: '/paketler/', en: '/en/pricing/' },
  work: { tr: '/ornekler/', en: '/en/work/' },
  fema: { tr: '/ornekler/fema/', en: '/en/work/fema/' },
  faq: { tr: '/sss/', en: '/en/faq/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
  privacy: { tr: '/kvkk/', en: '/en/privacy/' },
  cookies: { tr: '/cerez-politikasi/', en: '/en/cookies/' },
} as const;

export type RouteKey = keyof typeof routes;

export const nav: { key: RouteKey; tr: string; en: string }[] = [
  { key: 'products', tr: 'Ürünler', en: 'Products' },
  { key: 'services', tr: 'Hizmetler', en: 'Services' },
  { key: 'pricing', tr: 'Paketler', en: 'Pricing' },
  { key: 'work', tr: 'Örnekler', en: 'Work' },
  { key: 'faq', tr: 'SSS', en: 'FAQ' },
];

export const ui = {
  tr: {
    cta: 'Teklif al',
    skip: 'İçeriğe geç',
    menu: 'Menü',
    langName: 'English',
    langShort: 'EN',
    home: 'theviacoder Studio ana sayfa',
    mailSubject: 'Teklif talebi',
    whatsapp: 'WhatsApp’tan yaz',
    writeUs: 'E-posta gönder',
  },
  en: {
    cta: 'Get a quote',
    skip: 'Skip to content',
    menu: 'Menu',
    langName: 'Türkçe',
    langShort: 'TR',
    home: 'theviacoder Studio home',
    mailSubject: 'Project enquiry',
    whatsapp: 'Message on WhatsApp',
    writeUs: 'Send an email',
  },
};

export const mailto = (lang: Lang) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(ui[lang].mailSubject)}`;

export const waLink = (text = '') =>
  contact.whatsapp ? `https://wa.me/${contact.whatsapp}${text ? '?text=' + encodeURIComponent(text) : ''}` : '';
