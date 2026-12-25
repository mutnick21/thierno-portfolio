/* Les neuf projets, dans l'ordre de la maquette. Textes repris tels quels.

   liens : un bouton n'apparaît que si son adresse est renseignée. Les vidéos
   et les rapports manquent encore ; il suffit d'ajouter par exemple
   video: '/videos/sd-wan.mp4' ou rapport: '/rapports/sd-wan.pdf'.

   schema : le dessin du panneau, en coordonnées 1000 × 440. Voir
   src/components/ProjetSchema.astro. */
import type { Couleur } from './site';

/* --- types du schéma --- */
export type Trait = { d: string; w: number; flux?: boolean; pointille?: string };
type Base = { x: number; y: number; texte?: string[] };
export type Noeud =
  | (Base & { type: 'boite'; l: string; h: string; fs: string; clair?: boolean; gras?: boolean })
  | (Base & { type: 'rond'; l: string; fs: string; clair?: boolean })
  | (Base & { type: 'pastille' })
  | (Base & { type: 'brique'; cote: 'g' | 'd' })
  | (Base & { type: 'anneau'; l: string; opacite: number });

export type Schema =
  | { type: 'reseau'; label: string; traits: Trait[]; noeuds: Noeud[] }
  | { type: 'barres'; barres: { texte: string; hauteur: string; couleur: Couleur }[] }
  | { type: 'icone' };

export type Projet = {
  id: string;
  titre: string;
  categorie: string;  // sous le titre
  outil: string;      // à droite de la ligne
  couleur: Couleur;
  icone: string;      // contenu SVG, viewBox 0 0 56 56
  phrase: string;
  schema: Schema;
  /* explication : la page animée du projet · rapport : le PDF dans public/rapports/ */
  liens: { explication?: string; video?: string; rapport?: string; site?: { href: string; texte: string } };
};

/* tailles récurrentes de la maquette */
const F_PETIT = 'clamp(14px, 1.55cqi, 23px)';
const F_ROND = 'clamp(16px, 2cqi, 30px)';
const ROND = 'clamp(88px, 15cqi, 214px)';
const HAUT = 'clamp(76px, 9cqi, 128px)';
const ROND_IOT = 'clamp(92px, 17cqi, 240px)';

