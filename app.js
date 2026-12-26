/* ΙΔΙΑΙΤΕΡΑ 360° — © Chronis Makris */
'use strict';
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const KEY = 'idiaitera360';
const DAYN = ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'], DAYS = ['Κυ', 'Δε', 'Τρ', 'Τε', 'Πε', 'Πα', 'Σα'];
const MON = ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου'];
const MONN = ['Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος', 'Απρίλιος', 'Μάιος', 'Ιούνιος', 'Ιούλιος', 'Αύγουστος', 'Σεπτέμβριος', 'Οκτώβριος', 'Νοέμβριος', 'Δεκέμβριος'];
const EXAMS = {
  2027: { sure: true, lang: '2027-05-28', math: '2027-05-31', bio: '2027-05-31', chem: '2027-06-02', phys: '2027-06-04' },
  2028: { sure: false, lang: '2028-05-26', math: '2028-05-29', bio: '2028-05-29', chem: '2028-05-31', phys: '2028-06-02' }
};
const OUT = {
  math: ['κατακόρυφη εφαπτομένη', 'κριτήριο της δεύτερης παραγώγου για ακρότατα', 'ασκήσεις με τη συνάρτηση F(x) = ∫f(t)dt', 'εφαρμογή 3 στο εμβαδόν', 'ό,τι έχει αστερίσκο στο σχολικό βιβλίο', 'λογάριθμοι με βάση άλλη από e και 10', 'ασκήσεις του βιβλίου με τύπους αθροίσματος, διαφοράς και διπλάσιας γωνίας', 'αποδείξεις: τριγωνομετρικά όρια, (ημx)΄, (συνx)΄, παράγωγος γινομένου'],
  phys: ['ροπή αδράνειας και στροφορμή στερεού', 'ταλάντωση με αρχική φάση άλλη από 0 και π/2', 'ηλεκτρικές ταλαντώσεις', 'σύνθεση ταλαντώσεων και διακροτήματα', 'μη σύγχρονες πηγές και ενδιάμεσα πλάτη στη συμβολή', 'κίνηση φορτίου σε ανομοιογενές μαγνητικό πεδίο', 'οριακή ταχύτητα ράβδου σε κεκλιμένο επίπεδο, ράβδος μαζί με πηγή', 'δραστηριότητες και ένθετα'],
  chem: ['μέθοδος ημιαντιδράσεων και πολύπλοκες οξειδοαναγωγικές', 'ηλεκτρόλυση', 'θερμιδομετρία, ενθαλπία διάλυσης και δεσμού', 'Kp, μερικές πιέσεις, νόμος Dalton', 'ηλεκτρονιοσυγγένεια', 'αλογόνωση αλκανίων, αρωματική υποκατάσταση, μηχανισμοί οργανικών', 'οργανικές συνθέσεις πλην αλογονοφορμικής', 'νόμος Raoult, ανύψωση σημείου βρασμού, ταπείνωση σημείου πήξης, αντίστροφη ώσμωση'],
  bio: ['κεφάλαιο 3 του τεύχους Β΄', 'παραγωγή πενικιλίνης', 'απομνημόνευση χημικών τύπων', 'ένθετα, πίνακες και λεζάντες εικόνων', 'ασκήσεις με επιχιασμό', 'από το τεύχος Α΄ όλα εκτός από τα μέρη που διδάσκονται εδώ'],
  lang: ['δεν υπάρχουν διδαγμένα κείμενα για απομνημόνευση: εξετάζεσαι σε άγνωστα κείμενα']
};
const ICO = {
  today: '<path d="M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h3"/>', plan: '<path d="M4 6h16M4 12h10M4 18h13"/>', map: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',
  rev: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>', exam: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3"/>', set: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'
};
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;

/* ---------- Κατάσταση ---------- */
const fresh = () => ({ v: 1, ready: false, dir: 'math', year: 2027, days: [1, 2, 3, 4, 5, 6], per: 0, done: {}, hw: {}, c: {}, w: {}, pos: {}, ex: {}, notes: {}, text: {}, log: {}, plan: null, week: 0, size: 1 });
let S = fresh();
try { const x = JSON.parse(localStorage.getItem(KEY)); if (x) S = Object.assign(fresh(), x); } catch { }
let full = false;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { if (!full) { full = true; toast('Ο browser δεν αφήνει αποθήκευση. Η πρόοδος θα χαθεί όταν κλείσεις.'); } } };
const ymd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dt = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const add = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return ymd(d); };
const diff = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
const nice = (s, y) => { const d = dt(s); return `${DAYN[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}${y ? ' ' + d.getFullYear() : ''}`; };
const pl = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const META = {}, SUB = {};
CUR.forEach(s => { SUB[s.id] = s; s.lessons.forEach((l, i) => META[l.id] = { ...l, sub: s.id, n: i + 1 }); });
const isExam = id => META[id].unit === 'Διαγωνίσματα', isBase = id => META[id].unit === 'Βάσεις';
const active = () => ['math', 'phys', 'chem', 'bio', 'lang'].filter(s => s === 'math' ? S.dir !== 'bio' : s === 'bio' ? S.dir !== 'math' : true);
const has = id => !!L[id];
const studied = id => S.done[id] && !S.done[id].known;
const firstExam = () => EXAMS[S.year].lang;

/* ---------- Πρόγραμμα ---------- */
function simQueue() {
  const st = active().map(s => { const all = SUB[s].lessons.filter(l => has(l.id) && !(S.done[l.id] || {}).known); return { s, tot: all.length, q: all.filter(l => !S.done[l.id]).map(l => l.id) }; });
  return { st, left: () => st.reduce((a, x) => a + x.q.length, 0), take(n) {
    const out = [];
    while (out.length < n) {
      let c = st.filter(x => x.q.length); if (!c.length) break;
      const other = c.filter(x => !out.some(id => META[id].sub === x.s)); if (other.length) c = other;
      c.sort((a, b) => b.q.length / b.tot - a.q.length / a.tot || b.q.length - a.q.length); out.push(c[0].q.shift());
    }
    return out;
  } };
}
function studyDays(from, to) { let n = 0; for (let d = from; d <= to; d = add(d, 1)) if (S.days.includes(dt(d).getDay())) n++; return n; }
function pace() {
  const left = simQueue().left(), last = add(firstExam(), -14), days = Math.max(0, studyDays(ymd(), last)), need = days ? left / days : Infinity;
  return { left, days, need, per: S.per || Math.max(1, Math.min(5, Math.ceil(need - .02))) };
}
function forecast() {
  const q = simQueue(), per = pace().per, out = []; let d = ymd(), t = todayIds().filter(id => !S.done[id]);
  if (t.length) { q.st.forEach(x => x.q = x.q.filter(id => !t.includes(id))); out.push([d, t]); }
  for (let k = 0; q.left() && k < 1500; k++) { d = add(d, 1); if (S.days.includes(dt(d).getDay())) out.push([d, q.take(per)]); }
  return out;
}
function todayIds() {
  const d = ymd();
  if (!S.plan || S.plan.d !== d) { S.plan = { d, ids: S.days.includes(new Date().getDay()) ? simQueue().take(pace().per) : [] }; save(); }
  return S.plan.ids = S.plan.ids.filter(id => has(id) && active().includes(META[id].sub));
}
function replan() {
  if (S.plan && S.plan.d === ymd()) { const keep = S.plan.ids.filter(id => S.done[id] && !S.done[id].known); S.plan = { d: ymd(), ids: keep }; const n = pace().per - keep.length; if (n > 0 && S.days.includes(new Date().getDay())) S.plan.ids.push(...simQueue().take(n)); }
  save();
}
const streak = () => { let n = 0, d = ymd(); if (!S.log[d]) d = add(d, -1); while (S.log[d] || (n && !S.days.includes(dt(d).getDay()) && n < 4000)) { if (S.log[d]) n++; d = add(d, -1); } return n; };
const touch = () => { S.log[ymd()] = (S.log[ymd()] || 0) + 1; };

