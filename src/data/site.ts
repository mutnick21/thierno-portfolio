/* Identité et coordonnées : une seule source, lue par Nav, Hero, Contact,
   Footer et les métadonnées. Toute donnée ici vient du CV (public/cv.pdf). */

export const site = {
  name: 'Thierno Abdoulaye Sall',
  shortName: 'Thierno Sall',
  role: 'Élève ingénieur Réseaux & Télécoms',
  location: 'Dakar, Sénégal',
  email: 'thiernoabdoulayesall@esp.sn',
  availability: 'Disponible pour un stage / une alternance',
  description:
    "Élève ingénieur en réseaux & télécommunications à l'ESP de Dakar : routage OSPF/BGP, SD-WAN, cybersécurité (SOC Wazuh, WAF FortiWeb) et administration système Linux.",
  cv: '/cv.pdf',
} as const;

export const nav = [
  { href: '/', label: 'Accueil' },
  { href: '/projets/', label: 'Projets' },
  { href: '/expertise/', label: 'Expertise' },
  { href: '/a-propos/', label: 'À propos' },
  { href: '/contact/', label: 'Contact' },
] as const;

export type Social = { label: string; href: string; icon: keyof typeof icons };

export const socials: Social[] = [
  { label: 'GitHub', href: 'https://github.com/mutnick21', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thierno-abdoulaye-sall-a6a9aa299', icon: 'linkedin' },
];

export const mailSubject = 'Prise de contact — via votre portfolio';
export const mailtoHref = `mailto:${site.email}?subject=${encodeURIComponent(mailSubject)}`;

/* tracés SVG (viewBox 0 0 24 24, fill) */
export const icons = {
  github:
    'M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z',
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.8 0 0 .78 0 1.75v20.5C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.75C24 .78 23.2 0 22.22 0Z',
  mail: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z',
} as const;
