/* La fiche d'un projet : la séquence de jeu, tout ce qu'il faut savoir, et des projets proches. */
import { proches } from './catalogue.js';
import { arreteClip, lanceClip } from './clip.js';
import { boutonJouer, boutonListe, echap, infos, titre, vignette } from './gabarits.js';
import { PARTAGE } from './icones.js';

const dlg = document.getElementById('fiche');
let video = null;
let courant = null;

const adresse = (p) => (p.externe ? p.url.replace(/^https:\/\//, '').replace(/\/$/, '') : p.url);

function faits(p) {
  return [
    ['Joueurs', p.joueurs],
    ['Commandes', p.commandes],
    ['Appareils', p.appareils],
    ['Adresse', adresse(p)],
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${echap(v)}</dd></div>`)
    .join('');
}

export function ouvreFiche(p) {
  arreteClip(video);
  courant = p;
  dlg.style.setProperty('--c', p.couleur);
  const partage = navigator.share
    ? `<button type="button" class="btn btn-verre btn-rond" data-partage aria-label="Partager" title="Partager">${PARTAGE}</button>`
    : '';
  dlg.innerHTML = `
    <article class="fiche-carte" tabindex="-1">
      <button type="button" class="rond fiche-ferme" data-ferme aria-label="Fermer">✕</button>
      <div class="fiche-media">
        <img src="${p.media('jeu.webp')}" alt="">
        <div class="fiche-tete">${titre(p, 'h2', 'ficheTitre')}</div>
      </div>
      <div class="fiche-corps">
        <div class="actions">${boutonJouer(p)}${boutonListe(p)}${partage}</div>
        <p class="etat" role="status"></p>
        <div class="fiche-cols">
          <div>
            <p class="infos">${infos(p)}</p>
            <p class="fiche-desc">${echap(p.desc)}</p>
          </div>
          <dl class="faits">${faits(p)}</dl>
        </div>
        <h3>Dans le même esprit</h3>
        <div class="proches">${proches(p).map(vignette).join('')}</div>
      </div>
    </article>
    <div class="fiche-pied">${boutonJouer(p)}${boutonListe(p)}${partage}</div>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  document.body.classList.add('fige');
  dlg.querySelector('.fiche-carte').focus();
  video = lanceClip(dlg.querySelector('.fiche-media'), p, { delai: 350 });
  void verifie(p);
}

export function fermeFiche() {
  if (dlg.open) dlg.close();
}

/** Appelle `surFermeture` quand la fiche se ferme : bouton, touche Échap, clic à côté ou retour. */
export function brancheFiche(surFermeture) {
  dlg.addEventListener('close', () => {
    arreteClip(video);
    video = null;
    courant = null;
    dlg.innerHTML = '';
    document.body.classList.remove('fige');
    surFermeture();
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-ferme]')) fermeFiche();
    else if (e.target.closest('[data-partage]') && courant) {
      navigator.share({ title: courant.nom, text: courant.desc, url: new URL(courant.url, location.href).href }).catch(() => {});
    }
  });
}

/* Peut-on jouer ? On tente de joindre l'adresse. Une réponse, même opaque, veut dire que le site
   répond ; une erreur réseau veut dire qu'il est injoignable, ou que l'appareil n'a pas de connexion. */
async function verifie(p) {
  const dit = (classe, texte) => {
    const etat = dlg.querySelector('.etat');
    if (courant !== p || !etat) return;
    etat.className = `etat ${classe}`;
    etat.textContent = texte;
  };
  if (!navigator.onLine) return dit('hors', 'Tu es hors ligne : il se lancera dès que la connexion revient.');
  try {
    await fetch(p.url, { mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(6000) });
    dit('ok', p.estJeu ? 'En ligne, prêt à jouer' : 'En ligne');
  } catch {
    dit('hors', 'Injoignable pour l’instant, réessaie dans un moment.');
  }
}