/* ---------- Επανάληψη ---------- */
const inSub = id => META[id] && active().includes(META[id].sub) && has(id);
const dueCards = () => Object.keys(S.c).filter(k => { const [id, i] = k.split(':'); return S.c[k].d <= ymd() && inSub(id) && L[id].cards[i]; }).sort((a, b) => S.c[a].d < S.c[b].d ? -1 : 1);
const wrongs = () => Object.keys(S.w).filter(k => inSub(k.split(':')[0]) && getQ(k));
const openHw = () => Object.keys(S.done).filter(id => studied(id) && inSub(id) && !isExam(id) && L[id].hw.some((_, i) => !(S.hw[id] || {})[i])).sort((a, b) => S.done[b].d < S.done[a].d ? -1 : 1);
const redo = () => Object.keys(S.done).filter(id => studied(id) && inSub(id) && !isExam(id) && S.done[id].s < 60);
const sinceWeek = () => Object.keys(S.done).filter(studied).length - S.week;
function getQ(k) { const [id, r] = k.split(':'), l = L[id]; if (!l) return; if (r[0] === 'q') return l.quiz[+r.slice(1)]; const [a, b] = r.slice(1).split('.').map(Number); return ((l.steps[a] || {}).b || []).filter(x => x.q)[b]; }
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
function shuffled(a, seed) { a = [...a]; let h = hash(seed) || 1; for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- Κοινά κομμάτια ---------- */
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3600); }
const title = id => inlMath(META[id].title);
const inlMath = s => md(s).replace(/^<p>|<\/p>$/g, '');
const tag = id => `<span class="tag">${esc(SUB[META[id].sub].name)}</span>`;
/* μία ερώτηση· given = επιλογή που δόθηκε (δείκτης στο q.a, 0 = σωστή) */
function qHtml(k, q, given, seed = '') {
  const ord = shuffled(q.a.map((_, i) => i), k + seed), dn = given != null;
  return `<div class="q" data-k="${k}"><div class="qt">${md(q.q)}</div><div class="opts">${ord.map((i, n) => `<button class="opt${dn ? i === 0 ? ' ok' : i === given ? ' no' : ' off' : ''}" data-act="ans" data-k="${k}" data-i="${i}"${dn ? ' disabled' : ''}><b>${'αβγδεζ'[n]}</b><span>${inlMath(q.a[i])}</span>${dn && i === 0 ? '<i>σωστό</i>' : dn && i === given ? '<i>η απάντησή σου</i>' : ''}</button>`).join('')}</div>${dn ? `<div class="why ${given === 0 ? 'ok' : 'no'}" role="status"><strong>${given === 0 ? 'Σωστά.' : 'Όχι ακριβώς.'}</strong> ${md(q.e)}</div>` : ''}</div>`;
}
function record(k, ok) { if (ok) { if (S.w[k] && S.w[k] !== ymd()) delete S.w[k]; } else S.w[k] = ymd(); }

/* ---------- Οθόνες ---------- */
let R = { v: 'today' }, tick;
const main = () => $('#main');
function go(v, a, keep) { clearInterval(tick); R = { v, a }; const h = '#' + v + (a ? '/' + a : ''); if (location.hash !== h) history.pushState(null, '', h); draw(); if (!keep) scrollTo(0, 0); }
function route() { const [v, a] = location.hash.slice(1).split('/'); R = { v: V[v] ? v : 'today', a }; if (['lesson', 'notes', 'exam'].includes(R.v) && !has(a)) R = { v: 'map' }; clearInterval(tick); draw(); scrollTo(0, 0); }
function draw() {
  document.documentElement.style.setProperty('--fs', S.size);
  if (!S.ready && R.v !== 'setup') R = { v: 'setup' };
  nav(); main().innerHTML = V[R.v](R.a); after();
}
function after() {
  document.body.classList.toggle('focus', ['lesson', 'setup', 'exam', 'deck', 'test'].includes(R.v));
  $$('.m').forEach(e => { if (e.offsetWidth > (e.parentElement.clientWidth || 1e4) + 1) e.classList.add('wide'); });
  const t = $('h1'); document.title = (t ? t.textContent.trim() + ' · ' : '') + 'ΙΔΙΑΙΤΕΡΑ 360°';
}
function nav() {
  const n = dueCards().length, it = [['today', 'Σήμερα'], ['plan', 'Πρόγραμμα'], ['map', 'Ύλη'], ['rev', 'Επανάληψη', n], ['exams', 'Εξετάσεις', 0, 'exam'], ['set', 'Ρυθμίσεις']];
  $('#nav').innerHTML = `<div class="brand">ΙΔΙΑΙΤΕΡΑ <em>360°</em></div>` + it.map(([v, t, b, i]) => `<button data-act="go" data-v="${v}" class="${R.v === v ? 'on' : ''}"${R.v === v ? ' aria-current="page"' : ''}>${ico(i || v)}<span>${t}</span>${b ? `<b class="n">${b > 99 ? '99+' : b}</b>` : ''}</button>`).join('');
}
const V = {};

