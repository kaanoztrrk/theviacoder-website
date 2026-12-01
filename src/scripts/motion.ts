// Sitenin bütün hareket katmanı: yumuşak kaydırma, yazı açılışları, kaydırmaya bağlı
// bölümler, imleç ve mıknatıs butonlar. Hareket azaltma tercihi olan ziyaretçide kapalı.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
(window as any).__motion = true;

const showAll = () => {
  gsap.set('[data-reveal], [data-split]', { opacity: 1, y: 0, clearProps: 'transform' });
};

if (reduce) {
  showAll();
} else {
  init();
}

function init() {
  // --- yumuşak kaydırma
  const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis;

  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      if (id.length > 1 && document.querySelector(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -80 }); }
    });
  });

  // --- başlık: aşağı kayınca gizlen, yukarıda belir
  const header = document.querySelector<HTMLElement>('.top');
  let last = 0;
  lenis.on('scroll', ({ scroll }: { scroll: number }) => {
    if (!header) return;
    header.classList.toggle('is-scrolled', scroll > 40);
    header.classList.toggle('is-hidden', scroll > last && scroll > 300 && !header.querySelector('.menu[open]'));
    last = scroll;
  });

  const start = () => {
    // --- satır satır açılan başlıklar
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });
      gsap.set(el, { opacity: 1 });
      const inHero = !!el.closest('[data-hero]');
      gsap.from(split.lines, {
        yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.09,
        delay: inHero ? 0.15 : 0,
        scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 85%' },
      });
    });

    // --- aşağıdan yükselen bloklar
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
    });

    // --- kaydırdıkça kelime kelime aydınlanan paragraf
    document.querySelectorAll<HTMLElement>('[data-scrub]').forEach((el) => {
      const split = SplitText.create(el, { type: 'words' });
      gsap.fromTo(split.words, { opacity: 0.14 }, {
        opacity: 1, stagger: 0.1, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
    });

    // --- üst üste yığılan proje kartları
    const cards = gsap.utils.toArray<HTMLElement>('[data-stack] > *');
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      // alttaki kart küçülüp kararır; saydamlaşmaz, yoksa üstteki kartın içinden görünür
      gsap.to(card, {
        scale: 0.93, filter: 'brightness(0.45)', ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top 75%', end: 'top 20%', scrub: true },
      });
    });

    // --- yatay kayan süreç (yalnız geniş ekranda)
    ScrollTrigger.matchMedia({
      '(min-width: 960px)': () => {
        const wrap = document.querySelector<HTMLElement>('[data-horizontal]');
        const track = wrap?.querySelector<HTMLElement>('[data-track]');
        if (!wrap || !track) return;
        const dist = () => track.scrollWidth - wrap.clientWidth;
        gsap.to(track, {
          x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: wrap, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true },
        });
        const bar = wrap.querySelector<HTMLElement>('[data-progress]');
        if (bar) gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: wrap, start: 'top top', end: () => '+=' + dist(), scrub: true } });
      },
    });

    // --- paralaks görseller
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } });
    });

    ScrollTrigger.refresh();
  };

  // --- açılış perdesi (oturumda bir kez)
  const loader = document.querySelector<HTMLElement>('.loader');
  if (loader && !sessionStorage.getItem('tv-loaded')) {
    sessionStorage.setItem('tv-loaded', '1');
    const num = loader.querySelector<HTMLElement>('.loader__num')!;
    const counter = { v: 0 };
    gsap.timeline({ onComplete: () => { loader.remove(); } })
      .to(counter, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { num.textContent = String(Math.round(counter.v)); } })
      .to(loader.querySelector('.loader__bar'), { scaleX: 1, duration: 1.4, ease: 'power2.inOut' }, 0)
      .add(start, '-=0.1')
      .to(loader, { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '-=0.15');
  } else {
    loader?.remove();
    start();
  }

  if (fine) cursorAndMagnets();
}

function cursorAndMagnets() {
  // --- imleç: küçük nokta + gecikmeli halka; linklerde büyür, işaretli alanlarda etiket gösterir
  const dot = document.querySelector<HTMLElement>('.cursor');
  if (dot) {
    root.classList.add('has-cursor');
    const label = dot.querySelector<HTMLElement>('.cursor__label')!;
    const xTo = gsap.quickTo(dot, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.35, ease: 'power3' });
    addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); dot.classList.add('is-on'); });
    document.addEventListener('pointerleave', () => dot.classList.remove('is-on'));
    document.addEventListener('pointerover', (e) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('a, button, summary, [data-cursor]');
      dot.classList.toggle('is-link', !!t);
      const text = t?.dataset.cursor;
      dot.classList.toggle('is-label', !!text);
      if (text) label.textContent = text;
    });
  }

  // --- mıknatıs butonlar
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.3);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });

  // --- üzerine gelince imleçle beraber gezen görsel (hizmet listesi)
  document.querySelectorAll<HTMLElement>('[data-hover-list]').forEach((list) => {
    const float = list.querySelector<HTMLElement>('.hover-float');
    if (!float) return;
    const img = float.querySelector('img')!;
    const xTo = gsap.quickTo(float, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(float, 'y', { duration: 0.6, ease: 'power3' });
    list.addEventListener('pointermove', (e) => {
      const r = list.getBoundingClientRect();
      xTo(e.clientX - r.left); yTo(e.clientY - r.top);
    });
    list.querySelectorAll<HTMLElement>('[data-img]').forEach((row) => {
      row.addEventListener('pointerenter', () => {
        img.src = row.dataset.img!;
        gsap.to(float, { opacity: 1, scale: 1, rotate: gsap.utils.random(-6, 6), duration: 0.5, ease: 'power3.out' });
      });
    });
    list.addEventListener('pointerleave', () => gsap.to(float, { opacity: 0, scale: 0.8, duration: 0.4, ease: 'power3.out' }));
  });
}
