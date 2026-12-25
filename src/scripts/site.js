/* Code commun aux pages : menu, feuilles qui glissent, transitions.
   Repris de maquette/js/site.js. Ce qui change :
   - les parties sont les enfants de <main> (et non plus de la racine), pour
     garder un vrai repère « contenu principal » ;
   - les liens internes sont des adresses Astro (/projets/) et non plus des
     fichiers .html ;
   - une ancre dans l'adresse (/#parcours) ouvre directement la bonne partie ;
   - sur téléphone, un bouton Menu déplie les rubriques (menu()) ;
   - la couleur de la dernière onde est retenue pour la page suivante, qui
     s'ouvre en la levant (public/entree.js et site.css).

   Dans le HTML :
   data-ref="nom"            appelle this.nom(element) au demarrage
   data-bind="attribut:cle"  suit une valeur de renderVals()
   data-do="evenement:cle"   appelle une fonction de renderVals() */
export class Site {
  state = {};
  start() {
    document.querySelectorAll('[data-ref]').forEach((el) => this.lire(el.dataset.ref)(el));
    document.querySelectorAll('[data-do]').forEach((el) => el.dataset.do.split(' ').forEach((x) => {
      const [ev, cle] = x.split(':');
      el.addEventListener(ev, (e) => this.lire(cle)(e));
    }));
    this.peindre();
    this.componentDidMount();
  }
  lire(cle) { return cle.split('.').reduce((o, k) => (o == null ? o : o[k]), this.renderVals()); }
  setState(x) { this.state = { ...this.state, ...x }; this.peindre(); }
  peindre() {
    const vals = this.renderVals();
    document.querySelectorAll('[data-bind]').forEach((el) => el.dataset.bind.split(' ').forEach((x) => {
      const i = x.lastIndexOf(':'), nom = x.slice(0, i);
      const v = x.slice(i + 1).split('.').reduce((o, k) => (o == null ? o : o[k]), vals);
      if (nom.startsWith('--')) el.style.setProperty(nom, v);
      else if (v == null) el.removeAttribute(nom);
      else el.setAttribute(nom, v);
    }));
  }
  renderVals() { return { navRef: this.navRef, v1: this.v1, v2: this.v2, v3: this.v3 }; }
  navRef = (el) => { this.nav = el; };
  v1 = (el) => { this.w1 = el; };
  v2 = (el) => { this.w2 = el; };
  v3 = (el) => { this.w3 = el; };
  componentDidMount() {
    const root = this.nav && this.nav.parentElement;
    const main = root && root.querySelector('main');
    if (!main) return;
    this.root = root;
    this.calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.sheets = Array.from(main.children).filter((s) => s.tagName === 'SECTION' || s.classList.contains('fe'));
    this.ease = 'cubic-bezier(.16,.84,.24,1)';
    this.preparerMenu();
    /* retour arrière : la page revient du cache avec les ondes encore posées */
    window.addEventListener('pageshow', (e) => { if (e.persisted) this.nettoyer(); });
    this.onScroll = () => this.follow();
    this.onSize = () => { this.stack(); this.follow(); };
    this.onClick = (e) => this.click(e);
    this.onFocus = (e) => { if (e.target.matches && e.target.matches(':focus-visible')) this.uncover(e.target); };
    window.addEventListener('scroll', this.onScroll, true);
    window.addEventListener('resize', this.onSize);
    this.calm.addEventListener('change', this.onSize);
    root.addEventListener('click', this.onClick, true);
    root.addEventListener('focusin', this.onFocus);
    this.sizes = new ResizeObserver(this.onSize);
    this.sheets.forEach((s) => this.sizes.observe(s));
    this.stack();
    const ancre = decodeURIComponent(location.hash.slice(1));
    const but = this.vers() || ancre;
    const cible = but && this.sheets.find((s) => s.id === but);
    if (cible && but !== 'accueil') requestAnimationFrame(() => this.go(this.place(cible) - this.nav.offsetHeight, false));
    else this.arrive();
    this.watch();
  }
  /* Menu du téléphone : le bouton déplie toutes les rubriques en plein écran. */
  preparerMenu() {
    this.menuBt = this.nav.querySelector('.nm');
    this.menuPan = this.nav.querySelector('.np');
    if (!this.menuBt || !this.menuPan) return;
    this.menuBt.addEventListener('click', () => this.menu(!this.ouvert));
    document.addEventListener('keydown', (e) => this.toucheMenu(e));
    const etroit = window.matchMedia('(max-width: 760px)');
    etroit.addEventListener('change', () => { if (!etroit.matches) this.menu(false, true); });
  }
  menu(ouvrir, sansFocus) {
    if (!this.menuPan || ouvrir === !!this.ouvert) return;
    this.ouvert = ouvrir;
    const b = this.menuBt, p = this.menuPan;
    b.setAttribute('aria-expanded', String(ouvrir));
    b.querySelector('.nm-t').textContent = ouvrir ? 'Fermer' : 'Menu';
    /* la page derrière ne défile plus tant que le menu est ouvert */
    document.documentElement.style.overflow = ouvrir ? 'hidden' : '';
    if (!ouvrir) {
      p.hidden = true;
      if (!sansFocus) b.focus({ preventScroll: true });
      return;
    }
    p.hidden = false;
    p.scrollTop = 0;
    if (!this.calm.matches) {
      p.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 420, easing: this.ease });
      p.querySelectorAll('li, .npc').forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 70 + i * 40, easing: this.ease, fill: 'backwards' }));
    }
    p.querySelector('a').focus({ preventScroll: true });
  }
  toucheMenu(e) {
    if (!this.ouvert) return;
    if (e.key === 'Escape') { e.preventDefault(); this.menu(false); return; }
    if (e.key !== 'Tab') return;
    /* le focus reste dans le menu ouvert */
    const f = [this.menuBt, ...this.menuPan.querySelectorAll('a')];
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && (i === -1 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
  }
  /* Retient la partie de l'accueil a ouvrir apres un changement de page. */
  vers(v) {
    try {
      if (v !== undefined) { if (v) sessionStorage.setItem('vers', v); else sessionStorage.removeItem('vers'); return v; }
      const x = sessionStorage.getItem('vers');
      const accueil = this.nav.querySelector('a[href="#contact"]');
      if (accueil) sessionStorage.removeItem('vers');
      return accueil ? x : null;
    } catch (err) { return null; }
  }
  scroller() {
    let n = this.root.parentElement;
    while (n && n !== document.body && n !== document.documentElement) {
      if (/(auto|scroll)/.test(getComputedStyle(n).overflowY) && n.scrollHeight > n.clientHeight + 4) return n;
      n = n.parentElement;
    }
    return document.scrollingElement || document.documentElement;
  }
  view() { return this.scroller().clientHeight || window.innerHeight; }
  /* Chaque partie se fige quand on arrive en bas, puis la suivante glisse par-dessus. */
  stack() {
    const bar = this.nav.offsetHeight, h = this.view();
    this.sheets.forEach((s) => {
      if (this.calm.matches) { s.style.position = 'relative'; s.style.top = 'auto'; return; }
      s.style.position = 'sticky';
      s.style.top = Math.min(bar, h - s.offsetHeight) + 'px';
    });
  }
  /* Position d'une partie dans la page, meme quand elle est figee. */
  place(sheet) {
    let y = this.nav.offsetHeight;
    for (const s of this.sheets) { if (s === sheet) break; y += s.offsetHeight + (parseFloat(getComputedStyle(s.nextElementSibling || s).marginTop) || 0); }
    return y;
  }
  go(y, soft) { this.scroller().scrollTo({ top: Math.max(0, y), behavior: soft && !this.calm.matches ? 'smooth' : 'auto' }); }
  uncover(el) {
    const s = this.sheets.find((x) => x.contains(el));
    if (!s || this.calm.matches || this.sansSuivi) return;
    const y = this.place(s) + el.getBoundingClientRect().top - s.getBoundingClientRect().top;
    const top = this.scroller().scrollTop, h = this.view();
    if (y < top + 100 || y > top + h - 80) this.go(y - h * 0.4, false);
  }
  follow() {
    if (!this.nav || !this.state.sec) return;
    const line = this.nav.getBoundingClientRect().bottom + 160;
    let sec = 'accueil';
    this.sheets.forEach((s) => { if (s.id && s.getBoundingClientRect().top <= line) sec = s.id; });
    if (sec !== this.state.sec) this.setState({ sec });
  }
  click(e) {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a === this.pass || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (this.ouvert && this.menuPan.contains(a)) this.menu(false, true);
    const href = a.getAttribute('href');
    if (href.charAt(0) === '#') {
      const s = this.sheets.find((x) => '#' + x.id === href);
      if (!s) return;
      e.preventDefault(); e.stopPropagation();
      this.go(this.place(s) - this.nav.offsetHeight, true);
      /* le focus suit, pour que la touche Tab reparte de la partie atteinte */
      const cible = s.querySelector('h1, h2');
      if (cible) {
        if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
        this.sansSuivi = true; cible.focus({ preventScroll: true }); this.sansSuivi = false;
      }
      return;
    }
    /* seules les pages du site déclenchent les ondes */
    if (!/^\/[\w/-]*(#[\w-]*)?$/.test(href) || this.calm.matches) return;
    e.preventDefault(); e.stopPropagation();
    if (this.leave) return;
    this.vers(a.getAttribute('data-vers'));
    this.wave(a, e, a.getAttribute('data-fond') || '#26101C');
  }
  /* Changement de page : trois ondes partent du lien clique, la derniere a la couleur de la page suivante. */
  wave(a, e, color) {
    const w = [this.w1, this.w2, this.w3];
    const box = this.w3.parentElement; box.style.display = 'block';
    const b = this.w3.getBoundingClientRect(), r = a.getBoundingClientRect();
    const k = b.width / (this.w3.offsetWidth || 1) || 1;
    const x = ((e.clientX || r.left + r.width / 2) - b.left) / k, y = ((e.clientY || r.top + r.height / 2) - b.top) / k;
    const R = Math.hypot(Math.max(x, this.w3.offsetWidth - x), Math.max(y, this.w3.offsetHeight - y)) + 20;
    const autres = ['#8FD3CC', '#E88BA6', '#F6DBC0'].filter((c) => c.toLowerCase() !== color.toLowerCase());
    this.w1.style.background = autres[0]; this.w2.style.background = autres[1];
    this.w3.style.background = color;
    w.forEach((el, i) => el.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 500, delay: i * 80, easing: 'cubic-bezier(.6,.02,.25,1)', fill: 'both' }));
    /* la page suivante s'ouvrira en levant cette couleur */
    try { sessionStorage.setItem('onde', color); } catch (err) { /* sans effet d'arrivée */ }
    this.leave = setTimeout(() => {
      this.pass = a; a.click(); this.pass = null;
      /* filet : si la page suivante ne vient pas (hors ligne), on découvre l'ancienne */
      this.clean = setTimeout(() => this.nettoyer(), 4000);
    }, 680);
  }
  nettoyer() {
    clearTimeout(this.leave); clearTimeout(this.clean);
    this.leave = null;
    if (this.w3) { this.w3.parentElement.style.display = 'none'; [this.w1, this.w2, this.w3].forEach((el) => el.getAnimations().forEach((n) => n.cancel())); }
    this.menu(false, true);
  }
  rise(el, delay, y) {
    if (!el || this.calm.matches) return;
    el.animate([{ opacity: 0, transform: `translateY(${y || 48}px)` }, { opacity: 1, transform: 'none' }], { duration: 800, delay: delay || 0, easing: this.ease, fill: 'backwards' });
  }
  /* Ouverture de la page : le titre monte, puis le portrait et ses ondes s'ouvrent depuis le centre. */
  arrive() {
    if (this.calm.matches) return;
    const first = this.sheets[0];
    first.querySelectorAll('[data-in]').forEach((el, i) => this.rise(el, 80 + i * 90, 70));
    first.querySelectorAll('[data-zoom]').forEach((el, i) => el.animate([{ opacity: 0, transform: 'scale(.55)' }, { opacity: 1, transform: 'none' }], { duration: 1000, delay: 160 + i * 130, easing: this.ease, fill: 'backwards' }));
  }
  /* Au defilement : chaque titre, ligne et image arrive quand on l'atteint. */
  watch() {
    this.seen = new IntersectionObserver((list) => {
      let i = 0;
      list.forEach((x) => {
        if (!x.isIntersecting) return;
        this.seen.unobserve(x.target);
        if (this.calm.matches || !this.moved) return;
        if (x.target.hasAttribute('data-trace')) x.target.animate([{ clipPath: 'inset(-40px 110% -40px -10%)' }, { clipPath: 'inset(-40px -10% -40px -10%)' }], { duration: 1500, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'backwards' });
        else this.rise(x.target, Math.min(i++, 5) * 80);
      });
    });
    const start = () => {
      if (this.moved) return;
      this.moved = true;
      const h = window.innerHeight;
      this.sheets.slice(1).forEach((s) => s.querySelectorAll('h2,h3,.lig,.pas,.ent,[data-trace]').forEach((el) => { if (el.getBoundingClientRect().top > h) this.seen.observe(el); }));
    };
    window.addEventListener('scroll', start, { capture: true, once: true });
  }
}
