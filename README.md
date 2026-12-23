# Portfolio — Thierno Abdoulaye Sall

Portfolio personnel d'un élève ingénieur en réseaux & télécommunications.
Construit avec **Astro 7** et **Tailwind CSS 3**, généré en statique, sans aucune
ressource tierce à l'exécution.

## Démarrer

```bash
npm install       # installer les dépendances
npm run dev       # serveur de développement → http://localhost:4321
npm run build     # générer le site statique dans dist/
npm run preview   # prévisualiser le build
```

## Pages

| Route | Rôle | Action principale |
|---|---|---|
| `/` | Comprendre en 5 secondes qui, quoi, preuves | Voir les projets · CV |
| `/projets/` | Les 8 réalisations, filtrables, avec le détail de chacune | Filtrer, déplier « Ce que j'ai réalisé » |
| `/expertise/` | Compétences par domaine, niveau lisible | Aller aux projets du domaine |
| `/a-propos/` | Bio, stage, formation, engagements, certifications | CV · contact |
| `/contact/` | Écrire, copier l'adresse, LinkedIn, CV | E-mail |
| `404` | Page introuvable | Retour accueil / projets |

Le public visé : recruteurs et maîtres de stage, en priorité sur mobile. Le stage
chez Sesam Informatics est mis en avant partout (accueil, projets, à propos) :
c'est l'expérience la plus parlante.

**Filtres partageables.** Le filtre actif de `/projets/` vit dans l'URL
(`/projets/?cat=securite`). Valeurs : `reseaux`, `securite`, `systeme`, `dev-data`.
L'expertise et l'accueil renvoient directement aux projets filtrés.

## Structure

```
src/
  data/          ← TOUT le contenu se modifie ici
    site.ts        identité, e-mail, liens, navigation, icônes
    projects.ts    projets (desc, détails, techno, mise en avant)
    domains.ts     4 domaines : accent, compétences et niveaux
    profile.ts     expérience, formation, engagements, certifs, repères
  components/    Nav, Hero, ProjectCard, Projects, Expertise, About,
                 Timeline, Contact, SectionHeader, Footer
  layouts/       Layout.astro — <head> (SEO, OG, JSON-LD), fond, reveal
  pages/         index · projets · expertise · a-propos · contact · 404
  assets/        portrait.png (optimisé au build en WebP, 8 à 57 Ko)
  styles/        global.css — jetons, composants, animations
public/
  cv.pdf · favicon.svg · robots.txt
```

## Personnalisation rapide

- **Un projet** : ajouter un objet dans `src/data/projects.ts`. `domain` fixe la
  couleur et le filtre ; `featured: true` le place sur l'accueil ; `context`
  commençant par « Stage » le signale comme expérience en entreprise. Le
  compteur des filtres et le chapeau de la page se mettent à jour seuls.
- **Une compétence** : `src/data/domains.ts`, champ `lvl` (1 socle · 2 solide ·
  3 notions) → taille de la bulle, légende affichée sur la page.
- **Disponibilité, e-mail, liens** : `src/data/site.ts`.
- **Le CV** : remplacer `public/cv.pdf`.

## Parti pris visuel

