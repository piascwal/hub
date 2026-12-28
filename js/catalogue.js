/* Les projets prêts à afficher : données + fiche, recherche, projets proches. */
import { CATEGORIES, FICHES, PROJETS } from './donnees.js';

export { CATEGORIES };

export const simplifie = (t) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const slugDe = (nom) => simplifie(nom).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const projets = PROJETS.map((p) => {
  const slug = slugDe(p.nom);
  return {
    ...p,
    ...FICHES[p.nom],
    slug,
    media: (fichier) => `medias/${slug}/${fichier}`,
    externe: p.url.startsWith('http'),
    estJeu: p.tags.includes('jeu'),
    index: simplifie([p.nom, p.desc, p.tags.join(' '), p.mots ?? ''].join(' ')),
  };
});

export const parSlug = (slug) => projets.find((p) => p.slug === slug);
export const avecTag = (tag) => projets.filter((p) => p.tags.includes(tag));
export const nouveautes = projets.filter((p) => p.nouveau);

/** Tous les tags, du plus porté au moins porté. */
export const tousLesTags = [...new Set(projets.flatMap((p) => p.tags))]
  .sort((a, b) => avecTag(b).length - avecTag(a).length || a.localeCompare(b));

/** Projets qui portent tous les tags et contiennent tous les mots. */
export function cherche(tags, requete) {
  const mots = simplifie(requete.trim()).split(/\s+/).filter(Boolean);
  return projets.filter((p) => tags.every((t) => p.tags.includes(t)) && mots.every((m) => p.index.includes(m)));
}

/** Les projets qui ressemblent le plus à celui-ci : ceux qui partagent le plus de tags. */
export function proches(projet, nombre = 6) {
  const communs = (p) => p.tags.filter((t) => projet.tags.includes(t)).length + (p.nouveau ? 0.5 : 0);
  return projets
    .filter((p) => p !== projet && p.tags.some((t) => projet.tags.includes(t)))
    .sort((a, b) => communs(b) - communs(a))
    .slice(0, nombre);
}
