/* Les séquences de jeu : une vidéo muette posée sur l'image du projet, qui apparaît quand elle est prête. */

const calme = matchMedia('(prefers-reduced-motion: reduce)');

/** Faux si l'appareil demande moins de mouvement ou économise ses données : on garde alors l'image. */
export const clipsPermis = () => !calme.matches && !navigator.connection?.saveData;

/**
 * Lance la séquence de `projet` par-dessus l'image de `cadre`.
 * Renvoie la vidéo, ou null si les séquences ne sont pas permises.
 */
export function lanceClip(cadre, projet, { boucle = true, delai = 0 } = {}) {
  if (!clipsPermis()) return null;
  const v = document.createElement('video');
  v.muted = true;
  v.playsInline = true;
  v.loop = boucle;
  v.disablePictureInPicture = true;
  v.setAttribute('aria-hidden', 'true');
  v.addEventListener('playing', () => v.classList.add('lance'), { once: true });
  cadre.querySelector('img').after(v);
  setTimeout(() => {
    if (!v.isConnected) return;
    v.src = projet.media('clip.mp4');
    // lecture refusée (économie d'énergie…) : l'image reste en place
    v.play().catch(() => {});
  }, delai);
  return v;
}

/** Arrête la vidéo et rend tout de suite sa mémoire et sa connexion. */
export function arreteClip(v) {
  if (!v) return;
  v.pause();
  v.removeAttribute('src');
  v.load();
  v.remove();
}
