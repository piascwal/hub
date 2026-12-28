/* Pictogrammes de l'interface (24 × 24, tracés à la couleur du texte). */
const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;

export const JOUER = svg('<path class="plein" d="M7 4.6c0-1 1-1.6 1.9-1.1l11.6 6.9c.9.5.9 1.8 0 2.3L8.9 19.6C8 20.1 7 19.5 7 18.5Z"/>');
export const PLUS = svg('<path d="M12 5v14M5 12h14"/>');
export const COCHE = svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>');
export const INFOS = svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>');
export const BAS = svg('<path d="m6 9.5 6 6 6-6"/>');
export const PARTAGE = svg('<path d="M12 15V4M8 7.5 12 3.5l4 4M6 12v7.5h12V12"/>');
export const GAUCHE = svg('<path d="m15 5-7 7 7 7"/>');
export const DROITE = svg('<path d="m9 5 7 7-7 7"/>');