V.setup = () => {
  const p = pace(), f = S.year === 2028;
  const rad = (n, v, cur, t, d) => `<label class="pick"><input type="radio" name="${n}" value="${v}" ${String(cur) === String(v) ? 'checked' : ''}><span><strong>${t}</strong><small>${d}</small></span></label>`;
  return `<div class="narrow"><p class="kick">ΙΔΙΑΙΤΕΡΑ 360°</p><h1>${S.ready ? 'Στόχος και ρυθμός' : 'Ας φτιάξουμε το πρόγραμμά σου'}</h1>
  <p class="lead">Κάθε μέρα θα έχεις έτοιμο μάθημα: παράδοση στον πίνακα, λυμένα παραδείγματα, ερωτήσεις, εργασία για το σπίτι και έλεγχο της προηγούμενης.</p>
  <fieldset><legend>Σε ποια μαθήματα θα εξεταστείς;</legend>
  ${rad('dir', 'math', S.dir, 'Με Μαθηματικά', 'Θετικών Σπουδών: Γλώσσα, Μαθηματικά, Φυσική, Χημεία')}
  ${rad('dir', 'bio', S.dir, 'Με Βιολογία', 'Σπουδών Υγείας: Γλώσσα, Βιολογία, Φυσική, Χημεία')}
  ${rad('dir', 'both', S.dir, 'Και τα πέντε, για να αποφασίσω αργότερα', 'Μαθηματικά και Βιολογία εξετάζονται την ίδια ώρα, άρα στο τέλος θα διαλέξεις ένα')}</fieldset>
  <fieldset><legend>Πότε δίνεις;</legend>
  ${rad('year', 2027, S.year, 'Πανελλαδικές 2027', 'Από Παρασκευή 28 Μαΐου 2027. Μόνο αν έχεις ήδη κάνει αίτηση: η προθεσμία έληξε στις 22/12/2026')}
  ${rad('year', 2028, S.year, 'Πανελλαδικές 2028', 'Ημερομηνίες κατ’ εκτίμηση. Η αίτηση για το 2027 γινόταν 27 Νοεμβρίου έως 22 Δεκεμβρίου')}</fieldset>
  <fieldset><legend>Ποιες μέρες διαβάζεις;</legend><div class="days">${[1, 2, 3, 4, 5, 6, 0].map(d => `<label><input type="checkbox" name="day" value="${d}" ${S.days.includes(d) ? 'checked' : ''}><span>${DAYS[d]}</span></label>`).join('')}</div></fieldset>
  <fieldset><legend>Μαθήματα την ημέρα</legend><div class="days">${[0, 1, 2, 3, 4].map(d => `<label><input type="radio" name="per" value="${d}" ${S.per === d ? 'checked' : ''}><span>${d || 'Αυτόματα'}</span></label>`).join('')}</div>${paceText(p)}</fieldset>
  ${f ? '<p class="note">Η ύλη του 2028 θα ανακοινωθεί το καλοκαίρι του 2027. Τα μαθήματα ακολουθούν την ύλη του 2027.</p>' : ''}
  <button class="btn big" data-act="start">${S.ready ? 'Αποθήκευση' : 'Ξεκινάμε'}</button></div>`;
};
function paceText(p) {
  if (!p.days) return '<p class="note warnt">Δεν μένουν μέρες μελέτης. Διάλεξε μέρες ή άλλη χρονιά.</p>';
  const tight = p.per < p.need - .02;
  return `<p class="note${tight ? ' warnt' : ''}">Μένουν ${pl(p.left, 'μάθημα', 'μαθήματα')} και ${pl(p.days, 'μέρα', 'μέρες')} μελέτης, με τις δύο τελευταίες εβδομάδες ελεύθερες για επανάληψη. ${tight ? `Με ${p.per} την ημέρα δεν βγαίνει η ύλη: χρειάζονται ${Math.ceil(p.need)}.` : `Με ${p.per} την ημέρα η ύλη βγαίνει.`} Κάθε μάθημα θέλει περίπου μία ώρα, μαζί με την εργασία του.</p>`;
}

V.today = () => {
  const ids = todayIds(), left = ids.filter(id => !S.done[id]), d = ymd(), c = dueCards().length, hw = openHw().filter(id => S.done[id].d < d).slice(0, 3), toEx = diff(d, firstExam()), nxt = left[0], rd = redo().filter(id => S.done[id].d < d).slice(0, 2);
  const lesson = (id, i) => { const dn = S.done[id], ps = S.pos[id]; return `<li class="${dn ? 'dn' : ''}"><button data-act="lesson" data-id="${id}"><span class="mk">${dn ? '✓' : i + 1}</span><span><small>${esc(SUB[META[id].sub].name)} · ${esc(META[id].unit)}</small><strong>${title(id)}</strong></span><em>${dn ? (dn.s != null ? dn.s + '%' : 'έγινε') : ps ? 'συνέχισε' : ''}</em></button></li>`; };
  let head;
  if (nxt) head = `<section class="hero"><p class="kick">${nice(d)}${S.year ? ` · ${toEx > 0 ? pl(toEx, 'μέρα', 'μέρες') + ' ως τις εξετάσεις' : 'εξετάσεις'}` : ''}</p><h1>${title(nxt)}</h1><p class="sub">${esc(SUB[META[nxt].sub].name)}, μάθημα ${META[nxt].n} από ${SUB[META[nxt].sub].lessons.length} · ${esc(META[nxt].par)}</p><div class="goal">${md(L[nxt].goal)}</div><button class="btn big" data-act="lesson" data-id="${nxt}">${S.pos[nxt] ? 'Συνέχισε το μάθημα' : 'Ξεκίνα το μάθημα'}</button></section>`;
  else head = `<section class="hero"><p class="kick">${nice(d)} · ${toEx > 0 ? pl(toEx, 'μέρα', 'μέρες') + ' ως τις εξετάσεις' : 'εξετάσεις'}</p><h1>${ids.length ? 'Το σημερινό μάθημα έγινε' : simQueue().left() ? 'Σήμερα έχεις ρεπό' : 'Η ύλη ολοκληρώθηκε'}</h1><p class="sub">${ids.length ? 'Κάνε την εργασία όσο είναι φρέσκο. Αύριο θα τη δούμε μαζί.' : simQueue().left() ? 'Λίγη επανάληψη αρκεί. Αν έχεις όρεξη, πάρε ένα μάθημα παραπάνω.' : 'Τώρα επαναλήψεις και διαγωνίσματα με χρονόμετρο.'}</p>${simQueue().left() ? '<button class="btn g" data-act="extra">Ένα μάθημα παραπάνω</button>' : '<button class="btn" data-act="go" data-v="exams">Στα διαγωνίσματα</button>'}</section>`;
  const todo = [];
  if (hw.length) todo.push(...hw.map(id => { const n = L[id].hw.length, k = Object.keys(S.hw[id] || {}).length; return row('hw', id, 'Έλεγχος εργασίας', title(id), `${k} από ${n}`); }));
  if (c) todo.push(`<li><button data-act="deck"><span><small>Ζέσταμα</small><strong>${pl(Math.min(c, 25), 'κάρτα', 'κάρτες')} για επανάληψη</strong></span><em>${Math.max(1, Math.round(Math.min(c, 25) / 4))} λεπτά</em></button></li>`);
  if (sinceWeek() >= 6) todo.push(`<li><button data-act="test" data-m="week"><span><small>Εβδομαδιαίο τεστ</small><strong>10 ερωτήσεις από τα τελευταία μαθήματα</strong></span><em>10 λεπτά</em></button></li>`);
  rd.forEach(id => todo.push(row('again', id, 'Αξίζει να το ξαναδείς', title(id), S.done[id].s + '%')));
  return head + `<div class="cols"><section><h2>Μαθήματα σήμερα</h2>${ids.length ? `<ol class="list">${ids.map(lesson).join('')}</ol>` : '<p class="mut">Κανένα προγραμματισμένο.</p>'}</section>
  <section><h2>Πριν ξεκινήσεις</h2>${todo.length ? `<ul class="list">${todo.join('')}</ul>` : `<p class="mut">${Object.keys(S.done).length ? 'Τίποτα εκκρεμές από τις προηγούμενες μέρες.' : 'Εδώ θα βρίσκεις κάθε μέρα τον έλεγχο της εργασίας και τις κάρτες επανάληψης.'}</p>`}</section></div>${prog()}`;
};
const row = (act, id, a, b, c) => `<li><button data-act="${act}" data-id="${id}"><span><small>${a}</small><strong>${b}</strong></span><em>${c}</em></button></li>`;
function prog() {
  const st = streak();
  return `<section class="prog"><h2>Πόση ύλη έχει καλυφθεί</h2>${active().map(s => { const a = SUB[s].lessons.filter(l => has(l.id)), n = a.filter(l => S.done[l.id]).length; return `<button data-act="go" data-v="map" data-a="${s}"><span>${esc(SUB[s].name)}</span><span class="bar"><i style="width:${n / (a.length || 1) * 100}%"></i></span><b>${n}/${a.length}</b></button>`; }).join('')}${st > 1 ? `<p class="mut">${st} μέρες μελέτης στη σειρά.</p>` : ''}</section>`;
}

