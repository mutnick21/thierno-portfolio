/* Vidéo SD-WAN Fortinet : toute l'animation est une fonction du temps,
   rendu(t) en secondes. Rien ne dépend de l'horloge : chaque image est
   reproductible, ce qui permet l'export image par image.

   Contenu tiré du rapport « Mise en place d'un SD-WAN avec Fortinet » :
   le problème du WAN classique (p. 6), le principe du SD-WAN (p. 5),
   la maquette GNS3 (p. 13), le DHCP (p. 17), le tunnel IPsec et son test
   (p. 22-24), le VRF et son test (p. 24-25), le NAT (p. 12), la zone
   SD-WAN et les sondes SLA (p. 25-26), ce qui reste à finir (p. 26).
   Ni adresse IP ni mot de passe du rapport. */

const DUREE = 83;
const NS = 'http://www.w3.org/2000/svg';
const S = document.getElementById('s');
const C = { fond: '#0E0E10', peche: '#F0EDE6', indigo: '#9EAEFF', sauge: '#B9C7A5', encre: '#121215', blanc: '#F3F3F6', gris: '#A1A1AA', terre: '#D9967A', trait: '#2e2e34', carte: '#17171B' };

function el(tag, attrs = {}, parent = S, texte) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (texte != null) e.textContent = texte;
  parent.appendChild(e);
  return e;
}
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const pr = (t, a, b) => cl((t - a) / (b - a));
const eo = (x) => 1 - Math.pow(1 - x, 3);
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const ressort = (x) => (x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -9 * x) * Math.sin((x * 10 - 0.75) * (2 * Math.PI / 3.2)) + 1);
const L = (a, b, x) => a + (b - a) * x;
/* présence dans une fenêtre [a, b] avec fondu d'entrée et de sortie */
const fen = (t, a, b, fi = 0.5, fo = 0.5) => Math.min(eo(pr(t, a, a + fi)), 1 - eio(pr(t, b - fo, b)));

function pose(e, { o = 1, x = 0, y = 0, s = 1, cx = 0, cy = 0 } = {}) {
  e.setAttribute('opacity', o.toFixed(3));
  e.setAttribute('transform', `translate(${x + cx} ${y + cy}) scale(${s}) translate(${-cx} ${-cy})`);
}
/* un tracé qui se dessine : p de 0 à 1 */
function tracer(p, v) { p.setAttribute('stroke-dasharray', '1 1'); p.setAttribute('stroke-dashoffset', String(1 - v)); p.setAttribute('visibility', v > 0.002 ? 'visible' : 'hidden'); }
function ligne(parent, d, couleur, l = 6) { return el('path', { d, fill: 'none', stroke: couleur, 'stroke-width': l, 'stroke-linecap': 'round', pathLength: 1 }, parent); }
function point(path, f) { const n = path.getTotalLength(); return path.getPointAtLength(cl(f) * n); }

