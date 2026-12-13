import { track } from './track';

// Comportamenti leggeri del sito. Il contenuto resta visibile anche senza JavaScript.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Animazioni in pausa fuori schermo, per non consumare CPU e batteria. */
const motionScopes = document.querySelectorAll<HTMLElement>('[data-motion]');
if ('IntersectionObserver' in window && motionScopes.length) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute('data-offscreen', !entry.isIntersecting);
      }
    },
    { rootMargin: '100px 0px' },
  );
  motionScopes.forEach((el) => io.observe(el));
}

/* 2. Ingresso delle sezioni: fallback per i browser senza animation-timeline. */
const supportsScrollTimeline = CSS.supports?.('animation-timeline: view()');
if (!supportsScrollTimeline && !reduceMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('rv-js');
  const io = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));
}

/* 3. Header: fondo pieno dopo lo scroll. */
const header = document.querySelector<HTMLElement>('[data-header]');
const sentinel = document.querySelector<HTMLElement>('[data-header-sentinel]');
if (header && sentinel && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    header.classList.toggle('is-scrolled', !entry.isIntersecting);
  }).observe(sentinel);
}

/* 4. Menu mobile. */
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.getElementById('menu-mobile');
if (toggle && menu) {
  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (mq) => {
    if (mq.matches) setOpen(false);
  });
}

/* 5. Pulsanti fissi WhatsApp/telefono: nascosti finché si vede l'apertura della pagina
   e quando sono visibili il footer o l'invito finale (che hanno già gli stessi pulsanti). */
const quick = document.querySelector<HTMLElement>('[data-quick]');
const first = document.querySelector<HTMLElement>('main > section:first-child');
const ends = [...document.querySelectorAll<HTMLElement>('.final, footer')];
if (quick && first && 'IntersectionObserver' in window) {
  const visible = new Set<Element>();
  const update = () => quick.classList.toggle('is-hidden', visible.size > 0);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
    update();
  });
  [first, ...ends].forEach((el) => io.observe(el));
}

/* 6. Clic da misurare: preventivo (con posizione), WhatsApp, telefono, NDA. */
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('[data-event]');
  if (el) track(el.dataset.event!, { posizione: el.dataset.pos ?? '' });
});
