/* Projets : descriptions et détails repris du CV (public/cv.pdf).
   context : « Stage » pour une mission en entreprise, « Projet académique »
   sinon. featured : mis en avant sur la page d'accueil. */
import type { DomainKey } from './domains';

export type Project = {
  id: string;
  domain: DomainKey;
  type: string;
  title: string;
  context: string;
  desc: string;
  highlights: string[];
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'sd-wan', domain: 'net', type: 'SD-WAN', title: 'SD-WAN Fortinet',
    context: 'Projet académique', featured: true,
    desc: 'Architecture SD-WAN multi-liens sur FortiGate, simulée sous GNS3, avec bascule automatique entre les liens.',
    highlights: [
      'Tunnel IPsec site-à-site en IKEv2/ESP',
      'Isolation des flux par VRF',
      'Règles SD-WAN et Performance SLA : bascule automatique en cas de dégradation',
      'Routage Cisco et pare-feu NGFW',
    ],
    stack: ['FortiGate', 'IPsec', 'VRF', 'GNS3'],
  },
  {
    id: 'multi-as', domain: 'net', type: 'Routage', title: 'Interconnexion multi-AS (BGP)',
    context: 'Projet académique',
    desc: "Réseau d'entreprise à quatre systèmes autonomes, interconnectés en BGP, avec services applicatifs et accès Internet.",
    highlights: [
      'Routage intra-AS en OSPF, EIGRP et RIP v2',
      'Interconnexion inter-AS en BGP, redistribution mutuelle des protocoles',
      'Services applicatifs : SSH, serveur web Apache, base MySQL',
      'Accès Internet par NAT dynamique',
    ],
    stack: ['BGP', 'OSPF', 'EIGRP', 'NAT', 'GNS3'],
  },
  {
    id: 'si-linux', domain: 'sys', type: 'Infrastructure', title: "SI d'entreprise sous Linux",
    context: 'Projet académique', featured: true,
    desc: "Système d'information complet déployé sur cinq serveurs : identité, services réseau, partage, web et messagerie.",
    highlights: [
      'Identité et SSO avec FreeIPA (LDAP, Kerberos, autorité de certification)',
      'DNS et NTP : BIND9, Chrony',
      'Partage et impression : Samba, NFS, CUPS',
      'Reverse proxy HTTPS (Nginx/Apache, TLS 1.3)',
      'Messagerie Postfix, Dovecot, SOGo, protégée par SPF/DKIM/DMARC',
      'Contrôle d’accès HBAC et ACL',
    ],
    stack: ['FreeIPA', 'BIND9', 'Nginx', 'Postfix'],
  },
  {
    id: 'soc-wazuh', domain: 'sec', type: 'SOC / SIEM', title: 'SOC Wazuh (SIEM / HIDS)',
    context: 'Projet académique', featured: true,
    desc: "Centre de supervision de sécurité sous Linux, éprouvé par des tests offensifs et un incident réel traité de bout en bout.",
    highlights: [
      'Déploiement complet : Manager, Indexer, Dashboard et agents',
      'Tests de détection : force brute SSH, FIM, escalade de privilèges, rootkit',
      'Alertes cartographiées sur MITRE ATT&CK',
      'Audit de conformité CIS',
      'Incident réel : diagnostic, remédiation, durcissement',
    ],
    stack: ['Wazuh', 'MITRE ATT&CK', 'HIDS', 'CIS'],
  },
  {
    id: 'fortiweb', domain: 'sec', type: 'WAF', title: 'Pare-feu applicatif FortiWeb',
    context: 'Stage · Sesam Informatics · 2024', featured: true,
    desc: "Étude et déploiement d'un pare-feu applicatif web (WAF) pour sécuriser des applications web en production.",
    highlights: [
      "Configuration complète de l'appliance : système, réseau, routage, DNS",
      'Reverse proxy, virtual server et real server',
      'Policies de filtrage HTTP/HTTPS, alertes et rapports d’audit',
      "Analyse des menaces (injection SQL, XSS, déni de service, contrôle d'accès) et politique de sécurité",
    ],
    stack: ['FortiWeb', 'Reverse proxy', 'HTTPS'],
  },
  {
    id: 'deco-elegance', domain: 'data', type: 'Web', title: 'E-commerce Déco Élégance',
    context: 'Projet académique',
    desc: 'Site de vente et de services de décoration, du catalogue au suivi de commande.',
    highlights: [
      'Catalogue par catégories',
      'Panier et tunnel de commande',
      'Réservation de prestations (prise de rendez-vous)',
      'Espace client avec suivi des commandes',
    ],
    stack: ['HTML/CSS', 'JavaScript', 'MySQL'],
  },
  {
    id: 'hadoop', domain: 'data', type: 'Big Data', title: 'Hadoop / MapReduce',
    context: 'Projet académique',
    desc: 'Jobs MapReduce en Java exécutés sur un cluster Hadoop multi-nœuds conteneurisé.',
    highlights: [
      'Cluster de 1 maître et 5 nœuds sous Docker',
      'Jobs WordCount et « produit le plus acheté » à partir de logs',
      'Exécution HDFS/YARN, build Maven',
    ],
    stack: ['Hadoop', 'Java', 'HDFS/YARN', 'Docker'],
  },
  {
    id: 'iot-node-red', domain: 'data', type: 'IoT', title: 'Chaîne IoT Node-RED',
    context: 'Projet académique',
    desc: 'Chaîne IoT en programmation par flux, de la collecte MQTT au tableau de bord temps réel.',
    highlights: [
      "MQTT pub/sub (broker HiveMQ) et pipeline d'alertes",
      'API REST : HTTP In/Out, données Open-Meteo',
      'Gestion du contexte et dashboard temps réel',
    ],
    stack: ['Node-RED', 'MQTT', 'REST', 'Dashboard'],
  },
];

export const countByDomain = (key: DomainKey) => projects.filter((p) => p.domain === key).length;
