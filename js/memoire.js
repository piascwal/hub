/* Ce que le hub retient sur l'appareil : « Ma liste » et les derniers projets lancés. */

const CLES = { liste: 'mathub:liste', recents: 'mathub:recents' };
const MAX_RECENTS = 12;

function lit(cle) {
  try {
    const v = JSON.parse(localStorage.getItem(cle) ?? '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function ecrit(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
  } catch {
    /* stockage plein ou bloqué : on continue sans retenir */
  }
}

export const liste = () => lit(CLES.liste);
export const recents = () => lit(CLES.recents);
export const dansListe = (slug) => liste().includes(slug);

/** Ajoute ou retire un projet de « Ma liste » ; renvoie true s'il y est désormais. */
export function basculeListe(slug) {
  const l = liste();
  const present = l.includes(slug);
  ecrit(CLES.liste, present ? l.filter((s) => s !== slug) : [slug, ...l]);
  return !present;
}

export function noteLancement(slug) {
  ecrit(CLES.recents, [slug, ...recents().filter((s) => s !== slug)].slice(0, MAX_RECENTS));
}