Le site parle un seul langage de formes : **la bulle**. Cartes à rayon
asymétrique (`blob-1` à `blob-4`, en rotation pour que deux cartes voisines
n'aient jamais la même silhouette) et compétences en bulles dont la taille encode
le niveau.

**Un accent par domaine**, repris à l'identique partout : il relie une
compétence, une carte projet, un filtre. Il circule via la variable CSS
`--accent` (format `r g b`).

| Domaine | Accent | RGB |
|---|---|---|
| Réseaux & Télécoms | sable | `246 200 154` |
| Cybersécurité | rose | `232 139 166` |
| Administration système | violet | `183 155 232` |
| Développement & Data | aqua | `127 209 196` |

### Couleurs de texte (contraste AA)

Sur le fond `plum-950` : `cream-100` pour les titres, `lilac-300` (7:1) pour le
texte courant, `lilac-400` (5:1) pour le texte secondaire. **Ne pas pâlir un texte
par opacité** (`text-lilac-300/70` tombe à 4:1, sous le seuil AA).

### Typographie

**Bricolage Grotesque** partout. Les trois jetons (`font-display`, `font-sans`,
`font-mono`) pointent vers la même famille : changer d'avis tient en trois lignes.

### Mouvement

- Le **contenu ne bouge pas** une fois affiché : les cartes et les bulles
  flottaient en permanence, ce qui gênait la lecture. Seuls le portrait (lente
  flottaison) et son anneau tournent.
- Apparition douce au défilement (`.reveal`), active **seulement si le JS
  tourne** (`@media (scripting: enabled)`) : sans script, rien n'est invisible.
- **Transitions entre pages** natives (`@view-transition`), sans JS ; ignorées
  par les navigateurs qui ne les gèrent pas.
- Fond : un seul calque fixe et statique (deux dégradés + grain). Les anciens
  halos animés et floutés coûtaient ~150 ms de blocage au chargement mobile.
- `prefers-reduced-motion` coupe tout, transitions de page comprises.

## Accessibilité

- Lien « Aller au contenu », anneau de focus unique visible au clavier.
- Menu mobile en `<dialog>` modal : focus piégé, Échap, fond inerte, focus rendu
  au bouton, `aria-expanded` tenu à jour.
- Filtres en `aria-pressed` + annonce du nombre de projets (`role="status"`).
- Niveaux de compétence donnés aussi en texte (lecteurs d'écran) et par légende.
- Liens externes signalés « (nouvel onglet) » aux lecteurs d'écran.
- Vérifié avec axe-core (WCAG 2.2 A/AA + bonnes pratiques) : 0 violation sur les
  6 pages, en 1280 et 375 px. Une vérification manuelle avec un vrai lecteur
  d'écran (NVDA, VoiceOver) reste à faire.

## SEO et partage

Titre et description par page, données structurées `Person` (JSON-LD),
`robots.txt`, favicon. **À faire une fois** : renseigner l'URL publique dans
`astro.config.mjs` (`site: 'https://…'`). Tant qu'elle est absente, l'URL
canonique et l'aperçu de partage (`og:image`, généré depuis le portrait) ne
sont pas émis, faute d'URL absolue.

## Notes techniques

**Tailwind passe par PostCSS**, pas par `@astrojs/tailwind` (dépréciée, plafonne
à Astro 5). La configuration vit dans `postcss.config.mjs`.

**Purge Tailwind.** Une classe construite dynamiquement (`` `bubble-${lvl}` ``)
est invisible au scanner et disparaît du build. Les noms sont écrits en toutes
lettres via des tables (`bubbleSize` dans `domains.ts`, `blobs` dans
`ProjectCard.astro`).

**Espaces et minification.** Astro compacte le HTML : un espace entre du texte et
une balise sur la ligne suivante peut disparaître (« des**infrastructures** »).
Garder texte et balises inline sur la même ligne, ou écrire `{' '}`.

**CSP stricte** (`vercel.json`) : `script-src 'self'`, donc aucun script inline
exécutable. Les scripts Astro sont forcés en fichiers externes
(`assetsInlineLimit: 0`). Le JSON-LD n'est pas exécuté, il passe.

## Vérifier

Après `npm run build && npm run preview` :

1. `/projets/` : cliquer un filtre → l'URL prend `?cat=…`, le compteur est juste ;
   recharger → le filtre est conservé.
2. Mobile (≤ 767 px) : ouvrir le menu, Tab reste dedans, Échap le ferme.
3. Tab depuis le haut d'une page → « Aller au contenu » apparaît.
4. Lighthouse mobile (mesuré en local) : accueil 97–98, TBT ~200 ms,
   LCP ~1,1 s, CLS < 0,01 ; accessibilité, bonnes pratiques, SEO : 100.

## Déploiement

`npm run build` produit un site statique dans `dist/` (Vercel, Netlify,
GitHub Pages). Les en-têtes de sécurité sont dans `vercel.json`.

Le site ne charge **aucune ressource tierce** : polices, images et scripts sont
auto-hébergés. Pas de CDN, pas de traceur, pas de cookie : conforme RGPD par
construction. Merci de ne pas casser cette propriété en ajoutant une police
Google ou un script d'analytics.
