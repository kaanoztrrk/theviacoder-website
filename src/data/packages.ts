import type { Lang } from './site';

export interface Pkg {
  id: string;
  name: string;
  price: string;
  pitch: string;
  features: string[];
  revisions: string;
  delivery: string;
  featured?: boolean;
}

interface PricingCopy {
  from: string;
  after: string;
  ask: string;
  currencyNote: string;
  packages: Pkg[];
  extras: { name: string; scope: string }[];
  care: { title: string; price: string; body: string };
  gift: string;
  needs: { required: string[]; optional: string[] };
  rules: string[];
}

export const pricing: Record<Lang, PricingCopy> = {
  tr: {
    from: '',
    after: 'başlayan fiyatlarla',
    ask: 'Teklif iste',
    currencyNote: 'Fiyatlar KDV hariçtir. Teklifler 30 gün geçerlidir.',
    gift: 'İlk yıl alan adı ve ilk ay barındırma bizden.',
    packages: [
      {
        id: 'temel',
        name: 'Temel',
        price: '9.900 TL’den',
        pitch: 'Bulunmak isteyen her işletme için tek sayfalık, düzgün bir site.',
        features: [
          'Tek sayfa: giriş, hakkımızda, en fazla 6 hizmet, iletişim',
          'Mobil uyum, SSL ve hızlı açılış',
          'Harita, tıkla-ara butonu, çalışma saatleri',
          'WhatsApp butonu',
          'Temel SEO ve Google Search Console kaydı',
          'KVKK aydınlatma metni',
        ],
        revisions: '1 revizyon turu',
        delivery: '5 iş günü',
      },
      {
        id: 'esnaf',
        name: 'Esnaf',
        price: '13.900 TL’den',
        pitch: 'Müşterinin sizi bulup yazmasını kolaylaştıran paket. En çok bunu öneriyoruz.',
        features: [
          'Temel paketteki her şey',
          'Galeri, 30 fotoğrafa kadar',
          'İletişim ya da randevu formu',
          'Google İşletme profilinin düzenlenmesi',
        ],
        revisions: '2 revizyon turu',
        delivery: '7 iş günü',
        featured: true,
      },
      {
        id: 'vitrin',
        name: 'Vitrin',
        price: '17.900 TL’den',
        pitch: 'Ürünlerini ya da hizmetlerini tek tek göstermek isteyenler için.',
        features: [
          'Esnaf paketindeki her şey',
          'Ürün ya da hizmet kataloğu, 50 kaleme kadar',
          'Her kalemde “WhatsApp’tan sor” butonu',
        ],
        revisions: '2 revizyon turu',
        delivery: '10 iş günü',
      },
    ],
    extras: [
      { name: 'Galeri', scope: '30 fotoğraf, büyüterek gösterim' },
      { name: 'İletişim ya da randevu formu', scope: 'Form e-postanıza düşer. Ödeme ve takvim yok.' },
      { name: 'Ürün kataloğu', scope: '50 ürün, kategoriler, “WhatsApp’tan sor” butonu. Sepet ve ödeme yok.' },
      { name: 'Ek sayfa', scope: 'Sayfa başına' },
      { name: 'İngilizce sürüm', scope: 'Çeviri bizden' },
      { name: 'Logo tasarımı', scope: 'Logosu olmayanlar için. 2 öneri, 1 revizyon.' },
      { name: 'Metin yazımı', scope: 'Kısa bir görüşmeden sonra metinleri biz yazarız' },
      { name: 'Google İşletme profili', scope: 'Kurulum ya da düzenleme' },
      { name: 'Yönetim paneli, CRM', scope: 'Stok, sipariş, müşteri takibi gibi ihtiyaçlar için' },
    ],
    care: {
      title: 'Bakım',
      price: 'Aylık ya da yıllık; fiyatı teklifle birlikte',
      body: 'İkinci aydan itibaren. Barındırma, alan adı yenileme, SSL ve ayda bir küçük değişiklik (telefon, saat, fotoğraf gibi) dahil. Daha büyük değişikliklere ayrı fiyat verilir.',
    },
    needs: {
      required: [
        'İşletme adı, sitede tam olarak nasıl yazılacaksa',
        'Logo. Tercihen SVG, PDF ya da AI; yoksa yüksek çözünürlüklü PNG',
        'Renkler. Logodan alırız; özel bir tercihiniz varsa en fazla iki renk',
        'Telefon, WhatsApp numarası, e-posta, açık adres, Google Haritalar linki, çalışma saatleri',
        'Hizmetleriniz: en fazla 6 tane, her biri bir iki cümle',
        'Hakkınızda üç beş cümle. Yazamıyorsanız üç soru soruyoruz, biz yazıyoruz',
        'En az 5 fotoğraf: dükkan, ekip, ürünler. Telefonla çekilmiş, yatay ve aydınlık olması yeterli',
        'Alan adı için öncelik sırasıyla 3 seçenek',
      ],
      optional: [
        'Sosyal medya hesaplarınız',
        'Beğendiğiniz bir iki web sitesi',
        'Mesleğinize özel bilgiler: unvan, sertifika, çalıştığınız markalar',
      ],
    },
    rules: [
      'Ücretin yarısı başta, yarısı site yayına girmeden önce ödenir.',
      'Teslim süresi, istenen içeriğin tamamı geldiği gün başlar.',
      'İçerik 14 gün içinde gelmezse iş beklemeye alınır, içerik gelince kaldığı yerden devam eder.',
      'Revizyonlar tek seferde, toplu bir liste halinde istenir. Tur hakkı bitince değişiklikler ücretlidir.',
      'Paket dışındaki istekler ekstra listesinden seçilir ya da ayrıca fiyatlanır.',
      'Alan adı sizin adınıza kaydedilir. Site sizindir.',
      'Bize verilen fotoğraf, logo ve metinlerin kullanım hakkı sizdedir.',
      'Onaylar yazılı alınır: e-posta ya da WhatsApp.',
    ],
  },
  en: {
    from: 'Starting at',
    after: '',
    ask: 'Ask for a quote',
    currencyNote: 'Prices in USD, excluding taxes. Quotes are valid for 30 days. Final price depends on scope.',
    gift: 'Your first year of domain and first month of hosting are on us.',
    packages: [
      {
        id: 'starter',
        name: 'Starter',
        price: '$790',
        pitch: 'A clean one-page site for any business that wants to be found.',
        features: [
          'One page: intro, about, up to 6 services, contact',
          'Mobile-ready, SSL, fast loading',
          'Map, tap-to-call, opening hours',
          'WhatsApp button',
          'Basic SEO and Google Search Console setup',
          'Privacy notice',
        ],
        revisions: '1 revision round',
        delivery: '5 business days',
      },
      {
        id: 'business',
        name: 'Business',
        price: '$1,190',
        pitch: 'Makes it easy for customers to find you and get in touch. The one we recommend most.',
        features: [
          'Everything in Starter',
          'Gallery, up to 30 photos',
          'Contact or booking form',
          'Google Business Profile tidy-up',
        ],
        revisions: '2 revision rounds',
        delivery: '7 business days',
        featured: true,
      },
      {
        id: 'showcase',
        name: 'Showcase',
        price: '$1,690',
        pitch: 'For businesses that want to present products or services one by one.',
        features: [
          'Everything in Business',
          'Product or service catalog, up to 50 items',
          '“Ask on WhatsApp” button on every item',
        ],
        revisions: '2 revision rounds',
        delivery: '10 business days',
      },
    ],
    extras: [
      { name: 'Gallery', scope: '30 photos with lightbox' },
      { name: 'Contact or booking form', scope: 'Sent to your inbox. No payments or calendar.' },
      { name: 'Product catalog', scope: '50 products, categories, “Ask on WhatsApp” button. No cart or checkout.' },
      { name: 'Extra page', scope: 'Per page' },
      { name: 'Second language', scope: 'Turkish or another language, translation included' },
      { name: 'Logo design', scope: 'Two concepts, one revision' },
      { name: 'Copywriting', scope: 'We write the text after a short call' },
      { name: 'Google Business Profile', scope: 'Setup or tidy-up' },
      { name: 'Admin panel, CRM', scope: 'Stock, orders, customer tracking and similar needs' },
    ],
    care: {
      title: 'Care plan',
      price: 'Monthly or yearly, quoted with your project',
      body: 'From the second month. Hosting, domain renewal, SSL and one small change a month (phone, hours, photos) included. Larger changes are quoted separately.',
    },
    needs: {
      required: [
        'Your business name, exactly as it should appear',
        'Your logo. SVG, PDF or AI preferred; a high-resolution PNG works',
        'Colours. We take them from your logo, or you name up to two',
        'Phone, WhatsApp, email, address, Google Maps link and opening hours',
        'Your services: up to 6, a sentence or two each',
        'A few sentences about you. Or answer three questions and we write it',
        'At least 5 photos of your place, team or products. Phone photos are fine, landscape and well lit',
        'Three domain name options, in order of preference',
      ],
      optional: [
        'Your social media accounts',
        'One or two websites you like',
        'Anything specific to your trade: titles, certificates, brands you carry',
      ],
    },
    rules: [
      'Half the fee is paid up front, half before the site goes live.',
      'The delivery time starts on the day all the content has arrived.',
      'If content does not arrive within 14 days, the project is paused and resumes when it does.',
      'Revisions come as one combined list. After your rounds, changes are billed.',
      'Anything outside the package is picked from the extras or quoted separately.',
      'The domain is registered in your name. The site is yours.',
      'You hold the rights to the photos, logo and text you send us.',
      'Approvals are given in writing, by email or WhatsApp.',
    ],
  },
};

export const mobileFrom: Record<Lang, string> = {
  tr: 'Teklif üzerine',
  en: 'On request',
};