/* une boîte avec son texte */
function boite(parent, cx, cy, w, h, texte, { fond = C.peche, coul = C.encre, fs = 30, r = 22, poids = 700 } = {}) {
  const g = el('g', {}, parent);
  const rect = el('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: r, fill: fond }, g);
  const tx = el('text', { x: cx, y: cy + fs * 0.36, 'text-anchor': 'middle', 'font-size': fs, 'font-weight': poids, fill: coul }, g, texte);
  return { g, rect, tx, cx, cy };
}
function pastille(parent, cx, cy, texte, { fond = C.sauge, coul = C.encre, fs = 26, w } = {}) {
  const g = el('g', {}, parent);
  const largeur = w || texte.length * fs * 0.56 + fs * 1.4;
  const rect = el('rect', { x: cx - largeur / 2, y: cy - fs * 0.95, width: largeur, height: fs * 1.9, rx: fs * 0.95, fill: fond }, g);
  const tx = el('text', { x: cx, y: cy + fs * 0.35, 'text-anchor': 'middle', 'font-size': fs, 'font-weight': 700, fill: coul }, g, texte);
  return { g, rect, tx, cx, cy };
}
/* « Ping … réussi », avec une coche */
function reussite(parent, cx, cy, texte, fs = 15) {
  const g = el('g', {}, parent);
  const w = texte.length * fs * 0.56 + fs * 3.4;
  el('rect', { x: cx - w / 2, y: cy - fs, width: w, height: fs * 2, rx: fs, fill: C.sauge }, g);
  el('path', { d: `M${cx - w / 2 + fs * 0.9} ${cy} l${fs * 0.4} ${fs * 0.4} l${fs * 0.8} ${-fs * 0.8}`, fill: 'none', stroke: C.encre, 'stroke-width': fs * 0.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  el('text', { x: cx + fs * 0.7, y: cy + fs * 0.36, 'text-anchor': 'middle', 'font-size': fs, 'font-weight': 700, fill: C.encre }, g, texte);
  return g;
}
const paquet = (parent, r, couleur) => el('circle', { r, fill: couleur, opacity: 0 }, parent);
function surChemin(c, path, f, visible = true) {
  const q = point(path, f);
  c.setAttribute('cx', q.x); c.setAttribute('cy', q.y);
  c.setAttribute('opacity', visible ? 1 : 0);
}

/* ================= légendes ================= */
const LEG = [
  [6.4, 11.2, 'Le problème', 'Avec un WAN classique (MPLS), tout passe par le siège.'],
  [11.6, 15.8, 'Le problème', 'Si le siège tombe, tout tombe.'],
  [16.5, 21.0, 'La solution', 'Le SD-WAN donne plusieurs chemins à chaque site.'],
  [21.3, 25.6, 'La solution', 'Il mesure chaque lien et choisit le meilleur.'],
  [26.6, 32.6, 'La maquette', 'Un FortiGate au centre, simulé dans GNS3.'],
  [33.4, 39.6, 'Le réseau local', 'Le FortiGate attribue les adresses du réseau local (DHCP).'],
  [40.4, 44.9, 'Le tunnel IPsec', 'Vers R1, les données passent dans un tunnel chiffré.'],
  [45.2, 48.6, 'Le tunnel IPsec', 'Le test passe : les deux réseaux communiquent.'],
  [49.4, 53.6, 'Le VRF', 'Sur R2, un VRF isole un environnement, avec sa propre table de routage.'],
  [53.9, 56.6, 'Le VRF', 'Le test passe aussi depuis le VRF.'],
  [57.4, 63.6, 'Internet direct', 'Vers Internet, le trafic sort directement. Le NAT traduit l’adresse.'],
  [64.4, 68.0, 'La zone SD-WAN', 'Les liens Internet et IPsec forment la zone SD-WAN.'],
  [68.2, 71.6, 'La zone SD-WAN', 'Des sondes SLA mesurent chaque lien : leur configuration est lancée.'],
];
/* l'étiquette reste en place tant que la rubrique ne change pas */
const RUB = [];
for (const [a, b, r] of LEG) { const der = RUB[RUB.length - 1]; if (der && der.r === r) der.b = b; else RUB.push({ a, b, r }); }
RUB.push({ a: 72.5, b: 77.8, r: 'Le bilan' });

const gLeg = el('g');
const legEt = el('text', { x: 960, y: 918, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, 'letter-spacing': 4.5, fill: C.indigo }, gLeg);
const legTx = el('text', { x: 960, y: 985, 'text-anchor': 'middle', 'font-size': 46, 'font-weight': 500, fill: C.blanc }, gLeg);

/* ================= 1. titre ================= */
const g1 = el('g');
const t1sur = el('text', { x: 960, y: 372, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 600, 'letter-spacing': 5, fill: C.gris }, g1, 'RAPPORT DE PROJET · 2025–2026');
const t1a = el('text', { x: 960, y: 590, 'text-anchor': 'middle', 'font-size': 230, fill: C.blanc, style: 'font-family: Instru' }, g1, 'SD-WAN');
const t1l = ligne(g1, 'M380 652 H1540', C.peche, 6);
const t1n1 = el('circle', { cx: 380, cy: 652, r: 16, fill: C.peche }, g1);
const t1n2 = el('circle', { cx: 1540, cy: 652, r: 16, fill: C.peche }, g1);
const t1p = paquet(g1, 11, C.sauge);
const t1b = el('text', { x: 960, y: 790, 'text-anchor': 'middle', 'font-size': 104, fill: C.indigo, style: 'font-family: InstruI' }, g1, 'avec Fortinet');

/* ================= 2 et 3. WAN classique puis SD-WAN ================= */
const g2 = el('g');
const ag = [560, 960, 1360].map((x) => ({ x, y: 730 }));
const g2l = el('g', {}, g2);
const g3l = el('g', {}, g2);
const l2 = ag.map((a) => ligne(g2l, `M${a.x} 682 C${a.x} 560 960 520 960 412`, C.peche, 6));
const l2i = ligne(g2l, 'M1080 360 H1420', C.peche, 6);
const siege = boite(g2, 960, 360, 240, 104, 'Siège', { fs: 36 });
const croixF = el('circle', { cx: 1080, cy: 308, r: 30, fill: C.terre, opacity: 0 }, g2);
const croix = el('path', { d: 'M1068 296 L1092 320 M1092 296 L1068 320', stroke: C.encre, 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none', pathLength: 1 }, g2);
const net2 = el('g', {}, g2);
el('circle', { cx: 1500, cy: 360, r: 82, fill: C.peche }, net2);
el('text', { x: 1500, y: 371, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: C.encre }, net2, 'Internet');
const p2 = Array.from({ length: 12 }, () => paquet(g2, 10, C.indigo));
/* SD-WAN : chaque agence a deux chemins directs */
const net3 = el('g', {}, g2);
el('circle', { cx: 690, cy: 330, r: 82, fill: C.peche }, net3);
el('text', { x: 690, y: 341, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 700, fill: C.encre }, net3, 'Internet');
const cloud = boite(g2, 1240, 330, 330, 104, 'Applications cloud', { fs: 30 });
const l3 = [];
ag.forEach((a) => {
  l3.push(ligne(g3l, `M${a.x} 682 C${a.x} 540 690 520 690 412`, C.peche, 5));
  l3.push(ligne(g3l, `M${a.x} 682 C${a.x} 540 1240 520 1240 382`, C.peche, 5));
});
const p3 = Array.from({ length: 12 }, () => paquet(g2, 9, C.sauge));
const metr = el('g', {}, g2);
const mesures = ['Latence', 'Gigue', 'Pertes'].map((m, i) => {
  const g = el('g', {}, metr);
  const x = 1700, y = 470 + i * 62;
  el('rect', { x: x - 120, y: y - 24, width: 300, height: 48, rx: 24, fill: C.carte, stroke: C.trait, 'stroke-width': 2 }, g);
  el('text', { x: x - 96, y: y + 9, 'font-size': 24, 'font-weight': 600, fill: C.blanc }, g, m);
  const barre = el('rect', { x: x + 40, y: y - 6, width: 0, height: 12, rx: 6, fill: C.sauge }, g);
  return { g, barre };
});
const agences = ag.map((a) => boite(g2, a.x, a.y, 220, 96, 'Agence', { fs: 30 }));

/* ================= 4 à 9. la maquette ================= */
const gT = el('g', { transform: 'translate(295 52) scale(1.75)' });
const T = {
  lan: 'M118 230 H236', inet: 'M364 206 C430 150 470 74 516 74', ipsec: 'M364 230 H500', r1: 'M584 230 H650',
  vrf: 'M364 254 C430 310 460 390 500 390', r2: 'M584 390 H650',
};
const tube = el('path', { d: T.ipsec, fill: 'none', stroke: C.indigo, 'stroke-width': 30, 'stroke-linecap': 'round', opacity: 0 }, gT);
const plan = el('rect', { x: 484, y: 342, width: 268, height: 100, rx: 24, fill: '#B9C7A514', stroke: C.sauge, 'stroke-width': 2, 'stroke-dasharray': '8 6', opacity: 0 }, gT);
const planT = el('text', { x: 618, y: 330, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: C.sauge, opacity: 0 }, gT, 'VRF : table de routage séparée');
const zone = el('rect', { x: 374, y: 50, width: 122, height: 208, rx: 24, fill: '#9EAEFF12', stroke: C.indigo, 'stroke-width': 2, 'stroke-dasharray': '8 6', opacity: 0 }, gT);
const zoneT = el('text', { x: 435, y: 38, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, fill: C.indigo, opacity: 0 }, gT, 'Zone SD-WAN');
const br = {};
const lt = {};
for (const k of ['lan', 'inet', 'ipsec', 'r1', 'vrf', 'r2']) lt[k] = ligne(gT, T[k], C.peche, k === 'ipsec' ? 6 : 4);
const chVrf = el('path', { d: 'M694 390 H500 C460 390 430 310 364 254 L300 230 H70', fill: 'none', stroke: 'none' }, gT);
const chLan = el('path', { d: 'M70 230 H300', fill: 'none', stroke: 'none' }, gT);
const chNet = el('path', { d: 'M300 230 L364 206 C430 150 470 74 516 74 L560 74', fill: 'none', stroke: 'none' }, gT);
const chR1 = el('path', { d: 'M500 230 H694', fill: 'none', stroke: 'none' }, gT);
const pqA = paquet(gT, 9, C.indigo), pqB = paquet(gT, 9, C.sauge), pqC = paquet(gT, 9, C.sauge);
const sonde1 = paquet(gT, 6, C.sauge), sonde2 = paquet(gT, 6, C.sauge);
const env = el('g', { opacity: 0 }, gT);
el('rect', { x: -21, y: -14, width: 42, height: 28, rx: 7, fill: C.indigo, stroke: C.encre, 'stroke-width': 2 }, env);
el('path', { d: 'M-21 -10 L0 4 L21 -10', fill: 'none', stroke: C.encre, 'stroke-width': 2, 'stroke-linejoin': 'round' }, env);
/* équipements */
br.lan = el('g', {}, gT); const pc3 = boite(br.lan, 70, 230, 96, 60, 'PC3', { fs: 18, r: 14 });
const capLan = el('text', { x: 70, y: 288, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 600, fill: C.gris }, br.lan, 'Réseau local');
br.inet = el('g', {}, gT); el('circle', { cx: 560, cy: 74, r: 44, fill: C.peche }, br.inet); el('text', { x: 560, y: 80, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 700, fill: C.encre }, br.inet, 'Internet');
br.ipsec = el('g', {}, gT); const r1 = boite(br.ipsec, 542, 230, 84, 60, 'R1', { fs: 18, r: 14 }); const pc1 = boite(br.ipsec, 694, 230, 88, 52, 'PC1', { fs: 18, r: 14 });
br.vrf = el('g', {}, gT); const r2 = boite(br.vrf, 542, 390, 84, 60, 'R2', { fs: 18, r: 14 }); const pc2 = boite(br.vrf, 694, 390, 88, 52, 'PC2', { fs: 18, r: 14 });
const fgG = el('g', {}, gT);
const onde = el('circle', { cx: 300, cy: 230, r: 64, fill: 'none', stroke: C.indigo, 'stroke-width': 2, opacity: 0 }, fgG);
const fg = boite(fgG, 300, 230, 128, 128, 'FortiGate', { fond: C.indigo, fs: 21, r: 30, poids: 800 });
const fgSous = el('text', { x: 300, y: 330, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 600, fill: C.gris, opacity: 0 }, gT, 'FortiOS 7.4 · GNS3');
const adr = pastille(gT, 70, 172, 'Adresse reçue', { fs: 15 });
const ok1 = reussite(gT, 650, 296, 'Ping PC3 → PC1 réussi');
const ok2 = reussite(gT, 118, 330, 'Ping PC2 → PC3 réussi');
const priv = pastille(gT, 300, 138, 'Adresse privée', { fs: 15, fond: C.peche });
const pub = pastille(gT, 300, 138, 'Adresse publique', { fs: 15, fond: C.sauge });
const nat = pastille(gT, 186, 138, 'NAT', { fs: 15, fond: C.indigo });
const sla = [pastille(gT, 435, 100, 'SLA', { fs: 14, fond: C.indigo }), pastille(gT, 435, 196, 'SLA', { fs: 14, fond: C.indigo })];
const m9 = ['Latence', 'Gigue', 'Pertes'].map((m, i) => pastille(gT, 640 + 0, 140 + i * 0, m, { fs: 13, fond: C.carte, coul: C.blanc }));
m9.forEach((m) => { m.rect.setAttribute('stroke', C.gris); m.rect.setAttribute('stroke-width', 1.2); });

/* ================= 10. bilan ================= */
const g10 = el('g');
function carte(x, titre, couleur, lignes) {
  const g = el('g', {}, g10);
  el('rect', { x, y: 300, width: 660, height: 380, rx: 36, fill: C.carte, stroke: C.trait, 'stroke-width': 2 }, g);
  el('text', { x: x + 56, y: 400, 'font-size': 72, fill: couleur, style: 'font-family: Instru' }, g, titre);
  const items = lignes.map((l, i) => {
    const gi = el('g', {}, g);
    el('circle', { cx: x + 70, cy: 492 + i * 92, r: 11, fill: couleur }, gi);
    el('text', { x: x + 102, y: 503 + i * 92, 'font-size': 32, 'font-weight': 500, fill: C.blanc }, gi, l);
    return gi;
  });
  return { g, items };
}
const cTeste = carte(270, 'Testé', C.sauge, ['Ping à travers le tunnel IPsec', 'Ping depuis le VRF']);
const cCours = carte(990, 'En cours', C.indigo, ['Optimisation des règles SD-WAN', 'Tests avancés de bascule']);

/* ================= 11. fin ================= */
const g11 = el('g');
const f1 = el('text', { x: 960, y: 500, 'text-anchor': 'middle', 'font-size': 150, fill: C.blanc, style: 'font-family: Instru' }, g11, 'SD-WAN Fortinet');
const fl = ligne(g11, 'M640 560 H1280', C.peche, 5);
const f2 = el('text', { x: 960, y: 650, 'text-anchor': 'middle', 'font-size': 40, 'font-weight': 600, fill: C.peche }, g11, 'Thierno Abdoulaye Sall');
const f3 = el('text', { x: 960, y: 706, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 500, fill: C.gris }, g11, 'Élève ingénieur à l’ESP Dakar · projet en groupe de quatre');
const f4 = el('text', { x: 960, y: 800, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 600, fill: C.indigo }, g11, 'Le rapport complet est sur le site');

/* niveau de chaque branche selon la scène (1 = allumée, bas = estompée) */
const SC = [[33, { inet: 0, ipsec: 0, vrf: 0 }], [40, { inet: 0, vrf: 0 }], [49, { inet: 0, ipsec: 0 }], [57, { ipsec: 0, vrf: 0 }], [64, { vrf: 0 }]];
function niveau(b, t) {
  let v = 1;
  for (const [debut, eteint] of SC) {
    const cible = b in eteint ? 0.16 : 1;
    v = L(v, cible, eio(pr(t, debut - 0.3, debut + 0.4)));
  }
  return L(v, 1, eio(pr(t, 71.6, 72.2)));
}

function rendu(t, h = t) {
  /* légende */
  const l = LEG.find(([a, b]) => t >= a - 0.1 && t <= b + 0.1);
  if (l) {
    const v = fen(t, l[0], l[1], 0.45, 0.35);
    legTx.textContent = l[3];
    pose(legTx, { o: v, y: (1 - eo(pr(t, l[0], l[0] + 0.5))) * 22 });
  } else legTx.setAttribute('opacity', 0);
  const r = RUB.find((x) => t >= x.a - 0.1 && t <= x.b + 0.1);
  if (r) { legEt.textContent = r.r.toUpperCase(); legEt.setAttribute('opacity', fen(t, r.a - 0.15, r.b, 0.4, 0.35).toFixed(3)); } else legEt.setAttribute('opacity', 0);

  /* 1. titre */
  const v1 = 1 - eio(pr(t, 5.3, 6.1));
  g1.setAttribute('opacity', v1);
  g1.style.display = t < 6.2 ? '' : 'none';
  if (t < 6.2) {
    tracer(t1l, eio(pr(t, 0.3, 1.5)));
    pose(t1n1, { o: eo(pr(t, 0.2, 0.5)), s: L(0.4, 1, ressort(pr(t, 0.2, 0.9))), cx: 380, cy: 652 });
    pose(t1n2, { o: eo(pr(t, 1.3, 1.6)), s: L(0.4, 1, ressort(pr(t, 1.3, 2.0))), cx: 1540, cy: 652 });
    pose(t1a, { o: eo(pr(t, 0.7, 1.5)), y: (1 - eo(pr(t, 0.7, 1.7))) * 70 });
    pose(t1b, { o: eo(pr(t, 1.4, 2.2)), y: (1 - eo(pr(t, 1.4, 2.4))) * -40 });
    pose(t1sur, { o: eo(pr(t, 1.9, 2.6)) * 0.95, y: (1 - eo(pr(t, 1.9, 2.8))) * 16 });
    const u = ((h - 2.4) % 1.8) / 1.8;
    if (t > 2.4) { t1p.setAttribute('cx', L(380, 1540, eio(u))); t1p.setAttribute('cy', 652); t1p.setAttribute('opacity', Math.sin(Math.PI * u).toFixed(3)); } else t1p.setAttribute('opacity', 0);
  }

  /* 2 et 3 */
  const on2 = t > 6 && t < 26.3;
  g2.style.display = on2 ? '' : 'none';
  if (on2) {
    const v2 = eo(pr(t, 6.0, 6.6)) * (1 - eio(pr(t, 25.3, 26.2)));
    g2.setAttribute('opacity', v2);
    /* WAN classique */
    const vieux = 1 - eio(pr(t, 15.4, 16.3));
    g2l.setAttribute('opacity', vieux);
    l2.forEach((p, i) => tracer(p, eio(pr(t, 6.6 + i * 0.12, 7.6 + i * 0.12))));
    tracer(l2i, eio(pr(t, 7.2, 8.0)));
    const tombe = eio(pr(t, 11.4, 11.9));
    pose(siege.g, { o: eo(pr(t, 6.2, 6.7)) * vieux, s: L(0.85, 1, ressort(pr(t, 6.2, 7.1))) * (1 - 0.04 * Math.sin(Math.PI * pr(t, 11.4, 11.8))), cx: 960, cy: 360 });
    siege.rect.setAttribute('fill', tombe > 0.5 ? C.trait : C.peche);
    siege.rect.setAttribute('stroke', C.terre); siege.rect.setAttribute('stroke-width', tombe * 4);
    siege.tx.setAttribute('fill', tombe > 0.5 ? C.gris : C.encre);
    tracer(croix, eio(pr(t, 11.8, 12.3))); croix.setAttribute('opacity', vieux);
    pose(croixF, { o: eo(pr(t, 11.5, 11.8)) * vieux, s: L(0.4, 1, ressort(pr(t, 11.5, 12.3))), cx: 1080, cy: 308 });
    l2.concat([l2i]).forEach((p) => p.setAttribute('stroke', tombe > 0.5 ? C.trait : C.peche));
    pose(net2, { o: eo(pr(t, 7.4, 7.9)) * vieux * L(1, 0.35, tombe), s: L(0.85, 1, ressort(pr(t, 7.4, 8.3))), cx: 1500, cy: 360 });
    p2.forEach((c, k) => {
      const ts = 7.8 + k * 0.4, u = (t - ts) / 1.4;
      if (u <= 0 || u >= 1 || ts > 11.2) { c.setAttribute('opacity', 0); return; }
      const i = k % 3;
      if (u < 0.55) surChemin(c, l2[i], u / 0.55); else surChemin(c, l2i, (u - 0.55) / 0.45);
      if (t > 11.4) c.setAttribute('opacity', 0);
    });
    /* SD-WAN */
    const neuf = eo(pr(t, 16.0, 16.7));
    g3l.setAttribute('opacity', neuf);
    l3.forEach((p, i) => { tracer(p, eio(pr(t, 16.2 + i * 0.1, 17.2 + i * 0.1))); });
    pose(net3, { o: neuf, s: L(0.85, 1, ressort(pr(t, 16.0, 16.9))), cx: 690, cy: 330 });
    pose(cloud.g, { o: eo(pr(t, 16.3, 16.9)), s: L(0.85, 1, ressort(pr(t, 16.3, 17.2))), cx: 1240, cy: 330 });
    const choix = eio(pr(t, 22.4, 23.0));
    l3.forEach((p, i) => {
      const actif = i === 3; /* agence du milieu, vers le cloud */
      p.setAttribute('stroke', actif && choix > 0 ? C.sauge : C.peche);
      p.setAttribute('stroke-width', actif ? L(5, 9, choix) : 5);
      p.setAttribute('opacity', actif || i === 2 ? 1 : L(1, 0.45, choix));
    });
    p3.forEach((c, k) => {
      const ts = 17.6 + k * 0.62, u = (t - ts) / 1.2;
      if (u <= 0 || u >= 1 || t > 25.4) { c.setAttribute('opacity', 0); return; }
      let i = k % 6; if (t > 22.6 && (i === 2)) i = 3;
      surChemin(c, l3[i], eio(u));
      c.setAttribute('opacity', Math.min(1, Math.sin(Math.PI * u) * 2).toFixed(3));
    });
    pose(metr, { o: fen(t, 21.4, 25.4, 0.5, 0.5), x: (1 - eo(pr(t, 21.4, 22.1))) * 40 });
    mesures.forEach((m, i) => m.barre.setAttribute('width', 120 * eio(pr(t, 21.8 + i * 0.2, 22.6 + i * 0.2)) * [0.45, 0.3, 0.2][i] / 0.45));
    agences.forEach((a, i) => {
      const o = eo(pr(t, 6.3 + i * 0.12, 6.8 + i * 0.12)) * L(1, 0.4, tombe * (1 - neuf));
      pose(a.g, { o, s: L(0.85, 1, ressort(pr(t, 6.3 + i * 0.12, 7.2 + i * 0.12))), cx: a.x, cy: a.y });
    });
  }

  /* 4 à 9. maquette */
  const onT = t > 26 && t < 72.4;
  gT.style.display = onT ? '' : 'none';
  if (onT) {
    const sortie = eio(pr(t, 71.5, 72.3));
    gT.setAttribute('opacity', (eo(pr(t, 26.0, 26.5)) * (1 - sortie)).toFixed(3));
    gT.setAttribute('transform', `translate(${295 + sortie * 0} ${52 - sortie * 30}) scale(${1.75 - sortie * 0.08})`);
    pose(fgG, { o: eo(pr(t, 26.2, 26.6)), s: L(0.6, 1, ressort(pr(t, 26.2, 27.3))), cx: 300, cy: 230 });
    const ondeU = ((h - 27.2) % 2.2) / 2.2;
    onde.setAttribute('opacity', t > 27.2 && t < 33 ? ((1 - ondeU) * 0.9).toFixed(3) : 0);
    onde.setAttribute('r', L(64, 120, eo(ondeU)));
    fgSous.setAttribute('opacity', fen(t, 28.6, 33.2, 0.5, 0.5).toFixed(3));
    const ordre = { lan: 26.7, inet: 27.1, ipsec: 27.5, r1: 27.9, vrf: 28.3, r2: 28.7 };
    for (const k in ordre) tracer(lt[k], eio(pr(t, ordre[k], ordre[k] + 0.7)));
    const nd = (g, cx, cy, a) => pose(g, { o: eo(pr(t, a, a + 0.35)), s: L(0.7, 1, ressort(pr(t, a, a + 0.8))), cx, cy });
    nd(pc3.g, 70, 230, 27.1); capLan.setAttribute('opacity', eo(pr(t, 27.4, 27.8)));
    nd(r1.g, 542, 230, 28.1); nd(pc1.g, 694, 230, 28.5); nd(r2.g, 542, 390, 28.9); nd(pc2.g, 694, 390, 29.3);
    const netG = br.inet; pose(netG, { o: eo(pr(t, 27.6, 27.95)) * niveau('inet', t), s: L(0.7, 1, ressort(pr(t, 27.6, 28.4))), cx: 560, cy: 74 });
    br.lan.setAttribute('opacity', niveau('lan', t)); lt.lan.setAttribute('opacity', niveau('lan', t));
    br.ipsec.setAttribute('opacity', niveau('ipsec', t)); lt.ipsec.setAttribute('opacity', niveau('ipsec', t)); lt.r1.setAttribute('opacity', niveau('ipsec', t));
    br.vrf.setAttribute('opacity', niveau('vrf', t)); lt.vrf.setAttribute('opacity', niveau('vrf', t)); lt.r2.setAttribute('opacity', niveau('vrf', t));
    lt.inet.setAttribute('opacity', niveau('inet', t));
    [pqA, pqB, pqC, sonde1, sonde2].forEach((c) => c.setAttribute('opacity', 0));
    env.setAttribute('opacity', 0);

    /* 5. DHCP */
    if (t > 33.7 && t < 34.9) surChemin(pqA, chLan, eio(pr(t, 33.8, 34.8)));
    if (t > 35.1 && t < 36.3) surChemin(pqB, chLan, 1 - eio(pr(t, 35.2, 36.2)));
    pose(adr.g, { o: fen(t, 36.1, 39.8, 0.35, 0.4), s: L(0.6, 1, ressort(pr(t, 36.1, 36.9))), cx: 70, cy: 172 });

    /* 6. IPsec */
    tube.setAttribute('opacity', (fen(t, 40.2, 48.8, 0.6, 0.6) * 0.3).toFixed(3));
    if (t > 40.7 && t < 41.9) surChemin(pqA, chLan, eio(pr(t, 40.8, 41.8)));
    if (t > 41.8 && t < 44.8) {
      const f = eio(pr(t, 42.2, 44.4));
      const q = L(364, 500, f);
      const sz = Math.min(eo(pr(t, 41.8, 42.2)), 1 - eo(pr(t, 44.4, 44.75)));
      env.setAttribute('opacity', 1);
      env.setAttribute('transform', `translate(${q} 230) scale(${Math.max(0.001, sz)})`);
    }
    if (t > 44.6 && t < 45.6) surChemin(pqA, chR1, L(0.43, 1, eio(pr(t, 44.7, 45.5))));
    pc1.rect.setAttribute('fill', t > 45.4 && t < 46.2 ? C.sauge : C.peche);
    pose(ok1, { o: fen(t, 45.6, 48.8, 0.35, 0.4), s: L(0.6, 1, ressort(pr(t, 45.6, 46.4))), cx: 650, cy: 296 });

    /* 7. VRF */
    plan.setAttribute('opacity', fen(t, 49.3, 56.9, 0.6, 0.5).toFixed(3));
    planT.setAttribute('opacity', fen(t, 50.0, 56.9, 0.5, 0.5).toFixed(3));
    if (t > 50.9 && t < 54.1) surChemin(pqB, chVrf, eio(pr(t, 51.0, 54.0)));
    pc3.rect.setAttribute('fill', (t > 53.9 && t < 54.7) || (t > 36.1 && t < 36.8) ? C.sauge : C.peche);
    pose(ok2, { o: fen(t, 54.2, 56.9, 0.35, 0.4), s: L(0.6, 1, ressort(pr(t, 54.2, 55.0))), cx: 118, cy: 330 });

    /* 8. Internet direct et NAT */
    if (t > 57.5 && t < 58.7) surChemin(pqA, chLan, eio(pr(t, 57.6, 58.6)));
    const bascule = eio(pr(t, 59.4, 59.8));
    pose(priv.g, { o: fen(t, 58.4, 63.8, 0.35, 0.4) * (1 - bascule), s: L(0.6, 1, ressort(pr(t, 58.4, 59.1))), y: -bascule * 12, cx: 300, cy: 138 });
    pose(pub.g, { o: fen(t, 59.4, 63.8, 0.35, 0.4), y: (1 - bascule) * 12, cx: 300, cy: 138 });
    pose(nat.g, { o: fen(t, 59.2, 63.8, 0.35, 0.4), s: L(0.6, 1, ressort(pr(t, 59.2, 60.0))), cx: 186, cy: 138 });
    if (t > 59.9 && t < 61.4) surChemin(pqC, chNet, eio(pr(t, 60.0, 61.3)));

    /* 9. zone SD-WAN et sondes SLA */
    zone.setAttribute('opacity', fen(t, 64.3, 71.6, 0.6, 0.5).toFixed(3));
    zone.setAttribute('transform', `translate(435 154) scale(${L(0.94, 1, eo(pr(t, 64.3, 65.2)))}) translate(-435 -154)`);
    zoneT.setAttribute('opacity', fen(t, 64.8, 71.6, 0.5, 0.5).toFixed(3));
    if (t > 65.6 && t < 71.4) {
      const u1 = ((h - 65.6) % 1.6) / 1.6, u2 = ((h - 66.2) % 1.6) / 1.6;
      surChemin(sonde1, lt.inet, u1 < 0.5 ? u1 * 2 : 2 - u1 * 2);
      if (t > 66.2) surChemin(sonde2, lt.ipsec, u2 < 0.5 ? u2 * 2 : 2 - u2 * 2);
    }
    sla.forEach((p, i) => pose(p.g, { o: fen(t, 68.2 + i * 0.2, 71.6, 0.35, 0.4), s: L(0.6, 1, ressort(pr(t, 68.2 + i * 0.2, 69.0 + i * 0.2))), cx: 435, cy: i ? 196 : 100 }));
    m9.forEach((p, i) => pose(p.g, { o: fen(t, 69.0 + i * 0.18, 71.6, 0.35, 0.4), y: i * 40 - 40 + (1 - eo(pr(t, 69.0 + i * 0.18, 69.6 + i * 0.18))) * 10, cx: 640, cy: 140 }));
  }

  /* 10. bilan */
  const on10 = t > 72 && t < 78.3;
  g10.style.display = on10 ? '' : 'none';
  if (on10) {
    g10.setAttribute('opacity', (1 - eio(pr(t, 77.4, 78.2))).toFixed(3));
    [cTeste, cCours].forEach((c, k) => {
      pose(c.g, { o: eo(pr(t, 72.3 + k * 0.25, 72.9 + k * 0.25)), y: (1 - eo(pr(t, 72.3 + k * 0.25, 73.2 + k * 0.25))) * 50 });
      c.items.forEach((it, i) => pose(it, { o: eo(pr(t, 73.2 + k * 0.6 + i * 0.3, 73.6 + k * 0.6 + i * 0.3)), x: (1 - eo(pr(t, 73.2 + k * 0.6 + i * 0.3, 73.9 + k * 0.6 + i * 0.3))) * 24 }));
    });
  }

  /* 11. fin */
  const on11 = t > 78;
  g11.style.display = on11 ? '' : 'none';
  if (on11) {
    pose(f1, { o: eo(pr(t, 78.3, 79.1)), y: (1 - eo(pr(t, 78.3, 79.3))) * 50 });
    tracer(fl, eio(pr(t, 78.8, 79.8)));
    pose(f2, { o: eo(pr(t, 79.3, 79.9)), y: (1 - eo(pr(t, 79.3, 80.0))) * 16 });
    pose(f3, { o: eo(pr(t, 79.6, 80.2)), y: (1 - eo(pr(t, 79.6, 80.3))) * 16 });
    pose(f4, { o: eo(pr(t, 80.0, 80.6)), y: (1 - eo(pr(t, 80.0, 80.7))) * 16 });
    g11.setAttribute('opacity', 1);
  }
}

window.DUREE = DUREE;
window.rendu = rendu;
/* aperçu dans un navigateur : ?t=40 ou ?jouer */
const q = new URLSearchParams(location.search);
document.fonts.ready.then(() => {
  if (q.has('jouer')) { const d = performance.now(); const f = () => { const t = (performance.now() - d) / 1000; rendu(t % DUREE); requestAnimationFrame(f); }; f(); }
  else rendu(parseFloat(q.get('t') || '0'));
});
