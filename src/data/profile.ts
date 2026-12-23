/* Parcours, expérience et engagements : tout vient du CV (public/cv.pdf). */

export type Entry = { t: string; s: string; d: string; note?: string; points?: string[] };

export const experience: Entry[] = [
  {
    t: 'Stagiaire — Sécurité des applications web',
    s: 'Sesam Informatics, Dakar',
    d: '27 mai – 31 juil. 2024',
    points: [
      "Étude et déploiement d'un pare-feu applicatif web FortiWeb (Fortinet)",
      "Configuration complète de l'appliance : réseau, routage, DNS, reverse proxy, virtual et real servers, policies HTTP/HTTPS, alertes et rapports d'audit",
      "Analyse des cybermenaces web (SQLi, XSS, DoS, contrôle d'accès) et définition d'une politique de sécurité",
    ],
  },
];

export const education: Entry[] = [
  {
    t: "Diplôme d'Ingénieur de Conception en Informatique",
    s: 'École Supérieure Polytechnique, UCAD, Dakar',
    d: 'depuis oct. 2024',
  },
  {
    t: 'Technicien Supérieur en Informatique, option Télécommunications & Réseaux',
    s: 'École Supérieure Polytechnique, UCAD, Dakar',
    d: '2022 – 2024',
  },
  {
    t: 'DUT Génie Civil, 1ʳᵉ année',
    s: 'École Supérieure Polytechnique, UCAD, Dakar',
    d: '2021 – 2022',
    note: "reconversion vers l'informatique",
  },
  {
    t: 'Baccalauréat Scientifique S2, mention Bien',
    s: 'École Mame Abdou Dabakh, Yoff, Dakar',
    d: '2021',
  },
];

export const engagements: Entry[] = [
  { t: 'Président du Pôle Communication', s: "Collectif des Étudiants de l'ESP", d: '2024 – présent' },
  { t: 'Chef du Pôle Communication', s: 'Club Anglais ESP', d: '2023 – présent' },
  { t: 'Membre', s: 'Enactus ESP', d: '2023 – présent' },
  { t: 'Adjoint au Pôle Communication', s: 'Club Humanitaire ESP', d: '2022 – 2025' },
];

export const certifications = [
  'Networking Essentials (Cisco)',
  'Introduction to Cybersecurity (Cisco)',
  'HCIA-Datacom (Huawei)',
];

export const languages = 'Français C1 · Anglais B1 · Wolof natif';

export const distinction = {
  t: '2ᵉ prix, Polytech Innovation 2025',
  s: "Projet Aquatus, soixantenaire de l'ESP",
};

/* repères affichés sous le hero : des faits vérifiables, pas des chiffres
   gonflés */
export const proofs = [
  { k: 'Stage', v: 'WAF FortiWeb chez Sesam Informatics' },
  { k: 'Distinction', v: '2ᵉ prix Polytech Innovation 2025' },
  { k: 'Certification', v: 'HCIA-Datacom (Huawei)' },
];
