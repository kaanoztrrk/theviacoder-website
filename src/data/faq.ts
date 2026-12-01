import type { Lang } from './site';

export interface QA { q: string; a: string; home?: boolean }

export const faq: Record<Lang, QA[]> = {
  tr: [
    { home: true, q: 'Alan adı ve site kimin olur?', a: 'Sizin. Alan adı sizin adınıza kaydedilir. İleride başka biriyle çalışmak isterseniz siteyi ve alan adını size eksiksiz teslim ederiz.' },
    { home: true, q: 'Site ne kadar sürede hazır olur?', a: 'Pakete göre 5 ila 10 iş günü. Süre, istediğimiz içeriğin tamamı elimize geçtiği gün başlar. Listeyi en baştan veriyoruz, sürpriz yok.' },
    { home: true, q: 'Sonradan değişiklik yaptırabilir miyim?', a: 'Evet. Bakım planında ayda bir küçük değişiklik dahil: telefon, çalışma saati, fotoğraf gibi. Daha büyük değişikliklere önceden fiyat veririz.' },
    { home: true, q: 'Ödeme nasıl yapılıyor?', a: 'Yarısı başta, yarısı site yayına girmeden önce. Yayına girmeden siteyi görür, onaylarsınız.' },
    { q: 'Sadece web sitesi mi yapıyorsunuz?', a: 'Hayır. Asıl işimiz mobil uygulama. Google Play’de kendi uygulamalarımız var ve Fema LPG için ERP ile bayi portalı geliştirdik. Web siteleri yaptığımız işlerden biri.' },
    { q: 'Hazır şablon mu kullanıyorsunuz?', a: 'Sektöre göre hazırladığımız kendi tasarımlarımızdan başlıyoruz, sonra logonuza, renklerinize ve içeriğinize göre uyarlıyoruz. Bu yüzden hem hızlı hem uygun fiyatlı.' },
    { q: 'Siteyi kendim güncelleyebilir miyim?', a: 'Tanıtım siteleri hız ve güvenlik için yönetim paneli olmadan yapılır. Değişiklikleri bakım planı kapsamında biz yapıyoruz. Sık güncelleme gerekiyorsa yönetim paneli ekstra olarak eklenebilir.' },
    { q: 'Mobil uygulama ne kadar tutar?', a: 'Kapsama göre değişir. İhtiyacınızı kısa bir görüşmede dinler, yazılı teklif ve takvim çıkarırız.' },
    { q: 'Hangi şehirlerde çalışıyorsunuz?', a: 'Her yerde. Görüşmeler telefon ya da görüntülü yapılır. Yurt dışından da iş alıyoruz.' },
  ],
  en: [
    { home: true, q: 'Who owns the domain and the site?', a: 'You do. The domain is registered in your name. If you ever move on, we hand over the site and the domain in full.' },
    { home: true, q: 'How long does it take?', a: '5 to 10 business days depending on the package. The clock starts when all the content we ask for has arrived. You get the list up front.' },
    { home: true, q: 'Can I make changes later?', a: 'Yes. The care plan includes one small change a month, like a phone number, opening hours or photos. Larger changes are quoted before we start.' },
    { home: true, q: 'How does payment work?', a: 'Half up front, half before launch. You see and approve the site before it goes live.' },
    { q: 'Do you only build websites?', a: 'No. Mobile apps are our main craft. We have our own apps on Google Play and built the ERP and dealer portal for Fema LPG. Websites are one of the things we do.' },
    { q: 'Do you use templates?', a: 'We start from our own designs for each trade, then adapt them to your logo, colours and content. That is why we are quick and affordable.' },
    { q: 'Can I update the site myself?', a: 'Brochure sites are built without an admin panel, for speed and security. We make changes under the care plan. If you need frequent updates, an admin panel can be added.' },
    { q: 'How much does an app cost?', a: 'It depends on scope. After a short call we send a written quote and timeline.' },
    { q: 'Where are you based?', a: 'In Türkiye, working with clients anywhere. Calls happen by phone or video, in English or Turkish.' },
  ],
};
