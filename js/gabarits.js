/* Les morceaux de HTML partagés entre l'accueil, l'aperçu et la fiche. */
import { COCHE, JOUER, PLUS } from './icones.js';
import { dansListe } from './memoire.js';

export const echap = (t) =>
  String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Le nom du projet : son propre logo s'il en a un, sinon écrit dans la police de MATHUB. */
export function titre(p, balise, id = '') {
  const attr = id ? ` id="${id}"` : '';
  return p.logo
    ? `<${balise}${attr}><img class="logo-jeu" src="${p.media('logo.webp')}" alt="${echap(p.nom)}"></${balise}>`
    : `<${balise}${attr} class="titre-jeu">${echap(p.nom)}</${balise}>`;
}

export function vignette(p) {
  const nom = p.logo ? `<img src="${p.media('logo.webp')}" alt="" loading="lazy">` : echap(p.nom);
  return `<button type="button" class="vignette" style="--c:${p.couleur}" data-fiche="${p.slug}" aria-label="${echap(p.nom)}">
    <img src="${p.media('vignette.webp')}" alt="" width="640" height="360" loading="lazy">
    ${p.nouveau ? '<span class="vignette-neuf">Nouveau</span>' : ''}
    <span class="vignette-nom">${nom}</span>
  </button>`;
}

export function boutonJouer(p) {
  const cible = p.externe ? ' target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="btn btn-jouer" href="${echap(p.url)}" data-lance="${p.slug}"${cible}>${JOUER}${p.estJeu ? 'Jouer' : 'Ouvrir'}</a>`;
}

export function boutonListe(p) {
  const oui = dansListe(p.slug);
  const texte = oui ? 'Retirer de ma liste' : 'Ajouter à ma liste';
  return `<button type="button" class="btn btn-verre btn-rond${oui ? ' dans-liste' : ''}" data-liste="${p.slug}" aria-pressed="${oui}" aria-label="${texte}" title="${texte}">${oui ? COCHE : PLUS}</button>`;
}

/** Ligne courte : nouveauté, joueurs, genres. */
export function infos(p) {
  const genres = p.tags.filter((t) => t !== 'jeu' && t !== 'poc').slice(0, 2);
  const mots = [
    p.nouveau ? '<span class="neuf">Nouveau</span>' : '',
    p.joueurs ? `<span>${echap(p.joueurs)}</span>` : '',
    ...genres.map((t) => `<span>${echap(t[0].toUpperCase() + t.slice(1))}</span>`),
  ].filter(Boolean);
  return mots.join('') || '<span>Expérimentation</span>';
}
