/* L'animation de lancement : le déroulé est en CSS (fin de styles.css), ici on la termine, on la passe
   au toucher, et on joue son « pop-toum » si le navigateur autorise déjà le son. */

const PLONGEON = 2550; // ms : le logo est complet, on plonge dans l'aubergine
const OUVERTURE = 460; // ms après le plongeon : l'écran est couvert, il s'ouvre sur l'accueil
const FIN = 560;

const racine = document.documentElement;
const el = document.getElementById('intro');

/** Un coup de grosse caisse douce : une note qui plonge vite. */
function coup(ctx, sortie, quand, haut, bas, duree, volume) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.frequency.setValueAtTime(haut, quand);
  o.frequency.exponentialRampToValueAtTime(bas, quand + duree * 0.35);
  g.gain.setValueAtTime(0.0001, quand);
  g.gain.exponentialRampToValueAtTime(volume, quand + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, quand + duree);
  o.connect(g).connect(sortie);
  o.start(quand);
  o.stop(quand + duree);
}

/** Une note pincée, qui résonne sous l'arrivée des lettres. */
function note(ctx, sortie, quand, frequence, duree, volume) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'triangle';
  o.frequency.value = frequence;
  g.gain.setValueAtTime(0.0001, quand);
  g.gain.exponentialRampToValueAtTime(volume, quand + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, quand + duree);
  o.connect(g).connect(sortie);
  o.start(quand);
  o.stop(quand + duree);
}

function sonne() {
  try {
    const ctx = new AudioContext();
    // sans geste préalable, la plupart des navigateurs refusent le son : l'animation reste muette
    if (ctx.state !== 'running') {
      void ctx.close();
      return null;
    }
    const sortie = ctx.createGain();
    sortie.gain.value = 0.5;
    sortie.connect(ctx.destination);
    const t = ctx.currentTime + 0.02;
    coup(ctx, sortie, t + 0.42, 210, 70, 0.32, 0.6);
    coup(ctx, sortie, t + 1.02, 150, 46, 0.9, 1);
    [146.83, 220, 293.66, 369.99].forEach((f, i) => note(ctx, sortie, t + 1.04 + i * 0.012, f, 1.5, 0.16));
    [587.33, 739.99, 880].forEach((f, i) => note(ctx, sortie, t + 1.62 + i * 0.09, f, 0.9, 0.07));
    return ctx;
  } catch {
    return null;
  }
}

/** Joue l'animation et prévient `surOuverture` quand l'accueil commence à apparaître. */
export function joueIntro(surOuverture = () => {}) {
  if (!racine.classList.contains('avec-intro')) return surOuverture();
  try {
    sessionStorage.setItem('mathub:intro', '1');
  } catch {
    /* stockage bloqué : elle rejouera à la prochaine visite */
  }
  el.className = 'intro';
  const son = sonne();
  const minuteurs = [];
  let ouverte = false;
  const plus = (ms, f) => minuteurs.push(setTimeout(f, ms));

  const ouvre = () => {
    if (ouverte) return;
    ouverte = true;
    minuteurs.forEach(clearTimeout);
    el.classList.add('ouvre');
    surOuverture();
    setTimeout(() => {
      racine.classList.remove('avec-intro');
      el.className = 'intro';
      el.onclick = null;
      removeEventListener('keydown', ouvre);
      setTimeout(() => void son?.close(), 1500);
    }, FIN);
  };

  plus(PLONGEON, () => {
    // le disque part du milieu du corps de l'aubergine, où qu'elle soit à l'écran
    const r = el.querySelector('.aub-corps').getBoundingClientRect();
    el.style.setProperty('--x', `${r.left + r.width / 2}px`);
    el.style.setProperty('--y', `${r.top + r.height * 0.6}px`);
    el.classList.add('plonge');
  });
  plus(PLONGEON + OUVERTURE + 80, ouvre);
  el.onclick = ouvre;
  addEventListener('keydown', ouvre);
}

/** Relance l'animation à la demande. Après un geste, elle a son « pop-toum ». */
export function rejoueIntro() {
  racine.classList.add('avec-intro');
  joueIntro();
}