export const projets: Projet[] = [
  {
    id: 'sd-wan', titre: 'SD-WAN Fortinet', categorie: 'Réseaux', outil: 'FortiGate', couleur: 'peche',
    icone: '<path d="M12 28 C16 10 40 10 44 28"/><path d="M12 28 C16 46 40 46 44 28" stroke-dasharray="1 6"/><circle cx="12" cy="28" r="6" class="p"/><circle cx="44" cy="28" r="6" class="p"/>',
    phrase: 'Trois liens, une seule zone SD-WAN.',
    schema: {
      type: 'reseau',
      label: 'Schéma : un FortiGate relie le réseau local à trois liens : Internet direct, un tunnel IPsec vers le routeur R1 et un VRF sur le routeur R2.',
      traits: [
        { d: 'M110 220 H420', w: 5 },
        { d: 'M420 220 C600 220 680 66 860 66', w: 5 },
        { d: 'M420 220 H860', w: 18, flux: true },
        { d: 'M420 220 C600 220 680 374 860 374', w: 5, pointille: '4 14' },
      ],
      noeuds: [
        { type: 'boite', x: 11, y: 50, l: '20%', h: 'clamp(52px, 8cqi, 96px)', fs: F_PETIT, gras: true, texte: ['Réseau', 'local'] },
        { type: 'rond', x: 42, y: 50, l: ROND, fs: F_ROND, texte: ['FortiGate'] },
        { type: 'boite', x: 86, y: 15, l: '24%', h: 'clamp(44px, 6.6cqi, 76px)', fs: F_PETIT, gras: true, texte: ['Internet'] },
        { type: 'boite', x: 86, y: 50, l: '24%', h: 'clamp(44px, 6.6cqi, 76px)', fs: F_PETIT, gras: true, texte: ['R1, IPsec'] },
        { type: 'boite', x: 86, y: 85, l: '24%', h: 'clamp(44px, 6.6cqi, 76px)', fs: F_PETIT, gras: true, texte: ['R2, VRF'] },
      ],
    },
    liens: { video: '/projets/sd-wan/#video', rapport: '/rapports/sd-wan.pdf' },
  },
  {
    id: 'soc-wazuh', titre: 'SOC Wazuh', categorie: 'Cybersécurité', outil: 'SIEM', couleur: 'rose',
    icone: '<path d="M12 12 C26 12 22 28 40 28 M12 28 H40 M12 44 C26 44 22 28 40 28"/><circle cx="12" cy="12" r="4.5" class="p"/><circle cx="12" cy="28" r="4.5" class="p"/><circle cx="12" cy="44" r="4.5" class="p"/><circle cx="41" cy="28" r="8" class="p"/>',
    phrase: 'Les agents surveillent, le manager trie, le tableau de bord alerte.',
    schema: {
      type: 'reseau',
      label: 'Schéma : trois agents envoient leurs alertes au manager, qui alimente le tableau de bord.',
      traits: [
        { d: 'M250 57 C390 57 370 220 480 220', w: 16, flux: true },
        { d: 'M250 220 L480 220', w: 16, flux: true },
        { d: 'M250 383 C390 383 370 220 480 220', w: 16, flux: true },
        { d: 'M560 220 L800 220', w: 16, flux: true },
      ],
      noeuds: [
        { type: 'boite', x: 12.5, y: 13, l: '25%', h: '20%', fs: F_PETIT, texte: ['Agent'] },
        { type: 'boite', x: 12.5, y: 50, l: '25%', h: '20%', fs: F_PETIT, texte: ['Agent'] },
        { type: 'boite', x: 12.5, y: 87, l: '25%', h: '20%', fs: F_PETIT, texte: ['Agent'] },
        { type: 'rond', x: 51, y: 50, l: 'clamp(96px, 15cqi, 200px)', fs: 'clamp(16px, 1.8cqi, 27px)', clair: true, texte: ['Manager'] },
        { type: 'boite', x: 87.5, y: 50, l: '25%', h: HAUT, fs: F_PETIT, texte: ['Tableau', 'de bord'] },
      ],
    },
    liens: {},
  },
  {
    id: 'si-entreprise', titre: 'SI d’entreprise', categorie: 'Linux', outil: 'FreeIPA', couleur: 'turquoise',
    icone: '<path d="M13 13 L43 43 M43 13 L13 43"/><circle cx="28" cy="28" r="8.5" class="p"/><circle cx="13" cy="13" r="4.5" class="p"/><circle cx="43" cy="13" r="4.5" class="p"/><circle cx="13" cy="43" r="4.5" class="p"/><circle cx="43" cy="43" r="4.5" class="p"/>',
    phrase: 'Comptes, groupes, machines et droits se gèrent au même endroit.',
    schema: {
      type: 'reseau',
      label: 'Schéma : FreeIPA au centre, relié aux comptes, aux groupes, aux machines et aux droits.',
      traits: [
        { d: 'M250 66 C400 66 400 220 500 220', w: 16, flux: true },
        { d: 'M750 66 C600 66 600 220 500 220', w: 16, flux: true },
        { d: 'M250 374 C400 374 400 220 500 220', w: 16, flux: true },
        { d: 'M750 374 C600 374 600 220 500 220', w: 16, flux: true },
      ],
      noeuds: [
        { type: 'boite', x: 12.5, y: 15, l: 'clamp(88px, 25%, 340px)', h: 'clamp(68px, 8cqi, 116px)', fs: F_PETIT, texte: ['Comptes'] },
        { type: 'boite', x: 87.5, y: 15, l: 'clamp(88px, 25%, 340px)', h: 'clamp(68px, 8cqi, 116px)', fs: F_PETIT, texte: ['Groupes'] },
        { type: 'boite', x: 12.5, y: 85, l: 'clamp(88px, 25%, 340px)', h: 'clamp(68px, 8cqi, 116px)', fs: F_PETIT, texte: ['Machines'] },
        { type: 'boite', x: 87.5, y: 85, l: 'clamp(88px, 25%, 340px)', h: 'clamp(68px, 8cqi, 116px)', fs: F_PETIT, texte: ['Droits'] },
        { type: 'rond', x: 50, y: 50, l: 'clamp(112px, 18cqi, 250px)', fs: 'clamp(19px, 2.4cqi, 36px)', clair: true, texte: ['FreeIPA'] },
      ],
    },
    liens: {},
  },
  {
    id: 'multi-as', titre: 'Multi-AS en BGP', categorie: 'Réseaux', outil: 'GNS3', couleur: 'peche',
    icone: '<path d="M28 14 L44 41 H12 Z"/><circle cx="28" cy="14" r="6.5" class="p"/><circle cx="44" cy="41" r="6.5" class="p"/><circle cx="12" cy="41" r="6.5" class="p"/>',
    phrase: 'Des systèmes autonomes s’échangent leurs routes.',
    schema: {
      type: 'reseau',
      label: 'Schéma : trois systèmes autonomes reliés deux à deux par des sessions BGP.',
      traits: [
        { d: 'M160 310 C230 150 340 100 500 100', w: 16, flux: true },
        { d: 'M840 310 C770 150 660 100 500 100', w: 16, flux: true },
        { d: 'M160 330 C380 420 620 420 840 330', w: 16, flux: true },
      ],
      noeuds: [
        { type: 'rond', x: 15, y: 70, l: ROND, fs: F_ROND, texte: ['AS 1'] },
        { type: 'rond', x: 50, y: 25, l: ROND, fs: F_ROND, texte: ['AS 2'] },
        { type: 'rond', x: 85, y: 70, l: ROND, fs: F_ROND, texte: ['AS 3'] },
        { type: 'pastille', x: 27, y: 34, texte: ['BGP'] },
        { type: 'pastille', x: 73, y: 34, texte: ['BGP'] },
        { type: 'pastille', x: 50, y: 90, texte: ['BGP'] },
      ],
    },
    liens: {},
  },
  {
    id: 'fortiweb', titre: 'Pare-feu FortiWeb', categorie: 'Stage Sesam', outil: '2024', couleur: 'rose',
    icone: '<path d="M8 28 H48"/><rect x="22" y="8" width="12" height="11" rx="3" class="p"/><rect x="22" y="22.5" width="12" height="11" rx="3" class="p"/><rect x="22" y="37" width="12" height="11" rx="3" class="p"/>',
    phrase: 'Les requêtes suspectes s’arrêtent au mur, les autres passent.',
    schema: {
      type: 'reseau',
      label: 'Schéma : le pare-feu FortiWeb est placé entre Internet et l’application web. Les requêtes suspectes s’arrêtent au mur, les autres passent.',
      traits: [
        { d: 'M200 220 C290 220 300 55 425 55', w: 16 },
        { d: 'M200 220 L800 220', w: 16, flux: true },
        { d: 'M200 220 C290 220 300 385 425 385', w: 16 },
      ],
      noeuds: [
        { type: 'rond', x: 13, y: 50, l: ROND, fs: F_ROND, texte: ['Internet'] },
        ...[12, 37, 63, 88].flatMap((y) => [
          { type: 'brique' as const, x: 50, y, cote: 'g' as const },
          { type: 'brique' as const, x: 50, y, cote: 'd' as const },
        ]),
        { type: 'boite', x: 50, y: 50, l: 'clamp(112px, 19%, 250px)', h: 'clamp(52px, 5.4cqi, 78px)', fs: 'clamp(17px, 2cqi, 30px)', clair: true, gras: true, texte: ['FortiWeb'] },
        { type: 'rond', x: 87, y: 50, l: ROND, fs: F_ROND, clair: true, texte: ['Site web'] },
      ],
    },
    liens: {},
  },
  {
    id: 'hadoop', titre: 'Hadoop et MapReduce', categorie: 'Big Data', outil: 'Java', couleur: 'turquoise',
    icone: '<path stroke-width="3" d="M12 28 L28 13 L44 28 L28 43 Z"/><rect x="6" y="22" width="12" height="12" rx="3" class="p"/><rect x="22.5" y="7.5" width="11" height="11" rx="3" class="p"/><rect x="22.5" y="22.5" width="11" height="11" rx="3" class="p"/><rect x="22.5" y="37.5" width="11" height="11" rx="3" class="p"/><circle cx="44" cy="28" r="6.5" class="p"/>',
    phrase: 'Les données sont découpées, traitées en même temps, puis réunies.',
    schema: {
      type: 'reseau',
      label: 'Schéma : les données sont découpées, traitées en parallèle par les étapes Map, regroupées par les étapes Reduce, puis réunies en un résultat.',
      traits: [
        { d: 'M210 220 C260 220 250 62 300 62', w: 14, flux: true },
        { d: 'M210 220 C260 220 250 220 300 220', w: 14, flux: true },
        { d: 'M210 220 C260 220 250 378 300 378', w: 14, flux: true },
        ...[62, 220, 378].flatMap((a) => [110, 330].map((b) => ({ d: `M460 ${a} C540 ${a} 520 ${b} 590 ${b}`, w: 9 }))),
        { d: 'M740 110 C790 110 770 220 830 220', w: 14, flux: true },
        { d: 'M740 330 C790 330 770 220 830 220', w: 14, flux: true },
      ],
      noeuds: [
        { type: 'boite', x: 10.5, y: 50, l: '21%', h: '64%', fs: F_PETIT, texte: ['Données'] },
        { type: 'boite', x: 38, y: 14, l: '18%', h: '22%', fs: F_PETIT, texte: ['Map'] },
        { type: 'boite', x: 38, y: 50, l: '18%', h: '22%', fs: F_PETIT, texte: ['Map'] },
        { type: 'boite', x: 38, y: 86, l: '18%', h: '22%', fs: F_PETIT, texte: ['Map'] },
        { type: 'boite', x: 66.5, y: 25, l: '18%', h: '32%', fs: F_PETIT, texte: ['Reduce'] },
        { type: 'boite', x: 66.5, y: 75, l: '18%', h: '32%', fs: F_PETIT, texte: ['Reduce'] },
        { type: 'boite', x: 90, y: 50, l: '20%', h: 'clamp(80px, 11cqi, 160px)', fs: F_PETIT, clair: true, texte: ['Résultat'] },
      ],
    },
    liens: {},
  },
  {
    id: 'deco-elegance', titre: 'Déco Élégance', categorie: 'E-commerce', outil: 'Web', couleur: 'blanc',
    icone: '<path class="p" d="M8 45 V31 a5.5 5.5 0 0 1 11 0 V45 Z M22.5 45 V17 a5.5 5.5 0 0 1 11 0 V45 Z M37 45 V36 a5.5 5.5 0 0 1 11 0 V45 Z"/>',
    phrase: 'Une boutique, de la page d’accueil au panier.',
    schema: {
      type: 'barres',
      barres: [
        { texte: 'Page d’accueil', hauteur: '78%', couleur: 'peche' },
        { texte: 'Fiche produit', hauteur: '100%', couleur: 'rose' },
        { texte: 'Panier', hauteur: '62%', couleur: 'turquoise' },
      ],
    },
    liens: {},
  },
  {
    id: 'iot', titre: 'Chaîne IoT', categorie: 'Node-RED', outil: 'MQTT', couleur: 'turquoise',
    icone: '<circle cx="15" cy="41" r="6" class="p"/><path d="M15 26 A15 15 0 0 1 30 41 M15 13 A28 28 0 0 1 43 41"/>',
    phrase: 'Une mesure part du capteur et arrive dans Node-RED.',
    schema: {
      type: 'reseau',
      label: 'Schéma : un capteur envoie ses mesures par MQTT à Node-RED.',
      traits: [{ d: 'M150 220 L850 220', w: 18, flux: true }],
      noeuds: [
        { type: 'anneau', x: 15, y: 50, l: `calc(${ROND_IOT} * 1.3)`, opacite: 0.8 },
        { type: 'anneau', x: 15, y: 50, l: `calc(${ROND_IOT} * 1.62)`, opacite: 0.45 },
        { type: 'anneau', x: 15, y: 50, l: `calc(${ROND_IOT} * 1.96)`, opacite: 0.22 },
        { type: 'rond', x: 15, y: 50, l: ROND_IOT, fs: F_ROND, texte: ['Capteur'] },
        { type: 'rond', x: 50, y: 50, l: ROND_IOT, fs: F_ROND, clair: true, texte: ['MQTT'] },
        { type: 'rond', x: 85, y: 50, l: ROND_IOT, fs: F_ROND, texte: ['Node-RED'] },
      ],
    },
    liens: {},
  },
  {
    id: 'african-university-league', titre: 'African University League', categorie: 'theaul.com', outil: 'Next.js', couleur: 'blanc',
    icone: '<rect x="8" y="12" width="40" height="32" rx="6"/><path d="M8 20 a8 8 0 0 1 8 -8 h24 a8 8 0 0 1 8 8 v3 H8 Z" class="p"/><path d="M17 33 H31"/>',
    phrase: 'Un produit web construit avec Next.js.',
    /* la capture du site manque encore : on montre l'icône du projet à la
       place de l'emplacement vide */
    schema: { type: 'icone' },
    liens: { site: { href: 'https://theaul.com', texte: 'Visiter theaul.com' } },
  },
];
