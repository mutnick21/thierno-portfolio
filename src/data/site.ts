/* Identité et coordonnées : une seule source, lue par le menu, l'accueil,
   les métadonnées et le pied de page. */

export const site = {
  name: 'Thierno Abdoulaye Sall',
  role: 'Élève ingénieur en réseaux et télécommunications',
  email: 'thiernoabdoulayesall@esp.sn',
  description:
    'Portfolio de Thierno Abdoulaye Sall, élève ingénieur en informatique, option réseaux et télécommunications.',
} as const;

export const socials = {
  linkedin: 'https://www.linkedin.com/in/thierno-abdoulaye-sall-a6a9aa299',
  github: 'https://github.com/mutnick21',
} as const;

/* le CV, déjà proposé par l'ancien site (public/cv.pdf) */
export const cvPdf = { href: '/cv.pdf', poids: 'PDF, 52 Ko' } as const;

export const mailtoHref = `mailto:${site.email}`;

/* Les cinq couleurs de la maquette. Le CSS passe par les variables
   (src/styles/site.css) ; ces valeurs servent au JS des ondes, qui a besoin
   des codes hexadécimaux. */
export const couleurs = {
  aubergine: '#0E0E10',
  peche: '#F0EDE6',
  rose: '#9EAEFF',
  turquoise: '#B9C7A5',
  blanc: '#F3F3F6',
} as const;

export type Couleur = keyof typeof couleurs;

/* var(--peche) etc. : pour les attributs style= des composants */
export const cv = (c: Couleur) => `var(--${c})`;
