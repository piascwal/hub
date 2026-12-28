/* MATHUB : assemble l'accueil, la recherche et les fiches. Chaque vue a son adresse :
   #/ (accueil), #/t/jeu+sport (rubrique), #/liste, #/recherche, #/p/<projet> (fiche). */
import { brancheApercu, fermeApercu } from './apercu.js';
import { avecTag, CATEGORIES, cherche, nouveautes, parSlug, projets, tousLesTags } from './catalogue.js';
import { brancheFiche, fermeFiche, ouvreFiche } from './fiche.js';
import { boutonListe, echap, vignette } from './gabarits.js';
import { DROITE, GAUCHE } from './icones.js';
import { joueIntro, rejoueIntro } from './intro.js';
import { basculeListe, liste, noteLancement, recents } from './memoire.js';
import { demarreUne, retientUne } from './une.js';

const $ = (id) => document.getElementById(id);
const champ = $('q');
const barreRecherche = $('recherche');

/** La vue sous la fiche : accueil, rubrique, liste ou recherche. */
let vue = { page: 'accueil', tags: [] };
let vueHash = '#/';
let ficheDepuisIci = false;

/* ---------------------------------------------------------------- accueil */

function rangee(titre, items, { lien = '', grande = false } = {}) {
  if (!items.length) return '';
  return `<section class="rangee${grande ? ' grande' : ''}" aria-label="${echap(titre)}">
    <div class="rangee-tete"><h2>${echap(titre)}</h2>${lien ? `<a href="${lien}" aria-label="Tout voir : ${echap(titre)}">Tout voir</a>` : ''}</div>
    <div class="rangee-corps">
      <button type="button" class="fleche" data-defile="-1" aria-label="Précédents" tabindex="-1" disabled>${GAUCHE}</button>
      <div class="rail">${items.map(vignette).join('')}</div>
      <button type="button" class="fleche suivant" data-defile="1" aria-label="Suivants" tabindex="-1">${DROITE}</button>
    </div>
  </section>`;
}

const depuisSlugs = (slugs) => slugs.map(parSlug).filter(Boolean);

function accordeFleches(rail) {
  const [avant, apres] = rail.parentElement.querySelectorAll('.fleche');
  avant.disabled = rail.scrollLeft < 8;
  apres.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8;
}

function rendRangees() {
  const places = [...document.querySelectorAll('.rangee')].map((r) => [r.ariaLabel, r.querySelector('.rail').scrollLeft]);
  $('rangees').innerHTML = [
    rangee('Nouveautés', nouveautes, { grande: true }),
    rangee('Relancer', depuisSlugs(recents())),
    rangee('Ma liste', depuisSlugs(liste()), { lien: '#/liste' }),
    ...CATEGORIES.map((c) => rangee(c.nom, avecTag(c.tag), { lien: `#/t/${encodeURIComponent(c.tag)}` })),
  ].join('');
  // un rendu ne ramène pas les rangées à leur début
  const avant = new Map(places);
  for (const r of document.querySelectorAll('.rangee')) {
    const rail = r.querySelector('.rail');
    rail.scrollLeft = avant.get(r.ariaLabel) ?? 0;
    rail.addEventListener('scroll', () => accordeFleches(rail), { passive: true });
    accordeFleches(rail);
  }
}

/* -------------------------------------------------------------- résultats */

const majuscule = (t) => (t === '3d' || t === 'poc' ? t.toUpperCase() : t[0].toUpperCase() + t.slice(1));
const nomTag = (t) => CATEGORIES.find((c) => c.tag === t)?.nom ?? majuscule(t);

