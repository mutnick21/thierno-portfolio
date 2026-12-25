# Portfolio — Thierno Abdoulaye Sall

Portfolio personnel d'un élève ingénieur en réseaux et télécommunications.
Construit avec **Astro 7**, généré en statique, sans aucune ressource tierce à
l'exécution. Le design reprend la maquette « feuilles colorées » (aubergine,
pêche, rose, turquoise, blanc chaud).

## Démarrer

```bash
npm install       # installer les dépendances
npm run dev       # serveur de développement → http://localhost:4321
npm run build     # générer le site statique dans dist/
npm run preview   # prévisualiser le build
```

## Pages

| Route | Contenu |
|---|---|
| `/` | Présentation, projets, expériences, parcours, contact |
| `/projets/` | Les 9 projets en liste ; le projet choisi s'ouvre à droite (sous la ligne sur téléphone). `/projets/#fortiweb` ouvre directement un projet |
| `/experiences/` | Le stage chez Sesam Informatics, puis les 4 clubs (Enactus en tête), Enactus, Aquatus, mon rôle |
| `/certifications/` | Les trois certifications |
| `404` | Page introuvable |

Anciennes adresses redirigées (`vercel.json`, et `astro.config.mjs` en local) :
`/a-propos/` → `/#parcours`, `/contact/` → `/#contact`, `/expertise/` → `/projets/`.

## Structure

```
src/
  data/          ← tout le contenu se modifie ici
    site.ts          identité, e-mail, liens, les 5 couleurs
    projets.ts       les 9 projets, leurs icônes, schémas et liens
    experiences.ts   stage, clubs, Enactus, Aquatus, rôle
    parcours.ts      le parcours de l'accueil
    certifications.ts
  components/
    Nav.astro              le menu-câble
    Ligne.astro            une ligne de liste (projets, clubs)
    ProjetPanneau.astro    le panneau d'un projet
    ProjetSchema.astro     dessine un schéma à partir des données
    EnactusPanneau.astro   les cartes empilées d'Enactus
    ClubPanneau.astro      le panneau d'un club
    CertSchema.astro       les schémas des certifications
    AppelContact.astro     la feuille « Me contacter »
    Fleche.astro
  layouts/Layout.astro     <head> (SEO, partage, JSON-LD), polices, menu
  scripts/site.js          menu (et menu du téléphone), feuilles qui glissent
  styles/
    site.css         couleurs (variables CSS), menu, feuilles, accueil
    liste.css        liste + panneau (Projets, Expériences)
    experiences.css
  assets/            portrait et logos (convertis en WebP au build)
public/
  og.png · cv.pdf · favicon.svg · robots.txt
```

## Compléter le contenu

- **Vidéo ou rapport d'un projet** : dans `src/data/projets.ts`, renseigner
  `liens: { video: '…', rapport: '…' }`. Le bouton apparaît tout seul ; sans
  adresse, il reste caché.
- **Capture d'African University League** : remplacer `schema: { type: 'icone' }`
  par une image (l'icône du projet tient la place en attendant).
- **Date d'une certification** : champ `date` dans `src/data/certifications.ts`.
- **Photos des clubs et certificat** : le dépôt est public et d'autres personnes
  y sont visibles ; elles ne sont donc pas dans le dépôt. Pour les ajouter, voir
  l'en-tête de `src/data/experiences.ts` (champ `photo`). Sans photo, le logo du
  club prend la place.

## Design

- **Couleurs** : variables CSS dans `src/styles/site.css` (`--aubergine`,
  `--peche`, `--rose`, `--turquoise`, `--blanc`, plus `--encre`, `--gris`,
  `--trait`).
- **Polices** : Instrument Serif pour les titres, Geist pour le texte, toutes deux
  auto-hébergées (`@fontsource`). Sept tailles communes (`--t-hero` à
  `--t-petit`) dans `src/styles/site.css` : chaque titre et chaque texte en
  prend une.
- **Menu** : un câble qui remonte autour de la rubrique ouverte et se branche sur
  « Contact ». Sur téléphone, la barre garde la rubrique ouverte et un bouton
  Menu qui déplie toutes les rubriques en plein écran (sans JavaScript : barre
  sur deux lignes). Sur l'accueil, la rubrique suit le défilement.
- **Feuilles** : chaque partie est arrondie en haut et glisse sur la précédente
  (position collante calculée par `src/scripts/site.js`).
- **Changement de page** : transition native du navigateur (View Transitions) ;
  le menu reste en place, la page suivante arrive en fondu. Pages préchargées.
- **CV** : `public/cv.pdf`, proposé dans Contact et sur l'accueil.
- **`prefers-reduced-motion`** coupe tout : feuilles, transitions, schémas animés.

## Accessibilité

- Lien « Aller au contenu », focus visible, un seul `h1` par page.
- Les lignes de liste sont des boutons (`aria-expanded`), les onglets des
  boutons `aria-pressed`.
- Quand on suit une ancre du menu, le focus passe au titre de la partie.
- Sans JavaScript, les panneaux de projets s'affichent sous chaque ligne.
- Vérifié avec axe-core (WCAG 2.2 AA) : 0 violation sur les 5 pages, en 1440 et
  390 px. Une vérification avec un vrai lecteur d'écran (NVDA, VoiceOver) reste à
  faire.

## Notes techniques

**CSP stricte** (`vercel.json`) : `script-src 'self'`, donc aucun script inline
exécutable. Les scripts Astro sont forcés en fichiers externes
(`assetsInlineLimit: 0`). Les styles inline sont permis (`style-src
'unsafe-inline'`), la maquette en utilise.

**Espaces et minification.** Astro compacte le HTML : un espace entre du texte et
une balise sur la ligne suivante peut disparaître. Garder texte et balises sur la
même ligne, ou écrire `{' '}`.

**Image de partage** : `public/og.png` (1200 × 630). Pour la refaire, la générer
à partir de l'accueil avec un navigateur sans interface.

## Déploiement

`npm run build` produit un site statique dans `dist/`. Sur Vercel, par défaut,
seule la branche `main` part en production ; les autres branches ne donnent que
des aperçus (à confirmer dans Settings → Git du projet Vercel).

Le site ne charge **aucune ressource tierce** : polices, images et scripts sont
auto-hébergés. Pas de CDN, pas de traceur, pas de cookie.
