import { defineConfig } from 'astro/config';

export default defineConfig({
  // adresse publique (celle du dépôt GitHub) : sert aux liens canoniques et
  // à l'image de partage, qui exigent des URL absolues
  site: 'https://thierno-portfolio-rho.vercel.app',
  trailingSlash: 'ignore',
  // les pages du site se chargent en avance dès que leur lien est visible :
  // à la fin des ondes, la page suivante est déjà là
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  // anciennes adresses du site : en ligne, vercel.json renvoie une vraie
  // redirection 308 ; ces pages servent de filet en local et ailleurs
  redirects: {
    '/a-propos': '/#parcours',
    '/contact': '/#contact',
    '/expertise': '/projets/',
  },
  build: {
    // le CSS reste inline : une requête de moins, et le CSP tolère déjà les
    // styles inline (attributs style= de la maquette)
    inlineStylesheets: 'always',
  },
  vite: {
    build: {
      // force les scripts en fichiers externes ; sans ça Astro inline les petits,
      // ce qui obligerait à ouvrir script-src à 'unsafe-inline' dans le CSP
      assetsInlineLimit: 0,
    },
  },
});
