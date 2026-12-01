import type { Lang } from './site';

export type Status = 'live' | 'testing' | 'building' | 'planned' | 'next' | 'inhouse';

export const statusLabel: Record<Status, Record<Lang, string>> = {
  live: { tr: 'Yayında', en: 'Live' },
  testing: { tr: 'Kapalı testte', en: 'In closed testing' },
  building: { tr: 'Yapım aşamasında', en: 'In the works' },
  planned: { tr: 'Hazırlanıyor', en: 'Being prepared' },
  next: { tr: 'Sıradaki', en: 'Next' },
  inhouse: { tr: 'Stüdyoda her gün kullanımda', en: 'Used daily in the studio' },
};

export interface Product {
  id: string;
  name: string;
  status: Status;
  icon: string;
  page?: string;
  store?: string;
  kind: Record<Lang, string>;
  line: Record<Lang, string>;
  about: Record<Lang, string>;
}

export const products: Product[] = [
  {
    id: 'jarly',
    name: 'Jarly',
    status: 'live',
    icon: '/assets/image/jarly/symbol.svg',
    page: '/jarly/',
    store: 'https://play.google.com/store/apps/details?id=com.theviacoder.jarly',
    kind: { tr: 'Bütçe', en: 'Budgeting' },
    line: { tr: 'Yöntemi olan bir bütçe.', en: 'A budget with a method.' },
    about: {
      tr: 'Geliri 50/30/20, Altı Kavanoz ya da Önce Kendine Öde modelinin kovalarına böler, her kovada ne kaldığını gösterir. Çevrimdışı, hesap yok, reklam yok.',
      en: 'Splits your income into the buckets of a proven model, 50/30/20, Six Jars or Pay Yourself First, and shows what is left in each. Offline, no account, no ads.',
    },
  },
  {
    id: 'wordv',
    name: 'WordV',
    status: 'live',
    icon: '/assets/image/apps/wordv_image.png',
    store: 'https://play.google.com/store/apps/details?id=com.theviacoder.wordv',
    kind: { tr: 'Kelime oyunu', en: 'Word puzzle' },
    line: { tr: 'Her gün bir kelime.', en: 'One word a day.' },
    about: {
      tr: 'Günlük ve bölüm modlu kelime bulmacası. Üç tema, tek seferlik premium satın alma.',
      en: 'A daily word puzzle with Daily and Levels modes, three themes and a one-time premium purchase.',
    },
  },
  {
    id: 'zeroly',
    name: 'Zeroly',
    status: 'testing',
    icon: '/assets/image/zeroly/symbol.svg',
    page: '/zeroly/',
    kind: { tr: 'Borç planı', en: 'Debt payoff' },
    line: { tr: 'Borcunun bittiği gün.', en: 'The day your debt ends.' },
    about: {
      tr: 'Kartları ve kredileri tek bir tarihe çevirir: borçsuz kalacağın ay. Kartopu ya da çığ yöntemi, her ay neyi ödeyeceğin listesi ve “ya şöyle olsaydı” kaydırıcısı.',
      en: 'Turns your cards and loans into one date, the month you are debt-free. Snowball or avalanche, a monthly list of what to pay and a what-if slider.',
    },
  },
  {
    id: 'pennyroom',
    name: 'Pennyroom',
    status: 'building',
    icon: '/assets/image/pennyroom/icon.svg',
    page: '/pennyroom/',
    kind: { tr: 'Birikim oyunu', en: 'Saving game' },
    line: { tr: 'Düzenli biriktir, odanı büyüt.', en: 'Save regularly, grow your room.' },
    about: {
      tr: 'Birikimi sıcak bir oyuna çevirir. Her hafta biriktir, jeton kazan, piksel bir evi döşe. Jeton miktarı değil düzenliliği ödüllendirir.',
      en: 'Turns saving into a cozy game. Save every week, earn coins and furnish a pixel-art home. Coins reward regularity, not amount.',
    },
  },
  {
    id: 'nexus',
    name: 'Nexus AI',
    status: 'inhouse',
    icon: '/assets/image/apps/nexus_image.png',
    kind: { tr: 'Yapay zekâ asistanı', en: 'AI assistant' },
    line: { tr: 'theviacoder Studio’nun yapay zekâ asistanı.', en: 'The AI assistant of theviacoder Studio.' },
    about: {
      tr: 'Telefonun güç tuşuna basılı tutunca alttan açılır. Türkçe konuşursunuz, sesli cevap verir. Projeleri, takvimi ve kaldığımız yeri bilir; bilgisayar açıkken kod işlerini devralır: kodu okur, testleri çalıştırır, güncellemeleri derleyip yayınlar.',
      en: 'Hold the phone’s power button and it slides up from the bottom. You speak Turkish, it answers out loud. It knows our projects, calendar and where we left off, and when the computer is on it takes over coding work: reading code, running tests, building and shipping updates.',
    },
  },
];
