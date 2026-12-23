/* Les quatre domaines techniques. L'accent (r g b) est le fil qui relie une
   compétence, un projet et un filtre : il circule via la variable CSS --accent.

   niveau : 1 = socle, pratiqué au quotidien · 2 = solide · 3 = notions
   il pilote la taille de la bulle ; la légende est affichée sur la page. */

export type DomainKey = 'net' | 'sec' | 'sys' | 'data';
export type Level = 1 | 2 | 3;

export type Domain = {
  key: DomainKey;
  slug: string;        // valeur de ?cat= sur /projets/
  label: string;       // libellé court (filtres, étiquettes)
  title: string;
  accent: string;      // "r g b"
  icon: 'network' | 'shield' | 'server' | 'code';
  desc: string;
  skills: { name: string; lvl: Level }[];
};

export const domains: Domain[] = [
  {
    key: 'net', slug: 'reseaux', label: 'Réseaux', title: 'Réseaux & Télécoms',
    accent: '246 200 154', icon: 'network',
    desc: "Conception et simulation d'architectures : routage multi-protocoles, SD-WAN, VPN IPsec site-à-site, VoIP et planification radio.",
    skills: [
      { name: 'OSPF', lvl: 1 }, { name: 'BGP', lvl: 1 }, { name: 'SD-WAN', lvl: 1 },
      { name: 'MPLS/VRF', lvl: 2 }, { name: 'IPsec/IKEv2', lvl: 2 }, { name: 'VoIP', lvl: 2 },
      { name: 'Atoll · CST', lvl: 2 }, { name: 'GNS3', lvl: 3 },
    ],
  },
  {
    key: 'sec', slug: 'securite', label: 'Sécurité', title: 'Cybersécurité',
    accent: '232 139 166', icon: 'shield',
    desc: "Supervision SOC, détection d'intrusion et durcissement, du pare-feu applicatif à la cartographie MITRE ATT&CK.",
    skills: [
      { name: 'Wazuh', lvl: 1 }, { name: 'MITRE ATT&CK', lvl: 1 },
      { name: 'FortiWeb', lvl: 2 }, { name: 'HIDS/FIM', lvl: 3 }, { name: 'CIS', lvl: 3 },
    ],
  },
  {
    key: 'sys', slug: 'systeme', label: 'Système', title: 'Administration système',
    accent: '183 155 232', icon: 'server',
    desc: 'Déploiement de SI complets sous Linux : identité SSO, services réseau, messagerie et reverse proxy sécurisé.',
    skills: [
      { name: 'Linux', lvl: 1 }, { name: 'Active Directory', lvl: 1 }, { name: 'Docker', lvl: 1 },
      { name: 'FreeIPA', lvl: 2 }, { name: 'Nginx', lvl: 2 },
    ],
  },
  {
    key: 'data', slug: 'dev-data', label: 'Dev & Data', title: 'Développement & Data',
    accent: '127 209 196', icon: 'code',
    desc: "Du script à l'application web, avec une ouverture Big Data et IoT pour exploiter la donnée en temps réel.",
    skills: [
      { name: 'Python', lvl: 1 }, { name: 'Java', lvl: 2 }, { name: 'JavaScript', lvl: 2 },
      { name: 'MySQL', lvl: 2 }, { name: 'Hadoop', lvl: 3 }, { name: 'Spark', lvl: 3 },
      { name: 'Node-RED', lvl: 3 },
    ],
  },
];

export const domainByKey = Object.fromEntries(domains.map((d) => [d.key, d])) as Record<DomainKey, Domain>;

export const levelLabel: Record<Level, string> = { 1: 'socle', 2: 'solide', 3: 'notions' };

/* noms de classe en toutes lettres : Tailwind purge ce qu'il ne voit pas,
   une classe construite façon `bubble-${lvl}` disparaîtrait du build */
export const bubbleSize: Record<Level, string> = { 1: 'bubble-1', 2: 'bubble-2', 3: 'bubble-3' };

export const domainIcons: Record<Domain['icon'], string> = {
  network: '<circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M7.6 7.6 10.6 16M16.4 7.6 13.4 16M8 6h8"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/><path d="M9 12l2 2 4-4"/>',
  server: '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M7.5 7h.01M7.5 17h.01"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/>',
};
