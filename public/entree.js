/* Lu dans <head>, avant le premier affichage (fichier externe : le CSP
   interdit les scripts inline).
   - html.js : le JavaScript tourne, le menu du téléphone peut s'afficher.
   - html.arrivee : on vient d'une autre page du site par les ondes ; la
     couleur de la dernière onde recouvre la page puis se lève (site.css). */
(function () {
  var html = document.documentElement;
  html.classList.add('js');
  try {
    var c = sessionStorage.getItem('onde');
    if (!c) return;
    sessionStorage.removeItem('onde');
    if (!/^#[0-9a-f]{6}$/i.test(c)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    html.style.setProperty('--onde', c);
    html.classList.add('arrivee');
  } catch (e) { /* stockage indisponible : pas d'effet d'arrivée */ }
})();
