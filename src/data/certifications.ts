/* Les trois certifications, textes repris de la maquette.
   date : manquante pour l'instant. Renseignée (ex. 'Mars 2024'), elle
   s'affiche sous l'organisme ; vide, rien n'apparaît. */
import type { Couleur } from './site';

export type Certification = {
  id: 'essentials' | 'cybersecurity' | 'hcia';
  nom: string;
  organisme: string;
  date?: string;
  couleur: Couleur;
  fondSchema: Couleur;
  phrase: string;
  points: string[];
  schema: string; // description du schéma pour les lecteurs d'écran
};

export const certifications: Certification[] = [
  {
    id: 'essentials', nom: 'Networking Essentials', organisme: 'Cisco', couleur: 'turquoise', fondSchema: 'blanc',
    phrase: 'Les bases du réseau : comment des appareils se connectent et se parlent.',
    points: ['L’architecture d’un réseau', 'Les appareils d’un réseau domestique', 'La simulation avec Packet Tracer'],
    schema: 'Un ordinateur et un téléphone reliés à une box, elle-même reliée à Internet',
  },
  {
    id: 'cybersecurity', nom: 'Introduction to Cybersecurity', organisme: 'Cisco', couleur: 'rose', fondSchema: 'blanc',
    phrase: 'Reconnaître les menaces en ligne et protéger les données.',
    points: ['Les menaces et leurs tendances', 'La protection des données, chez soi et en entreprise', 'La vie privée en ligne'],
    schema: 'Un bouclier fermé par un cadenas arrête trois flux et en laisse passer un seul',
  },
  {
    id: 'hcia', nom: 'HCIA-Datacom', organisme: 'Huawei', couleur: 'blanc', fondSchema: 'peche',
    phrase: 'Construire un réseau d’entreprise, du routage à l’automatisation.',
    points: ['Le routage IP : routes statiques et OSPF', 'La commutation Ethernet et les VLAN', 'Le Wi-Fi, la sécurité des accès et l’IPv6'],
    schema: 'Un routeur relie deux commutateurs, et chaque commutateur relie deux postes de la même couleur',
  },
];
