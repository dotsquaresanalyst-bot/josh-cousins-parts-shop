class Component extends PageComponent {
  constructor(props) {
    super(props);
    this.IMG = {"bearing": "img/bearing.webp", "oilfilter": "img/oilfilter.webp", "airfilter": "img/airfilter.webp", "vbelt": "img/vbelt.webp", "ptoshaft": "img/ptoshaft.webp", "chain": "img/chain.webp", "tine": "img/tine.webp", "toplink": "img/toplink.webp", "hose": "img/hose.webp", "coupling": "img/coupling.webp", "bolts": "img/bolts.webp", "battery": "img/battery.webp", "beacon": "img/beacon.webp", "worklight": "img/worklight.webp", "mowerblade": "img/mowerblade.webp", "sparkplug": "img/sparkplug.webp", "grease": "img/grease.webp", "hub": "img/hub.webp", "agri": "img/agri.webp", "tractor": "img/tractor.webp", "hydr": "img/hydr.webp", "garden": "img/garden.webp", "work": "img/work.webp", "plant": "img/plant.webp"};
    // Sample catalogue: names, part numbers, prices (ex. VAT) and stock are placeholders until the Kramp feed is connected.
    const P = (id, no, name, ex, st, g) => ({ id, no, name, ex, st, g, img: this.IMG[id] });
    this.P = [
      P('oilfilter', 'CP-10482', 'Spin-on engine oil filter', 8.17, 'in', 0), P('airfilter', 'CP-10517', 'Outer air filter element', 20.42, 'in', 0), P('battery', 'CP-11830', '12V 100Ah starter battery', 80, 'lo', 0), P('beacon', 'CP-12064', 'LED amber beacon, 12/24V', 26.63, 'in', 0),
      P('ptoshaft', 'CP-20115', 'PTO shaft with guard, 6‑spline, 1010mm', 98.29, 'in', 1), P('bearing', 'CP-20631', 'Deep groove ball bearing, 25 x 52 x 15mm', 5.79, 'in', 1), P('vbelt', 'CP-20877', 'Cogged V-belt, 17 x 1250mm', 11.21, 'in', 1), P('chain', 'CP-21040', 'Roller chain, 3/4in pitch, 5m box', 32, 'lo', 1),
      P('hose', 'CP-30228', 'Hydraulic hose, 1/2in, 2m', 19.96, 'in', 2), P('coupling', 'CP-30304', 'Quick-release coupling set, 1/2in', 14.13, 'in', 2), P('toplink', 'CP-30519', 'Hitch pin with linch pin, 19mm', 6.63, 'in', 2), P('bolts', 'CP-31002', 'M16 bolt, nut and washer pack', 9.96, 'bo', 2),
      P('mowerblade', 'CP-40116', 'Mower blade pair, 102cm deck', 28.29, 'in', 3), P('sparkplug', 'CP-40233', 'Spark plugs, pack of 2', 5.42, 'in', 3), P('grease', 'CP-50710', 'EP2 grease cartridges, 400g, pack of 3', 11.63, 'in', 3), P('worklight', 'CP-50844', 'LED work light, 40W flood', 23.29, 'lo', 3)
    ];
    this.KIT = [
      { id: 'k1', n: 1, no: 'CP-20702', name: 'Hub seal', ex: 3.5, where: 'Hub seal: keeps grease in and mud out, behind the inner bearing.', x: '26%', y: '20%' },
      { id: 'k2', n: 2, no: 'CP-20703', name: 'Inner taper bearing', ex: 12.17, where: 'Inner taper bearing: the larger one, carries most of the load.', x: '37%', y: '13%' },
      { id: 'k3', n: 3, no: 'CP-20704', name: 'Outer taper bearing', ex: 9.42, where: 'Outer taper bearing: fits from the front of the hub.', x: '63.5%', y: '33%' },
      { id: 'k4', n: 4, no: 'CP-20705', name: 'Castle nut and washer', ex: 2.83, where: 'Castle nut and washer: set the bearing play, then pin it.', x: '77%', y: '40%' },
      { id: 'k5', n: 5, no: 'CP-20706', name: 'Dust cap', ex: 2.42, where: 'Dust cap: tap it on last.', x: '91%', y: '41%' }
    ].map((k) => ({ ...k, img: this.IMG.bearing }));
    this.ANN = ['Free delivery on orders over £100', 'Order by 4pm for next working day delivery', 'Price and stock checked again before you pay'];
    this.WORDS = 'A failed bearing can stop a whole day of work. So you see the stock, the price and the delivery day before you pay a penny.'.split(' ');
    this.state = { inc: true, ann: 0, slide: 0, menu: null, q: '', dept: 1, tab: 0, cart: [{ id: 'bearing', qty: 2 }], open: false, just: '', deep: false, paused: false, now: null, hub: true, hot: 'k2', off: {}, list: 'CP-10482 x 2\nCP-10517\nCP-20877\nCP-30304 x 2\nCP-50710\nCP-40233', checked: false, msg: '', news: '', co: '' };
    this.fr = 29; this.rm = false; this.T = [];
  }
  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)'); this.rm = this.mq.matches;
    this.onMq = () => { this.rm = this.mq.matches; if (this.rm) { this.fr = 29; this.draw(); } }; this.mq.addEventListener('change', this.onMq);
    this.tick(); this.T.push(setInterval(() => this.tick(), 1000));
    this.T.push(setInterval(() => { if (!this.rm && !this.state.paused) this.setState((s) => ({ ann: (s.ann + 1) % 3 })); }, 5000));
    this.sheet = new Image(); this.sheet.onload = () => this.draw(); this.sheet.src = this.IMG.hub;
    this.live = !this.rm && window.innerHeight < 3000;
    this.onScroll = () => { this.say(); const r = this.root && this.root.getBoundingClientRect(), deep = !!r && r.top < -90; if (deep !== this.state.deep) this.setState({ deep, menu: null }); }; window.addEventListener('scroll', this.onScroll, { passive: true, capture: true }); this.say();
    if (this.live && this.kv) {
      this.fr = 0; this.setState({ hub: false });
      this.io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { this.io.disconnect(); this.hubTo(true); } }, { threshold: 0.5 }); this.io.observe(this.kv);
    }
    this.typeQ(0, 0, 1);
  }
  componentWillUnmount() { this.T.forEach(clearInterval); clearTimeout(this.tt); clearTimeout(this.jt); cancelAnimationFrame(this.raf); cancelAnimationFrame(this.raf2); window.removeEventListener('scroll', this.onScroll, { capture: true }); this.io && this.io.disconnect(); this.mq && this.mq.removeEventListener('change', this.onMq); }
  componentDidUpdate(_, s) { if (s && s.slide !== this.state.slide && this.state.slide === 1) this.heroHub(); }
  // Types example searches into the placeholder until the customer uses the box
  typeQ(w, n, d) {
    const L = ['CP-20631', 'hydraulic hose 1/2in', '5012345678900', 'mower blade 102cm'], el = this.qEl; if (!el) return;
    if (this.rm || this.state.paused || this.state.q || document.activeElement === el) { el.placeholder = 'Search by part number, barcode or name'; this.tt = setTimeout(() => this.typeQ(w, 0, 1), 2500); return; }
    el.placeholder = 'Try ' + L[w].slice(0, n);
    if (d > 0 && n >= L[w].length) this.tt = setTimeout(() => this.typeQ(w, n - 1, -1), 1900);
    else if (d < 0 && n <= 0) this.typeQ((w + 1) % L.length, 1, 1);
    else this.tt = setTimeout(() => this.typeQ(w, n + d, d), d > 0 ? 75 : 28);
  }
  // Next weekday 4pm cut-off in UK time, skipping England bank holidays
  tick() {
    const uk = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/London' }));
    const H = ['2026-12-25', '2026-12-28', '2027-01-01', '2027-03-26', '2027-03-29', '2027-05-03', '2027-05-31', '2027-08-30', '2027-12-27', '2027-12-28'];
    const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const work = (d) => d.getDay() % 6 !== 0 && !H.includes(iso(d)); const next = (d) => { const n = new Date(d); do n.setDate(n.getDate() + 1); while (!work(n)); return n; };
    let c = new Date(uk); c.setHours(16, 0, 0, 0); if (!work(uk) || uk >= c) { c = next(c); }
    const s = Math.max(0, Math.floor((c - uk) / 1000)), dl = next(c);
    this.setState({ now: { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, hh: Math.floor(s / 3600), m: Math.floor(s / 60) % 60, s: s % 60, day: dl.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }), short: dl.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) } });
  }
  say() {
    if (!this.sayEl) return; const ih = window.innerHeight, t = this.sayEl.getBoundingClientRect().top;
    const p = this.rm || ih > 3000 ? 1.1 : Math.min(1.1, Math.max(0.04, (ih * 0.85 - t) / (ih * 0.62))); this.sayEl.style.setProperty('--p', p.toFixed(3));
  }
  paint(cv, f) { if (!cv || !this.sheet || !this.sheet.complete || !this.sheet.naturalWidth) return; const c = cv.getContext('2d'), i = Math.round(f), w = this.sheet.naturalWidth / 5, h = this.sheet.naturalHeight / 6; c.clearRect(0, 0, 1100, 570); c.drawImage(this.sheet, (i % 5) * w, Math.floor(i / 5) * h, w, h, 0, 0, 1100, 570); }
  draw() { this.paint(this.c2, this.fr); this.paint(this.c1, this.f1 ?? 29); }
  run(from, to, ms, set, done) { if (this.rm) { set(to); done && done(); return; } const t0 = performance.now(), st = (t) => { const u = Math.min(1, (t - t0) / ms), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; set(from + (to - from) * e); if (u < 1) return requestAnimationFrame(st); done && done(); }; return requestAnimationFrame(st); }
  hubTo(open) { cancelAnimationFrame(this.raf); this.setState({ hub: false }); this.raf = this.run(this.fr, open ? 29 : 0, 1700, (v) => { this.fr = v; this.paint(this.c2, v); }, () => this.setState({ hub: open })); }
  heroHub() { cancelAnimationFrame(this.raf2); this.raf2 = this.run(0, 29, 2600, (v) => { this.f1 = v; this.paint(this.c1, v); }); }
  unit(ex) { return this.state.inc ? Math.round(ex * 120) / 100 : ex; }
  money(ex) { return this.fmt(this.unit(ex)); }
  fmt(v) { return '£' + v.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ','); }
  find(id) { return this.P.find((p) => p.id === id) || this.KIT.find((p) => p.id === id); }
  addMany(items, el, img) {
    this.setState((s) => { const c = s.cart.map((x) => ({ ...x })); items.forEach(([id, n]) => { const l = c.find((x) => x.id === id); l ? (l.qty += n) : c.push({ id, qty: n }); }); return { cart: c, just: items[0][0], co: '' }; });
    clearTimeout(this.jt); this.jt = setTimeout(() => this.setState({ just: '' }), 1500);
    if (el && img && this.fly && this.bk && !this.rm) {
      const a = el.getBoundingClientRect(), b = this.bk.getBoundingClientRect(); this.fly.src = img; const x = a.left + a.width / 2 - 60, y = a.top - 90, X = b.left + b.width / 2 - 60, Y = b.top + b.height / 2 - 60;
      this.fly.animate([{ opacity: 1, transform: `translate(${x}px,${y}px) scale(1)` }, { opacity: 1, transform: `translate(${(x + X) / 2}px,${Math.min(y, Y) - 30}px) scale(.8)`, offset: 0.55 }, { opacity: 0.2, transform: `translate(${X}px,${Y}px) scale(.22)` }], { duration: 720, easing: 'cubic-bezier(.5,0,.2,1)' });
      this.bk.animate([{ transform: 'none' }, { transform: 'scale(1.07)' }, { transform: 'none' }], { duration: 320, delay: 640, easing: 'ease-out' });
    }
  }
  parse() { const out = [], bad = []; this.state.list.split('\n').map((l) => l.trim()).filter(Boolean).forEach((l) => { const m = l.match(/^(\S+)(?:[\s,]*x?\s*(\d+))?$/i), key = m && m[1].toUpperCase().replace(/[^A-Z0-9]/g, ''), p = m && this.P.find((p) => p.no.replace('-', '') === key); p ? out.push({ p, n: Math.max(1, +(m[2] || 1)) }) : bad.push(l); }); return { out, bad }; }
  go(i) { this.setState({ slide: i }); }
  renderVals() {
    const s = this.state, I = this.IMG, n = s.now || { d: 0, h: 0, hh: 0, m: 0, s: 0, day: 'the next working day', short: 'next working day' }, two = (v) => String(v).padStart(2, '0');
    const ST = { in: ['In stock', '', 'Arrives ' + n.short], lo: ['Limited stock', 'lo', 'Arrives ' + n.short], bo: ['On backorder', 'bo', 'Date confirmed by email'] };
    const card = (p, i) => ({ ...p, key: p.id, price: this.money(p.ex), stock: ST[p.st][0], stCls: ST[p.st][1], eta: ST[p.st][2], delay: i * 55 + 'ms', adCls: s.just === p.id ? 'ok' : '', addLabel: 'Add ' + p.name + ' to basket', add: (e) => this.addMany([[p.id, 1]], e.currentTarget, p.img) });
    const q = s.q.trim().toLowerCase(), fl = (t) => t.toLowerCase().replace(/[\s-]/g, ''), hits = q ? this.P.filter((p) => fl(p.name + p.no).includes(fl(q))).slice(0, 4).map(card) : [];
    const lines = s.cart.map((c) => { const p = this.find(c.id), set = (d) => () => this.setState((z) => ({ co: '', cart: z.cart.map((x) => (x.id === c.id ? { ...x, qty: x.qty + d } : x)).filter((x) => x.qty > 0) })); return { ...p, qty: c.qty, sum: this.fmt(this.unit(p.ex) * c.qty), inc: set(1), dec: set(-1), less: 'One less ' + p.name, more: 'One more ' + p.name }; });
    const sub = s.cart.reduce((t, c) => t + this.unit(this.find(c.id).ex) * c.qty, 0), incT = s.cart.reduce((t, c) => t + (Math.round(this.find(c.id).ex * 120) / 100) * c.qty, 0), cnt = s.cart.reduce((t, c) => t + c.qty, 0), left = 100 - incT;
    const on = this.KIT.filter((k) => !s.off[k.id]), L = this.parse(), hot = this.KIT.find((k) => k.id === s.hot);
    const show = L.out.slice(0, 6), D = [['Agriculture', 'agri', 'Tines, points, bearings and PTO parts for hay, tillage and livestock machinery.', 'agriculture', 1], ['Tractor and vehicle', 'tractor', 'Filters, batteries, belts, beacons and engine parts for service day.', 'tractor parts', 0], ['Hydraulics', 'hydr', 'Hoses, couplings, valves and seals for loaders, tippers and rams.', 'hydraulics', 2], ['Garden machinery', 'garden', 'Blades, plugs, belts and cables for ride-on and walk-behind mowers.', 'garden parts', 3], ['Workshop', 'work', 'Hand tools, fixings, grease and lighting for the bench and the van.', 'workshop', 3], ['Construction', 'plant', 'Pins, hoses, couplings and lights for diggers and site plant.', 'plant parts', 2]];
    const tabGo = (t) => () => this.setState({ tab: t });
    const M = [['Agriculture', 'tine', 1], ['Tractor and vehicle', 'oilfilter', 0], ['Hydraulics', 'coupling', 2], ['PTO and drive', 'ptoshaft', 1], ['Garden machinery', 'mowerblade', 3], ['Electrical and lighting', 'beacon', 0], ['Oils and grease', 'grease', 3], ['Fixings', 'bolts', 2], ['Workshop', 'worklight', 3]];
    const LU = [['Bearings', 'bearing'], ['Oil filters', 'oilfilter'], ['Air filters', 'airfilter'], ['V-belts', 'vbelt'], ['PTO shafts', 'ptoshaft'], ['Roller chain', 'chain'], ['Spring tines', 'tine'], ['Hitch pins', 'toplink'], ['Hydraulic hoses', 'hose'], ['Couplings', 'coupling'], ['Bolts and nuts', 'bolts'], ['Batteries', 'battery'], ['Beacons', 'beacon'], ['Work lights', 'worklight'], ['Mower blades', 'mowerblade'], ['Spark plugs', 'sparkplug']];
    const r = (k) => (el) => { this[k] = el; }; this.R = this.R || { root: r('root'), q: r('qEl'), bk: r('bk'), c1: (el) => { this.c1 = el; this.paint(el, 29); }, c2: r('c2'), kv: r('kv'), say: r('sayEl'), job: r('job'), fly: r('fly') };
    const J = (d) => () => this.job && this.job.scrollBy({ left: d * 696, behavior: this.rm ? 'auto' : 'smooth' });
    const menuOpen = s.menu === null ? !s.deep : s.menu, close = () => this.setState({ open: false });
    return {
      rootRef: this.R.root, qRef: this.R.q, bkRef: this.R.bk, cv1: this.R.c1, cv2: this.R.c2, kvRef: this.R.kv, sayRef: this.R.say, jobRef: this.R.job, flyRef: this.R.fly,
      pgCls: s.paused ? 'still' : '', ann: this.ANN[s.ann], annKey: 'a' + s.ann, incVat: s.inc, exVat: !s.inc, vatInc: s.inc ? 'on' : '', vatEx: s.inc ? '' : 'on', setInc: () => this.setState({ inc: true }), setEx: () => this.setState({ inc: false }), vatWord: s.inc ? 'inc. VAT' : 'ex. VAT',
      menuOpen, dpCls: s.menu === null ? (s.deep ? 'shut' : 'init') : s.menu ? '' : 'shut', toggleMenu: () => this.setState((z) => ({ menu: z.menu === null ? window.innerWidth <= 900 || z.deep : !z.menu })),
      menu: M.map(([name, i, t]) => ({ name, img: I[i], go: () => this.setState({ tab: t, menu: window.innerWidth <= 900 ? false : s.menu }) })),
      q: s.q, onQ: (e) => this.setState({ q: e.target.value }), noSubmit: (e) => e.preventDefault(), hasQ: !!q, hits, noHits: !!q && !hits.length, focusQ: () => { this.qEl && this.qEl.focus(); },
      s0: s.slide === 0 ? 'on' : '', s1: s.slide === 1 ? 'on' : '', s2: s.slide === 2 ? 'on' : '', h0: s.slide !== 0, h1: s.slide !== 1, h2: s.slide !== 2,
      dots: [0, 1, 2].map((i) => ({ cls: s.slide === i ? 'on' : '', label: 'Show slide ' + (i + 1), go: () => this.go(i), end: () => this.setState((z) => (z.slide === i ? { slide: (i + 1) % 3 } : null)) })), playing: !s.paused, paused: s.paused, pzLabel: s.paused ? 'Play moving content' : 'Pause moving content', togglePause: () => this.setState({ paused: !s.paused }),
      cdD: two(n.d), cdH: two(n.h), cdH2: two(n.hh), cdM: two(n.m), cdS: two(n.s), dday: n.day,
      depts: D.map(([name, i, text, short, t], x) => ({ name, img: I[i], text, short, cls: s.dept === x ? 'on' : '', on: () => { if (this.state.dept !== x) this.setState({ dept: x }); }, go: () => this.setState({ tab: t }) })),
      tabs: ['Tractor and engine', 'PTO and drive', 'Hydraulics and hitch', 'Garden and workshop'].map((name, i) => ({ name, sel: s.tab === i, cls: s.tab === i ? 'on' : '', go: tabGo(i) })), picks: this.P.filter((p) => p.g === s.tab).map(card),
      kvCls: s.hub ? 'open' : '', kitNote: s.hub ? (hot ? hot.where : '') : '', hubText: s.hub ? 'Put it back together' : 'Take it apart', toggleHub: () => this.hubTo(!s.hub),
      kit: this.KIT.map((k) => ({ ...k, on: !s.off[k.id], price: this.money(k.ex), hCls: (s.hot === k.id ? 'on ' : '') + (s.off[k.id] ? 'off' : ''), rCls: (s.hot === k.id ? 'hot ' : '') + (s.off[k.id] ? 'no' : ''), hov: () => { if (this.state.hot !== k.id) this.setState({ hot: k.id }); }, toggle: () => this.setState({ off: { ...s.off, [k.id]: !s.off[k.id] }, hot: k.id }) })),
      kitTotal: this.fmt(on.reduce((t, k) => t + this.unit(k.ex), 0)), kitEmpty: !on.length, kitBtn: on.length ? 'Add ' + on.length + (on.length === 1 ? ' part' : ' parts') + ' to basket' : 'Tick at least one part', addKit: (e) => this.addMany(on.map((k) => [k.id, 1]), e.currentTarget, I.bearing),
      words: this.WORDS.map((t, i) => ({ t, i })),
      list: s.list, onList: (e) => this.setState({ list: e.target.value, checked: false, msg: '' }), runList: () => this.setState({ checked: true, msg: (L.out.length ? L.out.length + (L.out.length === 1 ? ' part' : ' parts') + ' found. ' : 'No parts found. ') + (L.bad.length ? 'Not recognised: ' + L.bad.slice(0, 3).join(', ') + '. Check the number or ask us to find it.' : L.out.length ? 'All of them can go in your basket now.' : 'Enter one part number per line.') }), listMsg: s.msg,
      listEmpty: !s.checked || !L.out.length, listBtn: s.checked && L.out.length ? 'Add all, ' + this.fmt(L.out.reduce((t, o) => t + this.unit(o.p.ex) * o.n, 0)) : 'Add all to basket', addList: (e) => this.addMany(L.out.map((o) => [o.p.id, o.n]), e.currentTarget, L.out[0].p.img),
      qcards: show.map((o, i) => ({ img: o.p.img, no: o.p.no, name: o.p.name, qty: s.checked ? ST[o.p.st][0] + ', qty ' + o.n : 'Qty ' + o.n, price: s.checked ? this.fmt(this.unit(o.p.ex) * o.n) : '', cls: s.checked ? 'ok' : '', delay: s.checked ? i * 90 + 'ms' : '0ms' })),
      jobPrev: J(-1), jobNext: J(1), lineup: LU.map(([name, i]) => ({ name, img: I[i] })),
      subNews: (e) => { e.preventDefault(); this.setState({ news: 'Thanks. Check your inbox to confirm the address.' }); }, newsMsg: s.news,
      countText: cnt === 1 ? '1 part' : cnt + ' parts', cartLabel: 'Open basket, ' + cnt + ' parts, ' + this.fmt(sub), total: this.fmt(sub), openCart: () => this.setState({ open: true }), closeCart: close, cartCls: s.open ? 'on' : '', cartHidden: !s.open, cartEmpty: !cnt, lines,
      freeText: left > 0 ? 'Spend £' + left.toFixed(2) + ' more for free delivery' : 'This order gets free delivery', freePct: Math.min(1, incT / 100).toFixed(3), checkout: () => this.setState({ co: 'The checkout page opens from here on the finished site.' }), coMsg: s.co
    };
  }
}

mountPage(Component);
