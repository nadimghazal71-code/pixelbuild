// MISHMISH bootstrap: language, booking state, scene, and the page's parts.
import { initialLang, setLang, applyStatic, onLang, t, lang } from './i18n/index.js';
import { createStore } from './booking/state.js';
import { mountWordmark } from './brand/wordmark.js';
import { mountHero } from './ui/hero.js';

const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = reducedMQ.matches;
const root = document.body;
const BASE = new URL('../scene/', import.meta.url).href;

setLang(initialLang(), { push: false });
applyStatic();
// the same choice appears at the top of the poster and at the head of the booking
const langSels = [...document.querySelectorAll('.mm-lang__select')];
langSels.forEach((sel) => { sel.value = lang(); sel.addEventListener('change', () => setLang(sel.value)); });
onLang(() => { applyStatic(); langSels.forEach((sel) => (sel.value = lang())); updateStudioLinks(); });
// Opened from pixelbuild.ch (?m=ch) or pixelbuild.ch/lb (?m=lb): studio links lead back to that page.
const market=(()=>{try{const q=new URLSearchParams(location.search).get('m');if(q==='lb'||q==='ch')sessionStorage.setItem('pb_market',q);return sessionStorage.getItem('pb_market')||'ch'}catch{return 'ch'}})();
const home=(l,hash='')=>market==='lb'?'/lb/'+hash:'/?lang='+(['de','fr','it','en'].includes(l)?l:'de')+hash;
function updateStudioLinks() {
  document.querySelectorAll('.mm-cta-link').forEach((a) => (a.href = home(lang(), '#contact')));
  document.querySelectorAll('a[data-i18n="studio"]').forEach((a) => (a.href = home(lang())));
}
updateStudioLinks();

const store = createStore();
const wordmark = mountWordmark(document.querySelector('.mm-wordmark'));
if (reduced) document.documentElement.classList.add('mm-reduced');

let scene = null;
const sceneEl = document.querySelector('.mm-scene');
const canvas = document.querySelector('.mm-canvas');
const hero = mountHero({ root, store, getScene: () => scene, wordmark, reduced });

async function startScene() {
  try {
    const { createScene } = await import('./scene/renderer.js');
    scene = await createScene(canvas, { base: BASE, reducedMotion: reduced });
    protectType(); hero.resize();
    requestAnimationFrame(() => sceneEl.classList.add('is-live'));
  } catch (err) {
    console.warn('[mishmish] static scene fallback:', err.message);
    const { mountFallback } = await import('./scene/fallback.js');
    scene = mountFallback(sceneEl, store);
    protectType(); hero.resize();
  }
  window.dispatchEvent(new CustomEvent('mm:scene', { detail: scene }));
}
startScene();

// on phones the sun shares the sky with the type: keep its path below the words
const typeEl = document.querySelector('.mm-poster-type');
function protectType() {
  if (!scene || !scene.setSafeTop) return;
  const st = stageEl.getBoundingClientRect(), portrait = st.width / st.height < 1;
  scene.setSafeTop(portrait ? typeEl.getBoundingClientRect().bottom - st.top + 18 : 0);
}
const stageEl = document.querySelector('.mm-stage');
let rz = 0;
addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { scene && scene.resize(); protectType(); hero.resize(); }); });
onLang(() => requestAnimationFrame(() => { protectType(); hero.resize(); }));
document.fonts && document.fonts.ready.then(() => { protectType(); hero.resize(); });

// pause the scene when the stage is off screen or the tab is hidden
const stage = document.querySelector('.mm-stage');
new IntersectionObserver(([e]) => scene && scene.setActive(e.isIntersecting && !document.hidden)).observe(stage);
document.addEventListener('visibilitychange', () => scene && scene.setActive(!document.hidden));

// later parts of the page load after the first frame
const later = () => import('./ui/page.js').then((m) => m.mountPage({ store, reduced, getScene: () => scene, hero })).catch((e) => console.error(e));
if ('requestIdleCallback' in window) requestIdleCallback(later, { timeout: 1200 }); else setTimeout(later, 300);
window.__mm = { store, hero, get scene() { return scene; } };
