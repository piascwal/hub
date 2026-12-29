/* À la une : les nouveautés en grand, chacune avec sa séquence de jeu. On passe à la suivante quand elle se termine. */
import { nouveautes as toutes } from './catalogue.js';
import { arreteClip, clipsPermis, lanceClip } from './clip.js';
import { boutonJouer, boutonListe, echap, infos, titre } from './gabarits.js';
import { INFOS } from './icones.js';

/** Au-delà, les miniatures n'ont plus la place de tenir à côté des boutons. */
const nouveautes = toutes.slice(0, 8);

const el = document.getElementById('une');
let rang = 0;
let video = null;
let enVue = true;
let retenue = false;

const active = () => enVue && !retenue && !document.hidden;

function montre(i) {
  rang = (i + nouveautes.length) % nouveautes.length;
  const p = nouveautes[rang];
  arreteClip(video);
  el.style.setProperty('--c', p.couleur);
  el.style.setProperty('--cadre', p.cadre ?? '50%');
  el.innerHTML = `
    <div class="une-fond"><img src="${p.media('jeu.webp')}" alt="" fetchpriority="high"></div>
    <div class="une-texte">
      ${titre(p, 'h1')}
      <p class="infos une-infos">${infos(p)}</p>
      <p class="une-desc">${echap(p.desc)}</p>
      <div class="actions">
        ${boutonJouer(p)}
        <button type="button" class="btn btn-verre" data-fiche="${p.slug}">${INFOS}Plus d’infos</button>
        ${boutonListe(p)}
      </div>
    </div>
    <div class="une-choix">${nouveautes
      .map(
        (q, n) =>
          `<button type="button" data-une="${n}" aria-label="${echap(q.nom)}"${n === rang ? ' aria-current="true"' : ''}><img src="${q.media('vignette.webp')}" alt="" loading="lazy"><i></i></button>`,
      )
      .join('')}</div>`;
  video = lanceClip(el.querySelector('.une-fond'), p, { boucle: false, delai: 900 });
  const barre = el.querySelector('[aria-current] i');
  video?.addEventListener('timeupdate', () => barre.style.setProperty('--avance', video.currentTime / video.duration || 0));
  video?.addEventListener('ended', () => montre(rang + 1));
}

function accorde() {
  if (!video?.src) return;
  if (active()) video.play().catch(() => {});
  else video.pause();
}

/** Met la une en pause (fiche ouverte, autre page) ou la relance. */
export function retientUne(oui) {
  retenue = oui;
  accorde();
}

export function demarreUne() {
  montre(0);
  new IntersectionObserver(([e]) => {
    enVue = e.isIntersecting;
    accorde();
  }, { threshold: 0.3 }).observe(el);
  document.addEventListener('visibilitychange', accorde);
  // la vidéo démarre après un délai : si la une a été masquée entre-temps, on l'arrête aussitôt
  el.addEventListener('playing', () => !active() && video?.pause(), true);

  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-une]');
    if (b) montre(Number(b.dataset.une));
  });

  // au doigt : balayer pour changer
  let x0 = null;
  let y0 = 0;
  el.addEventListener('touchstart', (e) => {
    x0 = e.touches[0].clientX;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    const dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) montre(rang + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // sans vidéo (données économisées), la une avance quand même, plus lentement
  if (!clipsPermis() && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => active() && montre(rang + 1), 10000);
  }
}
