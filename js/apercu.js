/* Sur ordinateur : en restant sur une vignette, elle s'agrandit et la séquence de jeu démarre. */
import { parSlug } from './catalogue.js';
import { arreteClip, lanceClip } from './clip.js';
import { boutonJouer, boutonListe, echap, infos } from './gabarits.js';
import { BAS } from './icones.js';

const ATTENTE = 380;
const AGRANDI = 1.42;
const el = document.getElementById('apercu');
let video = null;
let source = null;
let minuteur = 0;

export function fermeApercu() {
  clearTimeout(minuteur);
  if (el.hidden) return;
  arreteClip(video);
  video = null;
  source = null;
  el.hidden = true;
  el.innerHTML = '';
}

function ouvre(tuile) {
  const p = parSlug(tuile.dataset.fiche);
  const r = tuile.getBoundingClientRect();
  if (!p || !r.width) return;
  fermeApercu();
  source = tuile;
  el.innerHTML = `
    <div class="apercu-media" data-fiche="${p.slug}"><img src="${p.media('jeu.webp')}" alt=""></div>
    <div class="apercu-corps">
      <div class="apercu-actions">
        ${boutonJouer(p)}${boutonListe(p)}
        <button type="button" class="btn btn-verre btn-rond" data-fiche="${p.slug}" aria-label="Plus d’infos" title="Plus d’infos">${BAS}</button>
      </div>
      <h3>${echap(p.nom)}</h3>
      <p class="infos">${infos(p)}</p>
    </div>`;
  const large = Math.min(r.width * AGRANDI, innerWidth - 32);
  const gauche = Math.min(Math.max(16, r.left + r.width / 2 - large / 2), document.documentElement.clientWidth - large - 16);
  const haut = Math.max(16, r.top + r.height / 2 - (large * 9) / 16 / 2 - 24);
  el.style.width = `${large}px`;
  el.style.left = `${gauche}px`;
  el.style.top = `${haut + scrollY}px`;
  el.style.transformOrigin = `${r.left + r.width / 2 - gauche}px ${r.top + r.height / 2 - haut}px`;
  el.hidden = false;
  video = lanceClip(el.querySelector('.apercu-media'), p, { delai: 120 });
}

export function brancheApercu() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.addEventListener('pointerover', (e) => {
    const tuile = e.target.closest?.('.vignette');
    if (!tuile || tuile === source || tuile.closest('dialog')) return;
    clearTimeout(minuteur);
    minuteur = setTimeout(() => ouvre(tuile), ATTENTE);
  });
  document.addEventListener('pointerout', (e) => {
    if (e.target.closest?.('.vignette') && !e.relatedTarget?.closest?.('.vignette')) clearTimeout(minuteur);
  });
  el.addEventListener('pointerleave', fermeApercu);
  addEventListener('resize', fermeApercu);
  document.addEventListener('scroll', (e) => e.target !== document && fermeApercu(), { capture: true, passive: true });
}