V.plan = () => {
  const p = pace(), f = forecast(), end = f.length ? f[f.length - 1][0] : null, ex = EXAMS[S.year], all = R.a === 'all', show = all ? f : f.slice(0, 14), slack = end ? diff(end, ex.lang) : 0; let m = '';
  return `<h1>Πρόγραμμα</h1><p class="lead">${end ? `Με ${pl(p.per, 'μάθημα', 'μαθήματα')} την ημέρα τελειώνεις την ύλη ${nice(end, 1)}, ${slack > 0 ? pl(slack, 'μέρα', 'μέρες') + ' πριν από την πρώτη εξέταση' : 'μετά την πρώτη εξέταση'}.` : 'Έχεις κάνει όλα τα μαθήματα.'}</p>
  ${end && slack < 14 ? '<p class="note warnt">Το περιθώριο για επανάληψη είναι μικρό. Πρόσθεσε μέρες ή μαθήματα στις ρυθμίσεις.</p>' : ''}
  <div class="row"><button class="btn g" data-act="go" data-v="setup">Άλλαξε ρυθμό</button><button class="btn g" data-act="ics">Εξαγωγή στο ημερολόγιο</button></div>
  <h2>Εξετάσεις ${S.year}</h2>${ex.sure ? '' : '<p class="mut">Ημερομηνίες κατ’ εκτίμηση.</p>'}<ul class="dates">${active().map(s => [ex[s], s]).sort().map(([d, s]) => `<li><b>${nice(d)}</b><span>${esc(SUB[s].name)}</span><em>${ex.sure ? '08:30' : ''}</em></li>`).join('')}</ul>${S.dir === 'both' ? '<p class="note">Μαθηματικά και Βιολογία εξετάζονται την ίδια ώρα. Πριν από την αίτηση διαλέγεις ένα από τα δύο.</p>' : ''}
  <h2>Οι επόμενες μέρες</h2><p class="mut">Αν χάσεις μέρα, το πρόγραμμα ξαναμοιράζεται μόνο του.</p><div class="cal">${show.map(([d, ids]) => { const t = dt(d), h = `${MON[t.getMonth()]} ${t.getFullYear()}`, o = h !== m ? `<h3>${MONN[t.getMonth()]} ${t.getFullYear()}</h3>` : ''; m = h; return `${o}<div class="day${d === ymd() ? ' now' : ''}"><div><b>${t.getDate()}</b><small>${DAYS[t.getDay()]}</small></div><ul>${ids.map(id => `<li><button data-act="lesson" data-id="${id}">${tag(id)} ${title(id)}</button></li>`).join('')}</ul></div>`; }).join('')}</div>${!all && f.length > 14 ? `<button class="btn g" data-act="go" data-v="plan" data-a="all">Όλο το πρόγραμμα ως ${nice(end)}</button>` : ''}`;
};

V.map = a => {
  const s = active().includes(a) || SUB[a] ? a : active()[0], X = SUB[s], units = []; X.lessons.forEach(l => { let u = units.find(u => u.n === l.unit); if (!u) units.push(u = { n: l.unit, l: [] }); u.l.push(l); });
  return `<h1>Η ύλη</h1><p class="lead">Κάθε παράγραφος της επίσημης ύλης 2027 (απόφαση 90176/Δ2, ΦΕΚ Β΄ 4210) έχει το μάθημά της. Οι Βάσεις είναι ό,τι χρειάζεσαι από μικρότερες τάξεις.</p>
  <input type="search" id="find" placeholder="Ψάξε: π.χ. Bolzano, ρυθμιστικά, οπερόνιο" aria-label="Αναζήτηση στην ύλη"><div id="hits"></div>
  <div class="tabs">${CUR.map(x => `<button class="${x.id === s ? 'on' : ''}" data-act="go" data-v="map" data-a="${x.id}">${esc(x.name)}</button>`).join('')}</div>
  ${units.map(u => `<section class="unit"><h2>${esc(u.n)}</h2>${u.n === 'Βάσεις' ? `<div class="row"><button class="btn g" data-act="test" data-m="base-${s}">Τεστ: ποιες βάσεις ξέρω ήδη;</button></div>` : ''}<ol class="list">${u.l.map(l => { const d = S.done[l.id]; return has(l.id) ? `<li class="${d ? 'dn' : ''}"><button data-act="${isExam(l.id) ? 'exam' : 'lesson'}" data-id="${l.id}"><span class="mk">${d ? '✓' : META[l.id].n}</span><span><strong>${title(l.id)}</strong><small>${esc(l.par)}</small></span><em>${d ? d.known ? 'το ξέρεις' : d.s != null ? d.s + '%' : '' : S.pos[l.id] ? 'σε εξέλιξη' : ''}</em></button></li>` : ''; }).join('')}</ol></section>`).join('')}
  <details class="out"><summary>Τι είναι εκτός ύλης το 2027</summary><ul>${OUT[s].map(x => `<li>${esc(x)}</li>`).join('')}</ul></details>`;
};
function search(q) {
  const N = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), w = N(q.trim()); if (w.length < 3) return '';
  const h = []; for (const id in L) { if (!META[id]) continue; const l = L[id], t = N(META[id].title), sc = t.includes(w) ? 3 : l.steps.some(x => N(x.t).includes(w)) || l.cards.some(c => N(c[0]).includes(w)) ? 2 : N(JSON.stringify(l.steps)).includes(w) ? 1 : 0; if (sc) h.push([sc, id]); }
  h.sort((a, b) => b[0] - a[0]); return h.length ? `<ul class="list">${h.slice(0, 12).map(([, id]) => row(isExam(id) ? 'exam' : 'lesson', id, esc(SUB[META[id].sub].name), title(id), esc(META[id].par))).join('')}</ul>` : '<p class="mut">Δεν βρέθηκε. Δοκίμασε άλλη λέξη.</p>';
}

