/* Expériences : le stage, puis les quatre clubs (Enactus en premier).
   Textes repris de la maquette.

   Photos : le dépôt GitHub est public, et d'autres personnes sont visibles
   sur les photos des clubs et sur le certificat. Elles ne sont donc pas
   dans le dépôt. Pour les ajouter plus tard : copier les fichiers dans
   src/assets/photos/, les importer ici et renseigner `photo` (club) ou
   `photo` dans enactusCartes. Sans photo, le logo du club prend la place. */
import type { ImageMetadata } from 'astro';
import type { Couleur } from './site';
import logoEnactus from '../assets/logos/logo-enactus.png';
import logoCollectif from '../assets/logos/logo-collectif.png';
import logoHumanitaire from '../assets/logos/logo-club-humanitaire.png';
import logoPresse from '../assets/logos/logo-club-presse.png';

export const stage = {
  nom: 'Sesam Informatics',
  intitule: 'Stage en sécurité',
  periode: '27 mai 2024 – 31 juillet 2024',
  sujet: 'Sécurisation des applications web : étude et mise en place d’une solution WAF ; cas du FortiWeb',
  resume: 'Stage en sécurité, 27 mai 2024 – 31 juillet 2024',
  carte: 'Mon stage en sécurité chez Sesam Informatics',
  texte: 'Une application en ligne reçoit des requêtes de tout Internet, y compris des attaques. FortiWeb se place devant elle et examine chaque requête avant de la laisser entrer.',
  projet: { href: '/projets/#fortiweb', texte: 'Voir le projet Pare-feu FortiWeb' },
  requetes: [
    { titre: 'Une visite normale', texte: 'Quelqu’un ouvre une page du site. Rien d’anormal, la requête passe.' },
    { titre: 'Une injection SQL', texte: 'Du code glissé dans un formulaire pour lire la base de données. La requête est bloquée.' },
    { titre: 'Un script malveillant', texte: 'Un programme caché dans un message pour piéger les visiteurs. La requête est bloquée.' },
  ],
};

export type Club = {
  id: string;
  nom: string;
  role: string;
  periode: string;
  couleur: Couleur;
  logo: ImageMetadata;
  fondLogo: string;
  panneau?: {
    titre: string;
    texte: string;
    lignes: [string, string][];
    photo?: { src: ImageMetadata; alt: string; position: string };
  };
};

export const clubs: Club[] = [
  {
    id: 'enactus', nom: 'Enactus ESP', role: 'Chef du Pôle Développement IT', periode: '2023/2024',
    couleur: 'peche', logo: logoEnactus, fondLogo: '#FFFFFF',
  },
  {
    id: 'collectif', nom: 'Collectif des Étudiants', role: 'Président du Pôle Communication', periode: '2023 à 2025',
    couleur: 'rose', logo: logoCollectif, fondLogo: '#FFFFFF',
    panneau: {
      titre: 'Le relais avec l’administration',
      texte: 'J’informais les étudiants et je faisais le lien, côté communication, entre eux et l’administration.',
      lignes: [
        ['2025', 'Responsable du pôle communication du soixantenaire de l’ESP'],
        ['2025', 'Responsable du pôle communication de la Semaine polytechnicienne'],
      ],
    },
  },
  {
    id: 'humanitaire', nom: 'Club Humanitaire ESP', role: 'Adjoint au Pôle Communication', periode: 'Depuis 2022',
    couleur: 'blanc', logo: logoHumanitaire, fondLogo: '#FFFFFF',
    panneau: {
      titre: 'La voix du club',
      texte: 'Je fais partie du club depuis 2022. J’y ai travaillé deux ans à la communication.',
      lignes: [
        ['2022 à 2024', 'Adjoint au pôle communication'],
        ['Depuis 2025', 'Membre'],
      ],
    },
  },
  {
    id: 'presse', nom: 'Club Presse ESP', role: 'Président du Pôle Rédaction', periode: 'Depuis 2022',
    couleur: 'turquoise', logo: logoPresse, fondLogo: '#000000',
    panneau: {
      titre: 'Trois ans à la rédaction',
      texte: 'J’ai présidé le pôle Rédaction et supervisé, avec l’équipe, le journal du club en 2025.',
      lignes: [
        ['2022 à 2025', 'Président du pôle Rédaction, et membre du pôle audiovisuel'],
        ['Depuis 2025', 'Membre'],
      ],
    },
  },
];

/* Les trois cartes empilées du panneau Enactus. `sup` : le « e » de 2e. */
export const enactusCartes = [
  {
    onglet: 'L’équipe',
    titre: [{ t: '2' }, { sup: 'e' }, { t: ' prix, Polytech’Innovation' }],
    texte: [{ t: 'Notre équipe et son projet Aquatus, 2' }, { sup: 'e' }, { t: ' sur dix au concours du soixantenaire de l’ESP.' }],
    lien: { href: '#enactus', texte: 'Découvrir Enactus' },
  },
  {
    onglet: 'Aquatus',
    titre: [{ t: 'Aquatus' }],
    texte: [{ t: 'Élever des poissons et cultiver des légumes avec la même eau. Je me chargeais du volet informatique.' }],
    lien: { href: '#aquatus', texte: 'Lire la suite' },
  },
  {
    onglet: 'Certificat',
    titre: [{ t: 'Meilleur élément' }],
    texte: [{ t: 'Commission communication, 2024/2025. Un certificat pour ma participation, ma persévérance et mon dévouement.' }],
    lien: { href: '#role', texte: 'Découvrir mon rôle' },
  },
] as const;

