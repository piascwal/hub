/* Les données du hub : c'est le seul fichier à modifier pour ajouter un projet.
   1. une entrée dans PROJETS ;
   2. ses infos dans FICHES (joueurs, commandes, appareils, couleur) ;
   3. ses médias dans medias/<nom en minuscules-avec-tirets>/ :
      vignette.webp (640 × 360), jeu.webp (1280 × 720), clip.mp4 (séquence de jeu muette),
      et logo.webp (fond transparent) avec « logo: true » dans FICHES si le jeu a son propre logo. */

export const PROJETS = [

  { nom: 'Zikof', url: 'https://piascwal.github.io/zikof/',
    tags: ['musique', 'outil'],
    mots: 'guitare ukulélé accords triades gammes jam rythmiques tablature accordeur métronome théorie ampli musicien',
    desc: "Un ampli à lampes dans la poche pour apprendre la guitare et le ukulélé : gratte les cordes au doigt sur un manche en bois, trouve accords et gammes, puis lance un jam qui joue ta progression en boucle. Avec accordeur, métronome, tablature et théorie." },

  { nom: 'Neon Ascension', url: 'https://piascwal.github.io/Stacker/',
    tags: ['jeu'],
    mots: 'stacker arcade blocs empilement tour altitude',
    desc: "Jeu d'empilement rétro-futuriste : coupez le câble au bon moment pour aligner les blocs, enchaînez les combos et grimpez le plus haut possible." },

  { nom: 'Galactic Rush', url: 'https://piascwal.github.io/galacticrush/',
    tags: ['jeu'],
    mots: 'espace idle clicker incrémental planètes',
    desc: "Jeu de gestion spatiale idle/clicker : développez des colonies planétaires et récoltez de l'énergie." },

  { nom: 'Ya', url: 'https://piascwal.github.io/ya/',
    tags: ['jeu'],
    mots: 'soirée société amis table téléphone manches wifi bots réflexes',
    desc: "Jeu de réflexes et de gestes autour d'une table : la balle tourne, joue ton coup à temps et du bon côté, sinon tu sautes. Entre amis en Wi-Fi, à plusieurs sur un seul téléphone, ou seul contre des bots." },

  { nom: 'Multi Fusion', url: 'https://piascwal.github.io/multix/',
    tags: ['jeu', 'enfants'],
    mots: 'multiplication tables maths école calcul mental révisions',
    desc: "Jeu web d'entraînement aux tables de multiplication, avec plusieurs modes de jeu, des badges et des classements locaux." },

  { nom: 'Vroom', url: 'https://piascwal.github.io/vroom/',
    tags: ['simulateur', 'véhicule'],
    mots: 'moteur voiture auto mécanique pistons cockpit',
    desc: "Simulateur de moteur avec une interface de cockpit interactive pour explorer son fonctionnement." },

  { nom: 'Vehicle Dashboard', url: 'https://piascwal.github.io/vehicle-dashboard/',
    tags: ['simulateur', 'véhicule', 'jeu'],
    mots: 'avion chasse cockpit pilote vol tableau de bord',
    desc: "Simulateur de cockpit d'avion de chasse : commandes tactiles, gestion des systèmes (carburant, armement, moteur) et combat arcade." },

  { nom: 'Simularium', url: 'https://piascwal.github.io/simularium/',
    tags: ['simulateur'],
    mots: 'agents émergence essaim boids comportement collectif',
    desc: "Simulation interactive de comportements collectifs d'agents simples suivant des règles locales." },

  { nom: 'EV Saving', url: 'https://piascwal.github.io/ev-saving/',
    tags: ['outil', 'véhicule'],
    mots: 'voiture auto électrique thermique essence économies consommation trajet gps compteur tableau de bord cadran co2 tarifs recharge',
    desc: "Un tableau de bord à l'ancienne qui compte, euro après euro, ce qu'un trajet en électrique fait économiser face à une voiture thermique. Distance et vitesse viennent du GPS ; véhicules et tarifs se règlent. À consulter côté passager ou à l'arrêt." },

  { nom: 'Valise', url: 'https://piascwal.github.io/valise/',
    tags: ['outil'],
    mots: 'voyage bagage vacances checklist partir préparer',
    desc: "Générateur de checklist de bagages qui produit une liste personnalisée selon les caractéristiques du voyage." },

  { nom: 'Carte au trésor', url: 'https://piascwal.github.io/carte-tresor/',
    tags: ['outil', 'enfants'],
    mots: 'pirate imprimer dessiner aventure chasse au trésor',
    desc: "Outil interactif pour concevoir des cartes au trésor personnalisées, à exporter et imprimer." },

  { nom: 'Boîte à rythme', url: 'poc/boite-a-rythme.html',
    tags: ['poc', 'musique', 'audio'],
    mots: 'drum machine séquenceur percussions batterie 808 tempo beat',
    desc: "Séquenceur 16 pas et pads de batterie, entièrement synthétisés en Web Audio : pas un seul fichier son." },

  { nom: 'Harmonic Pad', url: 'poc/harmonic-pad.html',
    tags: ['poc', 'musique', 'audio'],
    mots: 'synthé synthétiseur gammes pentatonique notes accords toucher',
    desc: "Pad musical en Web Audio : chaque doigt déclenche une voix, quantisée sur une gamme pour rester harmonique, avec sa propre couleur." },

  { nom: 'Tissu WebGPU', url: 'poc/tissu-webgpu.html',
    tags: ['poc', 'simulateur', '3d'],
    mots: 'gpu shader physique simulation étoffe drap textile compute',
    desc: "Simulation masse-ressort calculée sur le GPU par compute shader : attrapez le tissu et tirez, ou plaquez-y une photo." },

  // Passé de POC à vrai projet : il vit dans son propre repo (piascwal/face-off),
  // en TypeScript et avec ses tests. Le prototype d'origine reste jouable,
  // gelé, à poc/hockey-arcade.html.
  { nom: 'Face-Off', url: 'https://piascwal.github.io/face-off/',
    tags: ['jeu', 'sport'],
    mots: 'hockey glace palet crosse arcade sport pixel art rétro téléphone paysage ordinateur cpu gardien but',
    desc: "Hockey arcade en pixel art, vous contre l'ordinateur : joystick à gauche, tir chargé et mises en échec à droite, trois niveaux et prolongation en but en or. À jouer en paysage sur téléphone." },

  // Passé de POC à vrai projet : il vit dans son propre repo (piascwal/bandeja),
  // en TypeScript et avec ses tests. Le prototype d'origine reste jouable,
  // gelé, à /bandeja/reference/poc-2026-10.html.
  { nom: 'Bandeja', url: 'https://piascwal.github.io/bandeja/',
    tags: ['jeu', 'sport'],
    mots: 'padel paddle tennis raquette pala vitre plexiglas grillage double arcade sport pixel art rétro téléphone paysage ordinateur cpu smash víbora vibora lob coupé service',
    desc: "Padel arcade en pixel art, vu de côté comme Face-Off : en double avec un partenaire CPU contre deux CPU. Frappe, lobe, coupé, smash, víbora, bandeja, jeu contre les vitres et service à la jauge. À jouer en paysage sur téléphone." },

  // Passé de POC à vrai projet : il vit dans son propre repo (piascwal/falot),
  // en TypeScript et avec ses tests. Le prototype d'origine reste jouable,
  // gelé, à /falot/reference/poc-2026-09.html.
  { nom: 'Lux & Paranoïa', url: 'https://piascwal.github.io/falot/',
    tags: ['jeu'],
    mots: 'lumière ombre aventure exploration donjon procédural escorte caillou furtif regard émotions graine seed canvas',
    desc: "Aventure procédurale dans le noir : escortez des âmes jusqu'au portail sans croiser les regards rouges. Un seul bouton, un caillou — et chaque forme lui apprend à faire un peu plus." },

  { nom: 'Depix', url: 'https://piascwal.github.io/pix-pixelart/',
    tags: ['outil', 'image'],
    mots: 'pixel art ia intelligence artificielle sprite grille palette convertir image png rétro dessin retouche',
    desc: "Transforme le faux pixel art généré par IA en vrai pixel art : grille détectée, une case = un pixel, palette limitée, retouches et export PNG. Tout reste dans le navigateur." },

  // Vit dans son propre repo (piascwal/dkk-rock), en TypeScript et avec ses tests ;
  // le multijoueur passe par lan-kit, comme Face-Off et Bandeja.
  { nom: 'DKK : Rock Never Dies', url: 'https://piascwal.github.io/dkk-rock/',
    tags: ['jeu', 'musique'],
    mots: 'broforce plateforme tir destruction rock groupe guitare batterie basse chant kiwi yéti dj techno autotune multijoueur coop amis wifi pixel art téléphone paysage',
    desc: "Plateforme et tir où tout se détruit, à la Broforce : les DKK, groupe de rock du collège, se reforment pour débrancher DJ Boucle. Cinq héros, armes à ramasser, yétis fans de techno minimale, et jusqu'à 4 joueurs. À jouer en paysage sur téléphone." },

  // Les quatre suivants vivent chacun dans leur repo (TypeScript, tests),
  // et partagent leurs personnages via la banque de sprites (piascwal/sprite-bank).
  // « nouveau » les met en avant dans la section Nouveautés de l'accueil.
  { nom: 'Tower Defense Friends', url: 'https://piascwal.github.io/twr-dfs-friend/', nouveau: true,
    tags: ['jeu'],
    mots: 'tower defense td moba stratégie héros citadelle tours vagues dragon base bâtiments isométrique arène solo ia wifi multijoueur hors ligne amis',
    desc: "Bataille de héros entre tower defense et MOBA : mène ton héros, fais grandir ta citadelle, chasse le dragon et envoie tes gardes sur trois avenues. La dernière citadelle debout gagne, en solo contre l'IA ou entre amis en Wi-Fi." },

  { nom: 'Agile Inferno', url: 'https://piascwal.github.io/agile-inferno/', nouveau: true,
    tags: ['jeu', 'simulateur'],
    mots: 'travail équipe management scrum développeurs bureau humour satire enfer ascenseur tech lead décisions chlack mise en prod entreprise',
    desc: "BigCorp est l'enfer, littéralement. Descends neuf étages en ascenseur : à chacun sa journée de bureau, ses dossiers à trancher contre la montre, sa messagerie qui déborde et sa mise en prod à quitte ou double." },

  { nom: 'Fighting Friends', url: 'https://piascwal.github.io/fighting-friends/', nouveau: true,
    tags: ['jeu'],
    mots: 'combat baston versus vs arcade 2d coups spéciaux combos super jauge joystick boutons multijoueur deux joueurs wifi amis pixel art téléphone ordinateur',
    desc: "Jeu de combat d'arcade 2D, sur téléphone ou ordinateur : joystick et quatre boutons, spéciaux en quart de cercle, combos, super à la jauge, mode arcade et duel à deux sur le même Wi-Fi." },

  { nom: 'Friend Toss', url: 'https://piascwal.github.io/friend-toss/', nouveau: true,
    tags: ['jeu'],
    mots: 'canon lancer catapulte physique structures destruction relous pouvoirs amis cages étoiles niveaux mondes boss pixel art téléphone paysage',
    desc: "Jeu de lancer en pixel art : un canon envoie tes potes sur les structures où se cachent les relous. Chaque ami a son pouvoir à déclencher en vol, et ceux qu'on libère des cages rejoignent la bande." },

  { nom: 'Foot Friends', url: 'https://piascwal.github.io/foot-friends/', nouveau: true,
    tags: ['jeu', 'sport'],
    mots: 'football foot soccer ballon but tête volée un contre un 1v1 cpu multijoueur deux joueurs wifi amis pixel art téléphone fighting friends',
    desc: "Foot en un contre un avec les personnages de Fighting Friends : tête, volée, coup de poing qui sonne l'adversaire. Contre l'ordinateur ou à deux en Wi-Fi, matchs de 90 secondes et but en or." },

  // Combat de plateformes entre potes : on fait monter les pourcents pour
  // éjecter l'adversaire, jusqu'à 4 joueurs (IA ou humains). Personnages
  // venus de la banque de sprites, comme Fighting Friends.
  { nom: 'Smash Friends', url: 'https://piascwal.github.io/smash-friends/', nouveau: true,
    tags: ['jeu'],
    mots: 'plateforme combat baston smash pourcents éjection éjecter bouclier objets multijoueur 4 joueurs équipes ia manette tactile téléphone paysage pixel art',
    desc: "Combat de plateformes entre potes : on ne vide pas une barre de vie, on fait monter les pourcents pour éjecter l'adversaire d'un smash bien placé. Jusqu'à 4 joueurs, contre des IA ou entre amis." },

  // Artillerie au tour par tour entre potes (repo piascwal/wrm-friends),
  // armes et personnages venus de la banque de sprites.
  { nom: 'Boum Friends', url: 'https://piascwal.github.io/wrm-friends/', nouveau: true,
    tags: ['jeu'],
    mots: 'artillerie tour par tour équipes île destructible explosions armes grenades vent bazooka caisses mort subite ia multijoueur même appareil wifi amis manette pixel art téléphone',
    desc: "Jeu d'artillerie au tour par tour entre amis : des équipes de potes en pixel art s'affrontent sur une île générée au hasard et entièrement destructible, avec un arsenal farfelu. Contre l'ordinateur, à plusieurs sur le même appareil ou en Wi-Fi." },

  // Jeu de skate 2D en pixel art (repo skate-aventure, renommé Skate and Son
  // dans le jeu ; l'adresse en ligne garde l'ancien nom).
  { nom: 'Skate and Son', url: 'https://piascwal.github.io/skate-aventure/', nouveau: true,
    tags: ['jeu', 'sport'],
    mots: 'skate skateboard planche rampe pentes boucles tremplins flip grab manual combo trick figures histoire fise marseille barcelone venice san francisco plateforme pixel art wifi multijoueur clavier manette tactile',
    desc: "Jeu de skate 2D en pixel art : pentes, boucles et tremplins, flips et grabs, combos au manual. Une histoire entre les niveaux, de Marseille à San Francisco, et jusqu'à plusieurs sur le même Wi-Fi." },

  { nom: 'Ardoise Hockey', url: 'https://piascwal.github.io/hockey-strat/', nouveau: true,
    tags: ['jeu', 'sport', 'enfants'],
    mots: 'hockey stratégie tactique ardoise coach entraîneur u9 u11 ffhg quiz palet glace dribble feinte passe avant-match pédagogie',
    desc: "Ardoise tactique pour coacher les U9 / U11 : on place les joueurs, on dessine les déplacements étape par étape et on rejoue la stratégie comme une vidéo. Avec quiz visuels, actions à jouer et fiche d'avant-match." },

];