/* ---------- Το μάθημα ---------- */
let P = null;
const screens = l => [{ k: 'intro' }, ...l.steps.map((_, n) => ({ k: 'step', n })), ...l.ex.map((_, n) => ({ k: 'ex', n })), ...l.quiz.map((_, n) => ({ k: 'q', n })), { k: 'end' }];
function openLesson(id) { if (isExam(id)) return go('exam', id); P = null; go('lesson', id); }
V.lesson = id => {
  const l = L[id], sc = screens(l), M = META[id];
  if (!P || P.id !== id) { const s = S.pos[id] || {}; P = { id, n: Math.min(s.n || 0, sc.length - 1), a: s.a || {}, r: s.r || {}, warm: warm(id) }; }
  const c = sc[P.n]; let h = '', ready = true, lab = 'Συνέχεια';
  if (c.k === 'intro') {
    const back = P.warm; h = `<p class="kick">${esc(SUB[M.sub].name)} · μάθημα ${M.n} · ${esc(M.par)}</p><h1>${title(id)}</h1><div class="lead">${md(l.goal)}</div><p class="mut">${l.steps.length} βήματα στον πίνακα, ${l.ex.length} λυμένα παραδείγματα, ${l.quiz.length} ερωτήσεις, ${l.hw.length} ασκήσεις για το σπίτι.</p>${back.length ? `<h2>Πρώτα, τι θυμάσαι από την προηγούμενη φορά;</h2>${back.map(k => qHtml(k, getQ(k), P.a['w' + k], 'w')).join('')}` : ''}`;
    lab = 'Στον πίνακα';
  }
  if (c.k === 'step') {
    const st = l.steps[c.n]; let qn = 0; h = `<p class="kick">Στον πίνακα, ${c.n + 1} από ${l.steps.length}</p><h1>${inlMath(st.t)}</h1><div class="board">`;
    for (const b of st.b) { if (typeof b === 'string') h += md(b); else { const k = `${id}:s${c.n}.${qn++}`; h += `<div class="ask"><p class="kick">Για πες μου</p>${qHtml(k, b, P.a[k])}</div>`; if (P.a[k] == null) { ready = false; break; } } }
    h += '</div>';
  }
  if (c.k === 'ex') {
    const e = l.ex[c.n], r = P.r[c.n] || 0; ready = r >= e.s.length;
    h = `<p class="kick">Λυμένο παράδειγμα ${c.n + 1} από ${l.ex.length}</p><h1>${inlMath(e.t)}</h1><div class="board"><div class="stmt">${md(e.q)}</div>${e.s.slice(0, r).map((x, i) => `<div class="st"><b>${i + 1}</b><div>${md(x)}</div></div>`).join('')}</div>${ready ? '' : `<p class="mut">${r ? 'Σκέψου ποιο είναι το επόμενο βήμα πριν το δεις.' : 'Δοκίμασέ το πρώτα στο τετράδιο, έστω για δύο λεπτά.'}</p><button class="btn" data-act="reveal">${r ? 'Επόμενο βήμα' : 'Δείξε μου το πρώτο βήμα'}</button>`}`;
  }
  if (c.k === 'q') { const k = `${id}:q${c.n}`; ready = P.a[k] != null; h = `<p class="kick">Η σειρά σου, ερώτηση ${c.n + 1} από ${l.quiz.length}</p><h1 class="vh">Ερώτηση ${c.n + 1}</h1>${qHtml(k, l.quiz[c.n], P.a[k])}`; lab = c.n === l.quiz.length - 1 ? 'Τέλος μαθήματος' : 'Επόμενη ερώτηση'; }
  if (c.k === 'end') {
    const d = S.done[id] || {}, nx = todayIds().find(x => !S.done[x]);
    h = `<p class="kick">Τέλος μαθήματος</p><h1>${d.s >= 80 ? 'Πολύ καλά. Το έχεις.' : d.s >= 60 ? 'Καλά. Η εργασία θα το σταθεροποιήσει.' : 'Θέλει ακόμη ένα πέρασμα.'}</h1><p class="lead">${d.r} από ${l.quiz.length} σωστές. ${d.s < 60 ? 'Διάβασε ξανά τη θεωρία με ησυχία και ξαναπροσπάθησε αύριο.' : `Οι ${l.cards.length} κάρτες του μαθήματος μπήκαν στην επανάληψη από αύριο.`}</p><h2>Η εργασία σου</h2>${hwHtml(id)}<h2>Οι σημειώσεις μου</h2><textarea data-note="${id}" rows="4" placeholder="Τι θέλω να θυμάμαι ή να ξαναρωτήσω">${esc(S.notes[id] || '')}</textarea><div class="row"><button class="btn" data-act="${nx ? 'lesson' : 'go'}" data-id="${nx || ''}" data-v="today">${nx ? 'Στο επόμενο μάθημα: ' + title(nx) : 'Τέλος για σήμερα'}</button><button class="btn g" data-act="again" data-id="${id}">Ξανά από την αρχή</button></div>`;
  }
  return `<header class="ltop"><button class="x" data-act="go" data-v="today" aria-label="Έξοδος από το μάθημα">✕</button><div class="bar" role="progressbar" aria-label="Πρόοδος μαθήματος" aria-valuenow="${P.n + 1}" aria-valuemax="${sc.length}"><i style="width:${P.n / (sc.length - 1) * 100}%"></i></div><button class="x t" data-act="go" data-v="notes" data-a="${id}">Όλο το μάθημα</button></header><article class="les">${h}</article>${c.k === 'end' ? '' : `<footer class="lbot"><button class="btn g" data-act="prev"${P.n ? '' : ' disabled'}>Πίσω</button><button class="btn" data-act="next"${ready ? '' : ' disabled'}>${lab}</button></footer>`}`;
};
function warm(id) { const a = SUB[META[id].sub].lessons.filter(l => studied(l.id) && l.id !== id && has(l.id) && !isExam(l.id)).sort((x, y) => S.done[x.id].d < S.done[y.id].d ? 1 : -1).slice(0, 2); const o = []; a.forEach((l, i) => shuffled(L[l.id].quiz.map((_, q) => q), id + l.id).slice(0, 2 - i).forEach(q => o.push(`${l.id}:q${q}`))); return o.slice(0, 3); }
function keepPos() { S.pos[P.id] = { n: P.n, a: P.a, r: P.r }; save(); }
function step(n) {
  const l = L[P.id], sc = screens(l); P.n = Math.max(0, Math.min(sc.length - 1, P.n + n));
  if (sc[P.n].k === 'end' && n > 0) finish(P.id); else keepPos(); draw(); scrollTo(0, 0); const h = $('h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
function finish(id) {
  const l = L[id], r = l.quiz.filter((_, i) => P.a[`${id}:q${i}`] === 0).length; S.done[id] = { d: ymd(), r, s: Math.round(r / l.quiz.length * 100) };
  l.cards.forEach((_, i) => { const k = `${id}:${i}`; if (!S.c[k]) S.c[k] = { i: 0, e: 2.3, d: add(ymd(), 1) }; }); touch(); keepPos();
}
const HWS = { 1: 'Το έλυσα', 2: 'Με βοήθεια', 3: 'Δεν βγήκε' };
function hwHtml(id) {
  const lang = META[id].sub === 'lang';
  return `<ol class="hw">${L[id].hw.map((h, i) => { const st = (S.hw[id] || {})[i], k = `${id}:${i}`; return `<li><p class="lv">${['', 'Εφαρμογή', 'Μέτρια', 'Επίπεδο εξετάσεων'][h.l] || ''}</p>${md(h.q)}${lang ? `<textarea data-text="${k}" rows="5" placeholder="Γράψε εδώ την απάντησή σου">${esc(S.text[k] || '')}</textarea><p class="wc mut">${words(S.text[k])}</p>` : ''}${h.h ? `<details><summary>Υπόδειξη</summary>${md(h.h)}</details>` : ''}<details><summary>Λύση</summary>${md(h.s)}</details><div class="seg" role="group" aria-label="Πώς πήγε">${[1, 2, 3].map(v => `<button class="${st === v ? 'on' : ''}" aria-pressed="${st === v}" data-act="hwm" data-id="${id}" data-i="${i}" data-s="${v}">${HWS[v]}</button>`).join('')}</div></li>`; }).join('')}</ol>`;
}
const words = t => { const n = (t || '').trim().split(/\s+/).filter(x => /[\p{L}\d]/u.test(x)).length; return n === 1 ? '1 λέξη' : n + ' λέξεις'; };
V.hw = id => `<p class="kick">${esc(SUB[META[id].sub].name)}</p><h1>Εργασία: ${title(id)}</h1><p class="lead">Σύγκρινε το τετράδιό σου με τις λύσεις και σημείωσε πώς πήγε η καθεμία.</p>${hwHtml(id)}<div class="row"><button class="btn" data-act="go" data-v="today">Έτοιμο</button><button class="btn g" data-act="go" data-v="notes" data-a="${id}">Ξαναδές τη θεωρία</button></div>`;
V.notes = id => { const l = L[id]; if (isExam(id)) return V.exam(id);
  return `<div class="row noprint"><button class="btn g" data-act="lesson" data-id="${id}">Στο μάθημα</button><button class="btn g" data-act="print">Εκτύπωση</button></div><p class="kick">${esc(SUB[META[id].sub].name)} · ${esc(META[id].par)}</p><h1>${title(id)}</h1><div class="board">${l.steps.map(s => `<h2>${inlMath(s.t)}</h2>${s.b.filter(b => typeof b === 'string').map(md).join('')}`).join('')}<h2>Παραδείγματα</h2>${l.ex.map(e => `<h3>${inlMath(e.t)}</h3><div class="stmt">${md(e.q)}</div>${e.s.map((x, i) => `<div class="st"><b>${i + 1}</b><div>${md(x)}</div></div>`).join('')}`).join('')}</div><h2>Ασκήσεις</h2>${hwHtml(id)}<h2>Οι σημειώσεις μου</h2><textarea data-note="${id}" rows="4">${esc(S.notes[id] || '')}</textarea>`; };

/* ---------- Κάρτες και τεστ ---------- */
let D = null;
V.rev = () => {
  const c = dueCards(), w = wrongs(), hw = openHw(), n = Object.keys(S.c).filter(k => inSub(k.split(':')[0])).length, any = Object.keys(S.done).some(studied);
  return `<h1>Επανάληψη</h1><p class="lead">Ό,τι μαθαίνεις ξαναγυρνά την κατάλληλη στιγμή: αύριο, σε τρεις μέρες, σε μία εβδομάδα και μετά όλο και πιο αραιά.</p>
  <ul class="list big"><li><button data-act="deck"${c.length ? '' : ' disabled'}><span><strong>Κάρτες για σήμερα</strong><small>${n ? `${n} κάρτες συνολικά` : 'Θα γεμίσουν μόλις κάνεις το πρώτο μάθημα'}</small></span><em>${c.length}</em></button></li>
  <li><button data-act="test" data-m="wrong"${w.length ? '' : ' disabled'}><span><strong>Τα λάθη μου</strong><small>Ερωτήσεις που απάντησες λάθος. Φεύγουν όταν τις βρεις σωστά άλλη μέρα</small></span><em>${w.length}</em></button></li>
  <li><button data-act="test" data-m="week"${any ? '' : ' disabled'}><span><strong>Τεστ στα τελευταία μαθήματα</strong><small>10 ερωτήσεις ανακατεμένες</small></span><em></em></button></li>
  <li><button data-act="test" data-m="all"${any ? '' : ' disabled'}><span><strong>Τεστ σε ό,τι έχω διδαχθεί</strong><small>20 ερωτήσεις από όλα τα μαθήματα</small></span><em></em></button></li></ul>
  <h2>Εργασίες που εκκρεμούν</h2>${hw.length ? `<ul class="list">${hw.slice(0, 20).map(id => row('hw', id, esc(SUB[META[id].sub].name), title(id), `${Object.keys(S.hw[id] || {}).length} από ${L[id].hw.length}`)).join('')}</ul>` : '<p class="mut">Καμία.</p>'}`;
};
V.deck = () => {
  if (!D || D.t !== 'deck') { const q = dueCards().slice(0, 25); D = { t: 'deck', q, n: 0, tot: q.length, f: false, ok: 0 }; }
  if (!D.q.length) return `<div class="narrow"><h1>${D.tot ? 'Τέλος επανάληψης' : 'Δεν έχεις κάρτες για σήμερα'}</h1><p class="lead">${D.tot ? `${D.ok} από ${pl(D.tot, 'κάρτα', 'κάρτες')} με την πρώτη.` : 'Κάθε μάθημα που τελειώνεις προσθέτει τις δικές του.'}</p><button class="btn big" data-act="go" data-v="today">Πίσω στο σήμερα</button></div>`;
  const [id, i] = D.q[0].split(':'), c = L[id].cards[i];
  return `<header class="ltop"><button class="x" data-act="go" data-v="rev" aria-label="Έξοδος">✕</button><div class="bar"><i style="width:${(D.tot - new Set(D.q).size) / D.tot * 100}%"></i></div><span class="mut">${new Set(D.q).size}</span></header><article class="les card"><p class="kick">${esc(SUB[META[id].sub].name)} · ${title(id)}</p><h1>${inlMath(c[0])}</h1>${D.f ? `<div class="ansr">${md(c[1])}</div>` : ''}</article><footer class="lbot">${D.f ? '<button class="btn g" data-act="gr" data-g="0">Δεν το ήξερα</button><button class="btn g" data-act="gr" data-g="1">Δύσκολα</button><button class="btn" data-act="gr" data-g="2">Το ήξερα</button>' : '<button class="btn" data-act="flip">Δείξε την απάντηση</button>'}</footer>`;
};
function grade(g) {
  const k = D.q.shift(), c = S.c[k], again = D.seen && D.seen[k]; (D.seen = D.seen || {})[k] = 1;
  if (g === 0) { c.i = 0; c.e = Math.max(1.4, c.e - .2); c.d = add(ymd(), 1); D.q.splice(Math.min(4, D.q.length), 0, k); }
  else if (!again) { c.i = g === 1 ? Math.max(1, Math.round(c.i * 1.3)) : c.i ? Math.max(c.i + 1, Math.round(c.i * c.e)) : 3; if (g === 1) c.e = Math.max(1.4, c.e - .1); c.d = add(ymd(), c.i); D.ok++; }
  D.f = false; touch(); save(); draw();
}
function startTest(m) {
  const d = Object.keys(S.done).filter(id => studied(id) && inSub(id) && !isExam(id)).sort((a, b) => S.done[b].d < S.done[a].d ? -1 : 1), sd = String(Date.now()); let q = [], t = '';
  const from = (ids, n) => shuffled(ids.flatMap(id => L[id].quiz.map((_, i) => `${id}:q${i}`)), sd).slice(0, n);
  if (m === 'wrong') { q = shuffled(wrongs(), sd).slice(0, 20); t = 'Τα λάθη μου'; }
  else if (m === 'week') { q = from(d.slice(0, 7), 10); t = 'Τεστ στα τελευταία μαθήματα'; }
  else if (m === 'all') { q = from(d, 20); t = 'Τεστ σε όλα'; }
  else { const s = m.slice(5); q = SUB[s].lessons.filter(l => isBase(l.id) && has(l.id)).flatMap(l => shuffled(L[l.id].quiz.map((_, i) => i), sd + l.id).slice(0, 3).map(i => `${l.id}:q${i}`)); t = 'Βάσεις: ' + SUB[s].name; }
  D = { t: 'test', m, q, n: 0, a: {}, title: t, sd }; go('test');
}
V.test = () => {
  if (!D || D.t !== 'test' || !D.q.length) return V.rev();
  if (D.n >= D.q.length) {
    const ok = D.q.filter(k => D.a[k] === 0).length; let x = '';
    if (D.m.startsWith('base')) { const ids = [...new Set(D.q.map(k => k.split(':')[0]))]; x = `<p class="lead">Όσα είχαν και τις τρεις ερωτήσεις σωστές είναι τσεκαρισμένα: τα ξέρεις και μπορούν να φύγουν από το πρόγραμμα. Αν αμφιβάλλεις για κάποιο, ξετσέκαρέ το.</p><div class="picks">${ids.map(id => { const q = D.q.filter(k => k.startsWith(id + ':')), n = q.filter(k => D.a[k] === 0).length; return `<label class="pick"><input type="checkbox" name="known" value="${id}" ${n === q.length ? 'checked' : ''}><span><strong>${title(id)}</strong><small>${n} από ${q.length} σωστές</small></span></label>`; }).join('')}</div><button class="btn big" data-act="known">Αποθήκευση</button>`; }
    else x = `<p class="lead">${ok === D.q.length ? 'Όλα σωστά.' : 'Όσα έκανες λάθος μπήκαν στα «Λάθη μου» και θα ξαναέρθουν.'}</p><button class="btn big" data-act="go" data-v="today">Πίσω στο σήμερα</button>`;
    return `<div class="narrow"><p class="kick">${esc(D.title)}</p><h1>${ok} από ${D.q.length} σωστές</h1>${x}</div>`;
  }
  const k = D.q[D.n], g = D.a[k];
  return `<header class="ltop"><button class="x" data-act="go" data-v="rev" aria-label="Έξοδος">✕</button><div class="bar"><i style="width:${D.n / D.q.length * 100}%"></i></div><span class="mut">${D.n + 1}/${D.q.length}</span></header><article class="les"><h1 class="vh">${esc(D.title)}</h1><p class="kick">${esc(SUB[META[k.split(':')[0]].sub].name)} · ${title(k.split(':')[0])}</p>${qHtml(k, getQ(k), g, D.sd)}</article><footer class="lbot"><span></span><button class="btn" data-act="tnext"${g == null ? ' disabled' : ''}>${D.n === D.q.length - 1 ? 'Αποτέλεσμα' : 'Επόμενη'}</button></footer>`;
};

/* ---------- Διαγωνίσματα ---------- */
V.exams = () => `<h1>Διαγωνίσματα</h1><p class="lead">Τρεις ώρες, 100 μονάδες, όπως στις Πανελλαδικές. Γράψε σε κόλλα, παράδωσε, και μετά βαθμολόγησε με τις λύσεις. Άφησέ τα για όταν έχεις καλύψει την ύλη.</p>${active().map(s => `<h2>${esc(SUB[s].name)}</h2><ul class="list">${SUB[s].lessons.filter(l => isExam(l.id) && has(l.id)).map(l => { const e = S.ex[l.id]; return row('exam', l.id, e ? e.end ? 'Παραδόθηκε' : 'Σε εξέλιξη' : '3 ώρες', title(l.id), e && e.end ? examTot(l.id) + '/100' : ''); }).join('')}</ul>`).join('')}`;
const examTot = id => { const m = (S.ex[id] || {}).m || {}; return Object.values(m).reduce((a, b) => a + (+b || 0), 0); };
V.exam = id => {
  const e = S.ex[id], X = L[id].exam, lang = META[id].sub === 'lang';
  if (!e) return `<div class="narrow"><p class="kick">${esc(SUB[META[id].sub].name)}</p><h1>${title(id)}</h1><div class="lead">${md(L[id].goal)}</div><p>Χρειάζεσαι κόλλες, στυλό και τρεις ώρες χωρίς διακοπή. Οι λύσεις ανοίγουν μόνο όταν παραδώσεις. Το χρονόμετρο συνεχίζει ακόμη κι αν κλείσεις την εφαρμογή.</p><div class="row"><button class="btn big" data-act="exstart" data-id="${id}">Ξεκίνα τις 3 ώρες</button><button class="btn g" data-act="go" data-v="exams">Όχι τώρα</button></div></div>`;
  if (!e.end) { clearInterval(tick); const f = () => { const r = Math.max(0, e.t + 108e5 - Date.now()), b = $('#clock'); if (b) b.textContent = r ? `${Math.floor(r / 36e5)}:${String(Math.floor(r / 6e4) % 60).padStart(2, '0')}:${String(Math.floor(r / 1e3) % 60).padStart(2, '0')}` : 'Τέλος χρόνου'; }; tick = setInterval(f, 1000); setTimeout(f); }
  return `<header class="ltop"><button class="x" data-act="go" data-v="exams" aria-label="Έξοδος">✕</button><b class="clock" id="clock">${e.end ? `<span id="tot">${examTot(id)}</span>/100 = <span id="tot20">${(examTot(id) / 5).toFixed(1).replace('.', ',')}</span>/20` : ''}</b>${e.end ? `<button class="x t" data-act="exreset" data-id="${id}">Ξανά από την αρχή</button>` : `<button class="btn" data-act="exend" data-id="${id}">Παράδοση</button>`}</header><article class="les ex"><p class="kick">${esc(SUB[META[id].sub].name)}</p><h1>${title(id)}</h1>${e.end ? '<p class="note">Σύγκρινε το γραπτό σου με τη λύση και γράψε πόσες μονάδες αξίζει κάθε ερώτημα. Να είσαι αυστηρός όσο ένας βαθμολογητής.</p>' : ''}${X.map((q, i) => { if (q.h != null && q.q == null) return `<h2 class="th">${inlMath(q.h)}</h2>${q.t ? `<div class="board">${md(q.t)}</div>` : ''}`; const [n, pt] = q.l.split(':'), k = `${id}:${i}`; return `<section class="eq"><p class="lv">${esc(n)}, ${pl(+pt, 'μονάδα', 'μονάδες')}</p>${md(q.q)}${lang ? `<textarea data-text="${k}" rows="6" placeholder="Γράψε εδώ, ή στην κόλλα σου">${esc(S.text[k] || '')}</textarea><p class="wc mut">${words(S.text[k])}</p>` : ''}${e.end ? `<details open><summary>Λύση</summary>${md(q.s)}${q.h ? `<div class="box tip"><h4>Βαθμολόγηση</h4>${md(q.h)}</div>` : ''}</details><label class="mark">Οι μονάδες μου <input type="number" min="0" max="${pt}" step="0.5" data-mark="${i}" data-id="${id}" value="${(e.m || {})[i] ?? ''}"> από ${pt}</label>` : ''}</section>`; }).join('')}</article>`;
};

V.set = () => `<h1>Ρυθμίσεις</h1><h2>Στόχος</h2><p>${S.dir === 'both' ? 'Μαθηματικά και Βιολογία' : S.dir === 'math' ? 'Με Μαθηματικά' : 'Με Βιολογία'}, Πανελλαδικές ${S.year}, ${pl(S.days.length, 'μέρα', 'μέρες')} την εβδομάδα.</p><button class="btn g" data-act="go" data-v="setup">Αλλαγή</button>
<h2>Μέγεθος γραμμάτων</h2><div class="seg">${[[.9, 'Μικρά'], [1, 'Κανονικά'], [1.15, 'Μεγάλα'], [1.3, 'Πολύ μεγάλα']].map(([v, t]) => `<button class="${S.size === v ? 'on' : ''}" data-act="size" data-s="${v}">${t}</button>`).join('')}</div>
<h2>Αντίγραφο ασφαλείας</h2><p class="mut">Η πρόοδος μένει σε αυτόν τον browser. Με το αρχείο τη μεταφέρεις σε άλλη συσκευή.</p><div class="row"><button class="btn g" data-act="export">Αποθήκευση σε αρχείο</button><label class="btn g">Φόρτωση από αρχείο<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
<h2>Από την αρχή</h2><button class="btn g" data-act="reset">Διαγραφή όλης της προόδου</button>
<h2>Για τα μαθήματα</h2><p>Ακολουθούν την επίσημη εξεταστέα ύλη 2027 (απόφαση 90176/Δ2, ΦΕΚ Β΄ 4210/13.7.2026). Γράφτηκαν με τεχνητή νοημοσύνη και δεν τα έχει ελέγξει καθηγητής. Αν κάτι διαφέρει από το σχολικό βιβλίο, ισχύει το βιβλίο.</p><p><a href="https://ebooks.edu.gr" target="_blank" rel="noopener">Σχολικά βιβλία (ebooks.edu.gr)</a></p><p class="mut">Copyright © by Chronis Makris</p>`;

/* ---------- Ενέργειες ---------- */
function dl(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5e3); }
const A = {
  go: d => { if (d.v !== 'lesson') P = null; D = null; go(d.v, d.a); }, lesson: d => openLesson(d.id), hw: d => go('hw', d.id), exam: d => go('exam', d.id), deck: () => { D = null; go('deck'); }, test: d => startTest(d.m),
  start: () => { S.ready = true; replan(); go('today'); },
  extra: () => { const x = simQueue().take(S.plan.ids.length + 1).find(id => !S.plan.ids.includes(id)); if (x) { S.plan.ids.push(x); save(); openLesson(x); } },
  next: () => step(1), prev: () => step(-1), again: d => { delete S.pos[d.id]; P = null; save(); go('lesson', d.id); },
  reveal: () => { const n = screens(L[P.id])[P.n].n; P.r[n] = (P.r[n] || 0) + 1; keepPos(); draw(); const x = $$('.st').pop(); if (x) x.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
  ans: d => {
    const i = +d.i, k = d.k;
    if (R.v === 'test') { D.a[k] = i; if (!D.m.startsWith('base')) record(k, i === 0); touch(); }
    else { const w = P.n === 0; P.a[(w ? 'w' : '') + k] = i; record(k, i === 0); keepPos(); }
    save(); const y = scrollY; draw(); scrollTo(0, y); const e = $(`[data-k="${CSS.escape(k)}"] .why`); if (e) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  },
  tnext: () => { D.n++; if (D.n >= D.q.length && D.m === 'week') { S.week = Object.keys(S.done).filter(studied).length; save(); } draw(); scrollTo(0, 0); },
  known: () => { $$('[name=known]').forEach(e => { const id = e.value; if (e.checked) { if (!studied(id)) S.done[id] = { d: ymd(), known: true }; } else if ((S.done[id] || {}).known) delete S.done[id]; }); replan(); toast('Το πρόγραμμα ενημερώθηκε.'); D = null; go('today'); },
  flip: () => { D.f = true; draw(); }, gr: d => grade(+d.g),
  hwm: (d, b) => { const h = S.hw[d.id] = S.hw[d.id] || {}, v = +d.s; if (h[d.i] === v) delete h[d.i]; else h[d.i] = v; touch(); save(); $$('button', b.parentElement).forEach(x => { const on = h[d.i] === +x.dataset.s; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); },
  exstart: d => { S.ex[d.id] = { t: Date.now(), m: {} }; save(); draw(); scrollTo(0, 0); },
  exend: d => { if (!confirm('Παραδίδεις; Θα ανοίξουν οι λύσεις.')) return; S.ex[d.id].end = Date.now(); S.done[d.id] = { d: ymd() }; touch(); save(); clearInterval(tick); draw(); scrollTo(0, 0); },
  exreset: d => { if (!confirm('Να σβηστεί η βαθμολογία και να ξεκινήσει από την αρχή;')) return; delete S.ex[d.id]; delete S.done[d.id]; save(); draw(); },
  size: d => { S.size = +d.s; save(); draw(); }, print: () => print(),
  export: () => dl(`idiaitera360-${ymd()}.json`, JSON.stringify(S), 'application/json'),
  reset: () => { if (!confirm('Να σβηστεί όλη η πρόοδος, οι σημειώσεις και οι βαθμοί; Δεν επανέρχονται.')) return; S = fresh(); save(); go('setup'); },
  ics: () => {
    const f = forecast(), p = s => s.replace(/-/g, ''), x = s => s.replace(/\$|\\/g, '').replace(/([,;])/g, '\\$1');
    const ev = f.map(([d, ids]) => `BEGIN:VEVENT\r\nUID:${d}@idiaitera360\r\nDTSTAMP:${p(ymd())}T000000Z\r\nDTSTART;VALUE=DATE:${p(d)}\r\nDTEND;VALUE=DATE:${p(add(d, 1))}\r\nSUMMARY:${x(ids.map(id => SUB[META[id].sub].name + ': ' + META[id].title).join(' + '))}\r\nEND:VEVENT`);
    active().forEach(s => ev.push(`BEGIN:VEVENT\r\nUID:ex-${s}-${S.year}@idiaitera360\r\nDTSTAMP:${p(ymd())}T000000Z\r\nDTSTART;VALUE=DATE:${p(EXAMS[S.year][s])}\r\nSUMMARY:ΕΞΕΤΑΣΗ ${x(SUB[s].name)}${EXAMS[S.year].sure ? '' : ' (εκτίμηση)'}\r\nEND:VEVENT`));
    dl('idiaitera360.ics', `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Idiaitera360//EL\r\n${ev.join('\r\n')}\r\nEND:VCALENDAR\r\n`, 'text/calendar');
  }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) A[b.dataset.act](b.dataset, b); });
document.addEventListener('input', e => {
  const t = e.target, d = t.dataset;
  if (d.note) { S.notes[d.note] = t.value; save(); }
  if (d.text) { S.text[d.text] = t.value; const w = t.nextElementSibling; if (w) w.textContent = words(t.value); save(); }
  if (d.mark) { const x = S.ex[d.id]; x.m = x.m || {}; x.m[d.mark] = t.value === '' ? '' : Math.max(0, Math.min(+t.max, +t.value)); save(); $('#tot').textContent = examTot(d.id); $('#tot20').textContent = (examTot(d.id) / 5).toFixed(1).replace('.', ','); }
  if (t.id === 'find') { $('#hits').innerHTML = search(t.value); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (R.v === 'setup' && t.name) {
    if (t.name === 'dir') S.dir = t.value; if (t.name === 'year') S.year = +t.value; if (t.name === 'per') S.per = +t.value;
    if (t.name === 'day') S.days = $$('[name=day]:checked').map(x => +x.value);
    if (S.ready) replan(); save(); const y = scrollY, n = t.name, v = t.value; draw(); scrollTo(0, y); const f = $(`[name=${n}][value="${v}"]`); if (f) f.focus({ preventScroll: true });
  }
  if (t.id === 'imp' && t.files[0]) t.files[0].text().then(x => { const o = JSON.parse(x); if (!o || typeof o.done !== 'object' || !Array.isArray(o.days)) throw 0; if (!confirm('Η τωρινή πρόοδος θα αντικατασταθεί από το αρχείο. Συνέχεια;')) return; S = Object.assign(fresh(), o); save(); toast('Η πρόοδος φορτώθηκε.'); go('today'); }).catch(() => toast('Το αρχείο δεν είναι αντίγραφο αυτής της εφαρμογής.'));
});
document.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === 'ArrowRight') { const b = $('[data-act=next],[data-act=tnext],[data-act=flip]'); if (b && !b.disabled) b.click(); }
  if (e.key === 'ArrowLeft') { const b = $('[data-act=prev]'); if (b && !b.disabled) b.click(); }
  const n = ['1', '2', '3', '4', '5'].indexOf(e.key); if (n >= 0) { const q = $$('.q').find(q => $('.opt:not([disabled])', q)); if (q) { const o = $$('.opt', q)[n]; if (o) o.click(); } }
});
addEventListener('popstate', () => { P = null; route(); });
addEventListener('focus', () => { if (R.v === 'today' && S.ready && S.plan && S.plan.d !== ymd()) draw(); });
route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