export const enactus = {
  accroche: 'Un réseau mondial de jeunes qui entreprennent pour résoudre des problèmes de société.',
  textes: [
    'Né aux États-Unis en 1975, Enactus est une organisation à but non lucratif. Elle forme les étudiants à créer des projets utiles aux gens et à l’environnement.',
    'Enactus ESP est l’équipe de l’École Supérieure Polytechnique de Dakar. Plus de 50 étudiants y montent des projets avec des communautés de Dakar, Fatick, Kaolack et Ziguinchor.',
  ],
  etapes: [
    ['Cibler', 'un besoin réel'],
    ['S’immerger', 'auprès de la communauté'],
    ['Transférer', 'une solution et former'],
    ['Mesurer', 'l’impact sur place'],
  ],
  projets: [
    { nom: 'Aquatus', couleur: 'turquoise', texte: 'Des poissons et des légumes qui grandissent avec la même eau. C’est le projet où je m’occupais de l’informatique.', lien: '#aquatus',
      icone: '<path d="M9 28c7-11 25-11 33 0c-8 11-26 11-33 0zM42 28l8-7v14z"/><path d="M18 26v.1"/>' },
    { nom: 'TerraSen', couleur: 'peche', texte: 'Une table de culture pour se nourrir, se soigner et gagner un revenu.',
      icone: '<path d="M9 32h38M15 32v15M41 32v15M28 32V18M28 21c-8 0-11-4-11-10c8 0 11 4 11 10zM28 18c0-6 4-9 11-9c0 6-4 9-11 9z"/>' },
    { nom: 'Shery', couleur: 'rose', texte: 'Des serviettes hygiéniques lavables, contre la précarité menstruelle.',
      icone: '<path d="M28 8c9 12 14 18 14 26a14 14 0 0 1-28 0c0-8 5-14 14-26z"/><path d="M21 35a7 7 0 0 0 7 7"/>' },
    { nom: 'Men-nan', couleur: 'turquoise', texte: 'La transformation de produits locaux, pour l’autonomie des femmes.',
      icone: '<path d="M17 20h22v23a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5zM15 11h26v9H15zM17 32h22"/>' },
    { nom: 'Dimbali', couleur: 'peche', texte: 'Farines, nectar et confiture à base de dimb, un fruit local, avec les femmes de Ngayene Sabakh.',
      icone: '<path d="M28 48V27M28 38l-9-7M28 34l8-6"/><circle cx="28" cy="20" r="13"/>' },
  ] as { nom: string; couleur: Couleur; texte: string; lien?: string; icone: string }[],
  site: { href: 'https://www.enactusesp.com/', texte: 'Voir le site d’Enactus ESP' },
};

export const aquatus = {
  accroche: 'Un kit pour élever des poissons et cultiver des légumes avec la même eau.',
  textes: [
    'Au Sénégal, le poisson se fait rare et l’eau manque dans certaines zones rurales. Aquatus répond aux deux avec l’aquaponie : l’eau tourne en circuit fermé, sans engrais chimique.',
    'Selon l’équipe, le système économise jusqu’à 90 % d’eau. Il se pose sur une terrasse comme dans une exploitation.',
  ],
  etapes: [
    { titre: 'Les poissons', texte: 'Un bac d’un mètre cube en accueille 40 à 70. Leurs déchets chargent l’eau en azote.' },
    { titre: 'Les bactéries', texte: 'Elles transforment cet azote en nitrates, un engrais naturel.' },
    { titre: 'Les plantes', texte: 'Poivron, gombo, piment ou fraise se nourrissent des nitrates. L’eau repart propre vers les poissons.' },
  ],
  articles: [
    { href: 'https://www.enactusesp.com/stories/concours-polytech-innovation-2025', texte: 'Article d’Enactus ESP', plein: true },
    { href: 'https://lesoleil.sn/actualites/education/aquatus-laquaponie-intelligente-le-pari-ecoresponsable-des-etudiants-de-lesp/', texte: 'Article du Soleil', plein: false },
  ],
};

export const role = {
  titre: 'Mon rôle : l’informatique',
  texte: 'Dans l’équipe, je me chargeais du volet informatique. Chaque kit porte des capteurs qui suivent l’eau en temps réel, avec quatre mesures.',
  /* amplitude et nombre de vagues de chaque courbe, durée de défilement */
  mesures: [
    { nom: 'pH', amp: 14, n: 4, duree: 14 },
    { nom: 'Oxygène dissous', amp: 34, n: 8, duree: 9 },
    { nom: 'Humidité', amp: 22, n: 6, duree: 12 },
    { nom: 'Niveau d’eau', amp: 40, n: 4, duree: 8 },
  ],
};
