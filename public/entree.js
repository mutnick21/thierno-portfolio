/* Lu dans <head>, avant le premier affichage (fichier externe : le CSP
   interdit les scripts inline).
   - html.js : le JavaScript tourne, le menu du téléphone peut s'afficher.
   - html.vt : on arrive d'une autre page du site avec la transition du
     navigateur ; src/scripts/site.js ne rejoue alors pas l'animation
     d'ouverture, pour ne pas doubler le mouvement. */
(function () {
  var html = document.documentElement;
  html.classList.add('js');
  try {
    var nav = performance.getEntriesByType('navigation')[0];
    var ref = document.referrer && new URL(document.referrer);
    if (window.CSSViewTransitionRule && ref && ref.origin === location.origin && (!nav || nav.type !== 'reload')) html.classList.add('vt');
  } catch (e) { /* sans effet */ }
})();