/** Les rangées de l'accueil, dans l'ordre ; une rangée montre les projets qui portent son tag. */
export const CATEGORIES = [
  { tag: 'jeu', nom: 'Jeux' },
  { tag: 'sport', nom: 'Sport' },
  { tag: 'simulateur', nom: 'Simulateurs' },
  { tag: 'musique', nom: 'Musique' },
  { tag: 'enfants', nom: 'Pour les enfants' },
  { tag: 'véhicule', nom: 'À emmener dans la voiture' },
  { tag: 'outil', nom: 'Outils du quotidien' },
  { tag: 'poc', nom: 'Labo' },
];

/** Infos de la fiche : joueurs, commandes, appareils, couleur d'ambiance, logo du jeu.
    `cadre` : où regarder dans la séquence quand l'écran est étroit (0 % à gauche, 100 % à droite). */
export const FICHES = {
  'Zikof': { couleur: '#ff4b2e', logo: true },
  'Neon Ascension': {
    joueurs: '1 joueur',
    commandes: 'Clic ou tactile',
    appareils: 'Ordinateur, téléphone',
    couleur: '#e879f9',
    logo: true,
  },
  'Galactic Rush': {
    joueurs: '1 joueur',
    commandes: 'Souris, tactile',
    appareils: 'Ordinateur, téléphone',
    couleur: '#818cf8',
  },
  'Ya': {
    joueurs: '1 à 20 · Wi-Fi ou bots',
    commandes: 'Tactile, clavier',
    appareils: 'Téléphone, tablette, ordinateur',
    couleur: '#fdc91a',
    logo: true,
  },
  'Agile Inferno': {
    joueurs: '1 joueur',
    commandes: 'Souris, tactile, clavier',
    appareils: 'Ordinateur, téléphone',
    couleur: '#ff4a1c',
    logo: true,
  },
  'Multi Fusion': {
    joueurs: '1 à 2 joueurs',
    commandes: 'Souris, tactile',
    appareils: 'Ordinateur, téléphone',
    couleur: '#fde047',
    logo: true,
  },
  'Vroom': { couleur: '#fb923c' },
  'Vehicle Dashboard': { couleur: '#f59e6b' },
  'Simularium': { couleur: '#2dd4bf' },
  'EV Saving': { couleur: '#2fa57f' },
  'Valise': { couleur: '#f472a6' },
  'Carte au trésor': { couleur: '#e0a458' },
  'Boîte à rythme': { couleur: '#38bdf8' },
  'Harmonic Pad': { couleur: '#c084fc' },
  'Tissu WebGPU': { couleur: '#93c5fd' },
  'Face-Off': {
    joueurs: '1 contre l’ordinateur · Wi-Fi',
    commandes: 'Clavier, tactile, manette',
    appareils: 'Ordinateur, téléphone en paysage',
    couleur: '#22d3ee',
    logo: true,
  },
  'Bandeja': {
    joueurs: '1 à 4 · Wi-Fi',
    commandes: 'Clavier, tactile',
    appareils: 'Ordinateur, téléphone en paysage',
    couleur: '#a3e635',
    logo: true,
  },
  'Lux & Paranoïa': {
    joueurs: '1 joueur',
    commandes: 'Clavier, tactile (un bouton)',
    appareils: 'Ordinateur, téléphone',
    couleur: '#a78bfa',
    logo: true,
  },
  'Depix': { couleur: '#ec4899' },
  'DKK : Rock Never Dies': {
    joueurs: '1 à 4 · coop',
    commandes: 'Clavier, manette, tactile',
    appareils: 'Ordinateur, téléphone en paysage',
    couleur: '#e11d48',
    logo: true,
  },
  'Tower Defense Friends': {
    cadre: '45%',
    joueurs: '1 à 4 · IA ou Wi-Fi',
    commandes: 'Tactile, souris et clavier',
    appareils: 'Ordinateur, téléphone en paysage',
    couleur: '#d9a441',
    logo: true,
  },
  'Fighting Friends': {
    cadre: '45%',
    joueurs: '1 à 2 · Wi-Fi',
    commandes: 'Clavier, tactile, manette',
    appareils: 'Ordinateur, téléphone',
    couleur: '#f97316',
    logo: true,
  },
  'Friend Toss': {
    cadre: '55%',
    joueurs: '1 joueur',
    commandes: 'Souris, tactile',
    appareils: 'Ordinateur, téléphone en paysage',
    couleur: '#fbbf24',
    logo: true,
  },
  'Foot Friends': {
    cadre: '25%',
    joueurs: '1 · 2 en Wi-Fi',
    commandes: 'Clavier, tactile, manette',
    appareils: 'Ordinateur, téléphone en paysage',
    couleur: '#34d399',
    logo: true,
  },
  'Smash Friends': {
    cadre: '42%',
    joueurs: '1 à 4 · IA ou amis',
    commandes: 'Clavier, manette, tactile',
    appareils: 'Ordinateur, tablette, téléphone',
    couleur: '#ef4444',
    logo: true,
  },
  'Boum Friends': {
    cadre: '72%',
    joueurs: '1 à 4 · IA ou amis',
    commandes: 'Clavier, manette, tactile',
    appareils: 'Ordinateur, téléphone',
    couleur: '#f43f5e',
    logo: true,
  },
  'Skate and Son': {
    cadre: '42%',
    joueurs: '1 · Wi-Fi en fantômes',
    commandes: 'Clavier, manette, tactile',
    appareils: 'Ordinateur, tablette, téléphone',
    couleur: '#38bdf8',
    logo: true,
  },
  'Ardoise Hockey': {
    joueurs: 'Outil d’entraînement',
    commandes: 'Tactile, souris',
    appareils: 'Téléphone, tablette, ordinateur',
    couleur: '#60a5fa',
  },
};