function rendResultats() {
  const requete = champ.value.trim();
  const enListe = vue.page === 'liste';
  const trouves = enListe ? depuisSlugs(liste()) : cherche(vue.tags, requete);

  $('titreResultats').textContent = enListe
    ? 'Ma liste'
    : requete
      ? `« ${requete} »`
      : vue.tags.length
        ? vue.tags.map(nomTag).join(' + ')
        : 'Tout le catalogue';
  $('tags').hidden = enListe;
  $('tags').innerHTML = tousLesTags
    .map((t) => `<button type="button" class="tag" data-tag="${echap(t)}" aria-pressed="${vue.tags.includes(t)}">${echap(majuscule(t))}</button>`)
    .join('');
  $('grille').innerHTML = trouves.map(vignette).join('');
  $('vide').hidden = trouves.length > 0;
  $('vide').textContent = enListe
    ? 'Ta liste est vide. Touche le + sur un jeu pour le retrouver ici.'
    : 'Rien ne correspond. Essaie un autre mot, ou retire une rubrique.';
}

function rend() {
  const accueil = vue.page === 'accueil' && !champ.value.trim();
  fermeApercu();
  $('une').hidden = !accueil;
  $('rangees').hidden = !accueil;
  $('resultats').hidden = accueil;
  if (accueil) rendRangees();
  else rendResultats();
  retientUne(!accueil);

  const courant = vue.page === 'accueil' ? '' : vue.page === 'rubrique' ? vue.tags.join('+') : vue.page;
  for (const a of document.querySelectorAll('[data-nav]')) {
    if (a.dataset.nav === courant) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}

/* --------------------------------------------------------------- adresses */

function vueDe(hash) {
  const tags = hash.match(/^#\/t\/(.+)$/);
  if (tags) return { page: 'rubrique', tags: decodeURIComponent(tags[1]).split('+').filter(Boolean) };
  if (hash === '#/liste') return { page: 'liste', tags: [] };
  if (hash === '#/recherche') return { page: 'recherche', tags: [] };
  return { page: 'accueil', tags: [] };
}

function suitAdresse() {
  const f = location.hash.match(/^#\/p\/(.+)$/);
  const p = f && parSlug(decodeURIComponent(f[1]));
  if (p) {
    fermeApercu();
    retientUne(true);
    ouvreFiche(p);
    return;
  }
  const change = location.hash !== vueHash;
  vueHash = location.hash || '#/';
  vue = vueDe(vueHash);
  ficheDepuisIci = false;
  fermeFiche();
  if (vue.page !== 'recherche' && change) fermeRecherche();
  rend();
  if (change) scrollTo(0, 0);
  if (vue.page === 'recherche') ouvreRecherche();
}

/** La fiche s'est fermée d'elle-même (bouton, Échap, clic à côté) : l'adresse suit. */
function apresFiche() {
  if (!location.hash.startsWith('#/p/')) return;
  if (ficheDepuisIci) history.back();
  else {
    history.replaceState(null, '', vueHash);
    suitAdresse();
  }
}

function versFiche(slug) {
  // d'une fiche à l'autre, on remplace : « retour » ramène toujours au catalogue
  if (location.hash.startsWith('#/p/')) {
    history.replaceState(null, '', `#/p/${slug}`);
    suitAdresse();
  } else {
    ficheDepuisIci = true;
    location.hash = `#/p/${slug}`;
  }
}

/* -------------------------------------------------------------- recherche */

function ouvreRecherche() {
  barreRecherche.classList.add('ouverte');
  $('efface').hidden = false;
  champ.focus();
}

function fermeRecherche() {
  champ.value = '';
  champ.blur();
  $('efface').hidden = true;
  barreRecherche.classList.remove('ouverte');
}

$('loupe').addEventListener('click', ouvreRecherche);
$('efface').addEventListener('click', () => {
  fermeRecherche();
  if (vue.page === 'recherche') location.hash = '#/';
  else rend();
});
champ.addEventListener('input', () => {
  rend();
  scrollTo(0, 0);
});
barreRecherche.addEventListener('submit', (e) => {
  e.preventDefault();
  champ.blur();
});

/* ----------------------------------------------------------- interactions */

document.addEventListener('click', (e) => {
  const cible = (s) => e.target.closest(s);

  const favori = cible('[data-liste]');
  if (favori) {
    const { liste: slug } = favori.dataset;
    basculeListe(slug);
    const p = projets.find((q) => q.slug === slug);
    for (const b of document.querySelectorAll(`[data-liste="${slug}"]`)) b.outerHTML = boutonListe(p);
    document.querySelector(`dialog[open] [data-liste="${slug}"], .apercu [data-liste="${slug}"]`)?.focus({ focusVisible: false });
    if (vue.page === 'accueil' && !champ.value) rendRangees();
    else rendResultats();
    return;
  }

  const lance = cible('[data-lance]');
  if (lance) {
    noteLancement(lance.dataset.lance);
    if (vue.page === 'accueil' && !champ.value) rendRangees();
    return;
  }

  const fiche = cible('[data-fiche]');
  if (fiche) return versFiche(fiche.dataset.fiche);

  const fleche = cible('[data-defile]');
  if (fleche) {
    const rail = fleche.parentElement.querySelector('.rail');
    rail.scrollBy({ left: Number(fleche.dataset.defile) * rail.clientWidth * 0.8, behavior: 'smooth' });
    return;
  }

  const tag = cible('[data-tag]');
  if (tag) {
    const t = tag.dataset.tag;
    const tags = vue.tags.includes(t) ? vue.tags.filter((x) => x !== t) : [...vue.tags, t];
    vue = { page: tags.length ? 'rubrique' : 'recherche', tags };
    vueHash = tags.length ? `#/t/${tags.map(encodeURIComponent).join('+')}` : '#/recherche';
    history.replaceState(null, '', vueHash);
    const { scrollLeft } = $('tags');
    rend();
    $('tags').scrollLeft = scrollLeft;
    $('tags').querySelector(`[data-tag="${t}"]`)?.focus({ focusVisible: false });
    return;
  }

  // rappuyer sur la rubrique ouverte ramène en haut
  if (cible('[data-nav], .marque') && !champ.value) scrollTo({ top: 0, behavior: 'smooth' });
  if (cible('.marque, [data-nav=""]') && champ.value) {
    fermeRecherche();
    rend();
  }
});

/** Aux flèches du clavier, on se déplace dans les rangées comme avec une télécommande. */
function deplace(touche) {
  const ici = document.activeElement?.closest?.('.vignette');
  if (!ici) return false;
  const boites = [...(ici.closest('dialog') ?? document).querySelectorAll('.vignette')].filter((v) => v.offsetParent);
  const a = ici.getBoundingClientRect();
  const x = a.left + a.width / 2;
  const rail = ici.closest('.rail');
  let mieux = null;
  let score = Infinity;
  for (const v of boites) {
    if (v === ici) continue;
    const b = v.getBoundingClientRect();
    const dx = b.left + b.width / 2 - x;
    const dy = b.top - a.top;
    const memeLigne = Math.abs(dy) < 5 && v.closest('.rail') === rail;
    const ok = { ArrowRight: memeLigne && dx > 5, ArrowLeft: memeLigne && dx < -5, ArrowDown: dy > 5, ArrowUp: dy < -5 }[touche];
    const s = Math.abs(dx) + Math.abs(dy) * 20;
    if (ok && s < score) [mieux, score] = [v, s];
  }
  if (!mieux) return false;
  mieux.focus({ preventScroll: true, focusVisible: true });
  mieux.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
  return true;
}

document.addEventListener('keydown', (e) => {
  if (e.target === champ) {
    if (e.key === 'Escape') $('efface').click();
    return;
  }
  if (e.key === '/' && !document.querySelector('dialog[open]')) {
    e.preventDefault();
    ouvreRecherche();
  } else if (e.key === 'Escape') fermeApercu();
  else if (e.key.startsWith('Arrow') && deplace(e.key)) e.preventDefault();
});

addEventListener('scroll', () => $('barre').classList.toggle('pleine', scrollY > 20), { passive: true });
addEventListener('resize', () => document.querySelectorAll('.rail').forEach(accordeFleches));
addEventListener('hashchange', suitAdresse);
$('revoir').addEventListener('click', rejoueIntro);

brancheFiche(apresFiche);
brancheApercu();
demarreUne();
if (location.hash.startsWith('#/p/')) rend(); // l'accueil est prêt derrière la fiche
suitAdresse();
joueIntro();
