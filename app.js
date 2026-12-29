{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = s => esc(s).replace(/\*(.+?)\*/g, '<em>$1</em>');
const W = {A:30, B:15, C:35, D:20}, HE = {A:'הבנת הנקרא', B:'דקדוק', C:'טקסט ארוך', D:'השלמות'};
const INS = {A:'קראו את הטקסט ובחרו את הסיום המתאים ביותר לכל משפט.', B:'בחרו את המילה שיוצרת משפט תקין וטבעי.', C:'קראו את הטקסט ובחרו את הסיום המתאים ביותר לכל משפט.', D:'לכל חסר בחרו אחת מארבע אפשרויות.'};

/* ---------- parse the exam bank ---------- */
const E = {}, Q = {};
{
  let e, s, q;
  for (const l of EX.join('\n').split('\n')) {
    let m;
    if (m = l.match(/^@ (\d+)\|(.+)\|(.+)/)) { e = E[+m[1]] = {n:+m[1], name:m[2], topic:m[3], S:{}}; s = null; }
    else if (m = l.match(/^#([A-D]) (.+)/)) { s = e.S[m[1]] = {k:m[1], title:m[2], paras:[], ids:[]}; }
    else if (!s || !l.trim()) continue;
    else if (m = l.match(/^\? (\w+)\|(.+)/)) { q = {id:'e'+e.n+s.k+(s.ids.length+1), n:e.n, sec:s.k, sk:m[1], stem:m[2], roman:[], opts:[], note:''}; Q[q.id] = q; s.ids.push(q.id); }
    else if (/^I+V?\. /.test(l)) q.roman.push(l);
    else if (/^[+-] /.test(l)) q.opts.push(l.slice(2));
    else if (l.startsWith('! ')) q.note = l.slice(2);
    else {
      const p = [], parts = l.split(/\[([^\]]*)\]/);
      parts.forEach((x, i) => {
        if (i % 2 === 0) { p.push(x); return; }
        const [o, sk, note] = x.split('#');
        const g = {id:'e'+e.n+s.k+(s.ids.length+1), n:e.n, sec:s.k, sk, note, gap:true, opts:o.split('|').map(v => v === '0' ? '(ללא)' : v)};
        Q[g.id] = g; s.ids.push(g.id); p.push(g);
      });
      s.paras.push(p);
      for (const g of p) if (g.gap) {
        const t = p.map(x => x.gap ? (x === g ? '\u0001' : x.opts[0] === '(ללא)' ? '' : x.opts[0]) : x).join('');
        g.stem = (t.split(/(?<=[.?!])\s+(?=[A-Z\u0001])/).find(x => x.includes('\u0001')) || t).replace('\u0001', '_____').replace(/ {2,}/g, ' ');
      }
    }
  }
}
const order = id => { // stable shuffle, so a question always looks the same
  let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = Q[id].opts.map((_, i) => i);
  for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const paper = pid => {
  const m = /^(exam|sim)-(\d+)$/.exec(pid); if (!m) return null; const k = +m[2];
  const ns = m[1] === 'exam' ? [k] : [2*k-1, 2*k]; if (!ns.every(n => E[n])) return null;
  return {pid, ns, title: m[1] === 'exam' ? `מבחן ${k}: ${E[k].topic}` : `הדמיה כפולה ${k} (מבחנים ${ns[0]} ו-${ns[1]})`, ids: k2 => ns.flatMap(n => E[n].S[k2].ids), min: m[1] === 'exam' ? 60 : 120};
};

/* ---------- saved state: private database, mirrored in this browser ---------- */
const KEY = 'tl-exam-v1';
let S = {att:{}, draft:{}}, col = null, db = null, base = '';
try { const x = JSON.parse(localStorage.getItem(KEY)); if (x && x.att && x.draft) S = x; } catch {}
const local = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const say = t => $('#save').textContent = t;
const chain = {}, timers = {};
const push = (id, val) => { // one write at a time per document
  if (!db) return;
  chain[id] = (chain[id] || Promise.resolve()).then(() => val ? db.doc(base + '/' + id).set(val) : db.doc(base + '/' + id).delete()).then(() => say('ההתקדמות והטעויות נשמרו בחשבון שלך.'), () => say('השמירה לחשבון נכשלה כרגע. ההתקדמות נשמרת בינתיים בדפדפן הזה.'));
};
const later = (id, get) => { clearTimeout(timers[id]); timers[id] = setTimeout(() => push(id, get()), 1500); };
const saveAtt = a => { S.att[a.id] = a; local(); later(a.id, () => S.att[a.id]); };
const saveDraft = d => { S.draft[d.pid] = d; local(); later('draft-' + d.pid, () => S.draft[d.pid] || null); };
const dropDraft = pid => { delete S.draft[pid]; local(); clearTimeout(timers['draft-' + pid]); push('draft-' + pid, null); };
const cleanAns = o => Object.fromEntries(Object.entries(o || {}).filter(([k, v]) => Q[k] && Q[k].opts[+v] !== undefined).map(([k, v]) => [k, +v]));
async function connect() {
  say('ההתקדמות נשמרת בדפדפן הזה.');
  try {
    const c = window.claude; if (!c || !c.use) return;
    const [d, u] = await Promise.all([c.use('db'), c.use('user')]); if (!d || !u) return;
    const uid = await u.id(); if (!uid) return;
    const p = 'data/users/' + uid, snap = await d.collection(p).get();
    db = d; base = p;
    const seen = new Set();
    snap.docs.forEach(x => {
      const v = x.data(); seen.add(x.id);
      if (x.id.startsWith('draft-')) { const o = S.draft[v.pid]; if (paper(String(v.pid)) && (!o || +o.ts < +v.ts) && !(work && work.pid === v.pid)) S.draft[v.pid] = {pid:String(v.pid), mode:v.mode === 'exam' ? 'exam' : 'learn', el:+v.el || 0, ts:+v.ts || 0, ans:cleanAns(v.ans)}; }
      else if (x.id.startsWith('att-')) { const o = S.att[x.id]; if (!o || Object.keys(o.ans).length <= Object.keys(v.ans || {}).length) S.att[x.id] = {id:x.id, pid:String(v.pid), kind:String(v.kind), ts:+v.ts || 0, el:+v.el || 0, score:v.score == null ? null : +v.score, sec:v.sec || null, ans:cleanAns(v.ans)}; }
    });
    local();
    for (const a of Object.values(S.att)) if (!seen.has(a.id)) push(a.id, a);
    say('ההתקדמות והטעויות נשמרות בחשבון שלך ויופיעו גם במכשיר אחר.');
    if (!work) route();
  } catch { say('אין כרגע חיבור לשמירה בחשבון. ההתקדמות נשמרת בדפדפן הזה.'); }
}

/* ---------- statistics ---------- */
const atts = () => Object.values(S.att).sort((a, b) => a.ts - b.ts);
function stats() {
  const hist = {}, sk = {};
  for (const k in SK) sk[k] = {ok:0, n:0};
  for (const a of atts()) for (const [id, v] of Object.entries(a.ans)) { if (!Q[id]) continue; const ok = +v === 0; (hist[id] ??= []).push(+v); const t = sk[Q[id].sk]; t.n++; if (ok) t.ok++; }
  const open = Object.keys(hist).filter(id => hist[id].at(-1) !== 0);
  const fixed = Object.keys(hist).filter(id => hist[id].at(-1) === 0 && hist[id].some(v => v !== 0));
  const rank = Object.keys(SK).filter(k => sk[k].n >= 3).sort((a, b) => sk[a].ok / sk[a].n - sk[b].ok / sk[b].n || sk[b].n - sk[a].n);
  return {hist, sk, open, fixed, rank, papers: atts().filter(a => a.kind === 'paper')};
}
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const bar = (label, p, txt) => `<div class="bar"><span>${label}</span><div><i style="width:${p}%"></i></div><span class="num">${txt}</span></div>`;
const mmss = s => { const a = Math.abs(Math.round(s)); return (s < 0 ? '-' : '') + String(Math.floor(a / 60)).padStart(2, '0') + ':' + String(a % 60).padStart(2, '0'); };

/* ---------- home ---------- */
function home() {
  const st = stats(), best = {};
  for (const a of st.papers) { const p = paper(a.pid); if (!p) continue; for (const n of p.ns) for (const k in W) { const ids = E[n].S[k].ids, r = pct(ids.filter(i => a.ans[i] === 0).length, ids.length); (best[n] ??= {})[k] = Math.max(best[n]?.[k] ?? 0, r); } }
  const tops = [...new Set(Object.values(E).map(e => e.topic))];
  $('#sheet').innerHTML = tops.map(t => `<section class="grp"><h2>${t}</h2><div class="strips">${Object.values(E).filter(e => e.topic === t).map(e => { const b = best[e.n]; return `<a class="strip" href="#exam-${e.n}"><b class="num">${e.n}</b><span class="en">${esc(e.name)}</span><span class="bub">${Object.keys(W).map(k => `<i class="${b ? b[k] >= 65 ? 'ok' : 'bad' : ''}">${k}</i>`).join('')}</span><small>${S.draft['exam-' + e.n] ? 'באמצע, אפשר להמשיך' : b ? 'ציון מיטבי ' + Math.round(Object.keys(W).reduce((x, k) => x + b[k] * W[k] / 100, 0)) : e.n > 16 ? 'שמור להדמיות' : 'עוד לא נפתר'}</small></a>`; }).join('')}</div></section>`).join('');
  $('#sims').innerHTML = Array.from({length:10}, (_, i) => `<a class="btn" href="#sim-${i + 1}">${2*i+1} + ${2*i+2}${S.draft['sim-' + (i + 1)] ? ' (באמצע)' : ''}</a>`).join('');
  const next = Object.values(E).find(e => !best[e.n]);
  $('#quick').innerHTML = (next ? `<a class="btn go" href="#exam-${next.n}">${next.n === 1 ? 'להתחיל במבחן 1' : 'למבחן הבא: ' + next.n}</a>` : '') + (st.open.length ? `<a class="btn" href="#drill-mistakes">לתקן ${st.open.length} טעויות</a>` : '<a class="btn" href="#method">איך ניגשים?</a>');
}

/* ---------- method ---------- */
const PLANS = {180:[['A',40],['B',20],['D',30],['C',55],['חזרה',20],['בונוס',15]], 210:[['A',45],['B',25],['D',35],['C',65],['חזרה',25],['בונוס',15]], 225:[['A',50],['B',25],['D',40],['C',70],['חזרה',25],['בונוס',15]]};
let plan = 210; try { plan = +localStorage.getItem('tl-plan') || 210; } catch {}
if (!PLANS[plan]) plan = 210;
function method() {
  const now = new Date(), d = Math.round((new Date(2027, 0, 31) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  $('#days').textContent = d >= 0 ? d : '0';
  $('#bstat').innerHTML = [['זמנים ופסיב', 28], ['מילים מבלבלות', 21], ['כמות ושייכות', 16], ['to, ing, V3', 14], ['מילות יחס', 12], ['זיקה וקישור', 9], ['צורת המילה', 9], ['a / an / the', 6], ['מודאלים', 5]].map(([l, n]) => bar(l, n / 28 * 100, n)).join('');
  $('#tsel').innerHTML = [[180, '3 שעות (רשמי)'], [210, '3.5 שעות'], [225, '3:45 (הארכה 25%)']].map(([v, l]) => `<button data-plan="${v}" aria-pressed="${v === plan}">${l}</button>`).join('');
  $('#time').innerHTML = PLANS[plan].map(([l, m]) => `<div style="flex:${m}"><b>${l}</b>${m} ד'</div>`).join('');
  $('#path').innerHTML = [['A', 21, 30], ['B', 10.5, 15], ['C', 21, 35], ['D', 13, 20]].map(([l, a, b]) => bar(l + ' ' + HE[l], a / b * 100, `${a}/${b}`)).join('');
  const u = 'https://humanities.technion.ac.il/wp-content/uploads/2022/05/';
  $('#off').innerHTML = [['s-practice1-2', 's-key1'], ['Exam-2', 's-key2'], ['s-practice3', 's-key3'], ['s-practice4', 's-key4']].map(([a, b], i) => `<div class="row" style="padding:5px 0"><b>מבחן רשמי ${i + 1}</b><a href="${u + a}.doc">שאלון</a><a href="${u + b}.doc">תשובות</a></div>`).join('');
}

/* ---------- topics and drills ---------- */
const GR = ['tv','cv','qn','nf','pr','wf','rc','co','cn','ar','md'];
function topics() {
  const st = stats();
  const card = k => { const [n, where, rule, how, ex] = SK[k], t = st.sk[k]; return `<div class="card"><h3>${n} <span class="soft" style="font-weight:400">חלק <bdi>${where}</bdi></span></h3><p>${esc(rule)}</p><p class="soft">${esc(how)}</p><p class="${/[א-ת]/.test(ex) ? 'note' : 'en'}">${esc(ex)}</p><div class="row"><a class="btn" href="#drill-${k}">לתרגל</a><span class="soft">${t.n ? `${pct(t.ok, t.n)}% נכון מתוך ${t.n}` : 'עוד אין נתונים'}</span></div></div>`; };
  $('#gcards').innerHTML = GR.map(card).join('');
  $('#rcards').innerHTML = Object.keys(SK).filter(k => !GR.includes(k)).map(card).join('');
}
let work = null, tick = null;
function drill(k) {
  const st = stats(), mis = k === 'mistakes';
  let ids;
  if (mis) ids = st.open.slice(-15).reverse();
  else {
    const done = new Set(st.papers.flatMap(a => paper(a.pid)?.ns || []));
    const pool = Object.keys(Q).filter(i => Q[i].sk === k && (Q[i].n <= 16 || done.has(Q[i].n)));
    const rate = i => st.open.includes(i) ? 0 : !st.hist[i] ? 1 : 2;
    ids = pool.map(i => [rate(i) + Math.random() * .9, i]).sort((a, b) => a[0] - b[0]).slice(0, 12).map(x => x[1]);
  }
  work = {pid:'drill-' + k, drill:true, mode:'learn', ids, ans:{}, id:'att-' + Date.now()};
  const title = mis ? 'תיקון טעויות' : SK[k][0];
  $('#wk').innerHTML = `<div class="field"><div class="w pad"><h1>${title}</h1><p style="margin-top:12px">${mis ? 'עונים שוב. תשובה נכונה מורידה את הטעות מהרשימה.' : esc(SK[k][3])}</p></div></div><div class="w pad">${ids.length ? ids.map((id, i) => qHTML(id, i + 1, true)).join('') + '<div id="dres" role="status"></div>' : '<p>אין כרגע טעויות פתוחות. פתרו מבחן, והטעויות יחכו כאן.</p>'}<div class="row"><a class="btn" href="${mis ? '#report' : '#topics'}">חזרה</a>${ids.length ? '<button data-again>סבב נוסף</button>' : ''}</div></div>`;
}

/* ---------- questions ---------- */
const letters = 'abcd';
function qHTML(id, no, ctx) {
  const q = Q[id], sec = E[q.n].S[q.sec];
  return `<fieldset class="q" id="q-${id}">${ctx ? `<div class="row" style="margin-bottom:6px"><span class="tag">מבחן ${q.n}, חלק ${q.sec}</span></div>` : ''}${ctx && !q.gap ? `<details style="margin-bottom:8px"><summary style="cursor:pointer;padding:8px 0;color:var(--red)">להציג את הטקסט</summary><div class="en text note">${passage(sec)}</div></details>` : ''}<legend class="en">${no}. ${fmt(q.stem)}</legend><div class="en">${(q.roman || []).map(r => `<div>${esc(r)}</div>`).join('')}${order(id).map((o, i) => `<label data-o="${o}"><input type="radio" name="${id}" id="${id}-${o}" value="${o}"><span>${letters[i]}. ${esc(q.opts[o])}</span></label>`).join('')}</div><div class="fb" aria-live="polite"></div></fieldset>`;
}
const passage = s => s.paras.map((p, i) => `<p>${s.k === 'A' || s.k === 'C' ? `<b>(${i + 1})</b> ` : ''}${p.map(x => x.gap ? `<b>${esc(x.opts[0])}</b>` : fmt(x)).join('')}</p>`).join('');
const noteHTML = (id, v) => { const q = Q[id], ok = v === 0; return `<div class="note"><p><b class="${ok ? 'yes' : 'no'}">${ok ? 'נכון' : v === undefined ? 'לא נענה' : 'לא נכון'}</b> <span class="tag">${SK[q.sk][0]}</span></p>${ok ? '' : `<p>התשובה: <bdi class="en">${esc(q.opts[0])}</bdi></p>`}<p>${esc(q.note)}</p></div>`; };
function reveal(id) { // paint one answered (or skipped) question
  const q = Q[id], v = work.ans[id], f = document.getElementById('q-' + id), s = document.getElementById('g-' + id);
  if (f) { f.querySelectorAll('label').forEach(l => { const o = +l.dataset.o; l.classList.toggle('ok', o === 0); l.classList.toggle('bad', o === v && v !== 0); l.firstElementChild.disabled = true; }); f.querySelector('.fb').innerHTML = noteHTML(id, v); }
  if (s) { s.disabled = true; s.className = v === 0 ? 'ok' : 'bad'; const box = document.getElementById('n-' + id); box.innerHTML = `<div class="row" style="margin-top:8px"><b class="num">${s.dataset.no}.</b><bdi class="en">${fmt(q.stem)}</bdi></div>` + noteHTML(id, v); }
}

/* ---------- exam ---------- */
function start(pid) {
  const p = paper(pid), d = S.draft[pid], prev = atts().filter(a => a.kind === 'paper' && a.pid === pid).at(-1);
  work = null; clearInterval(tick);
  $('#wk').innerHTML = `<div class="field"><div class="w pad"><h1>${p.title}</h1><p class="en" style="font-size:20px;margin-top:12px;text-align:right">${p.ns.map(n => esc(E[n].name)).join(' / ')}</p><p>${Object.keys(W).map(k => `<bdi>${k}</bdi>: ${p.ids(k).length} שאלות`).join(', ')}.</p><div class="row">${d ? `<button class="go" data-start="resume">להמשיך (${Object.keys(d.ans).length} תשובות)</button>` : ''}<button class="${d ? '' : 'go'}" data-start="learn">תרגול עם הסבר מיידי</button><button data-start="exam">תנאי מבחן, ${p.min} דקות</button>${prev ? '<button data-start="review">לראות את הפתרון האחרון</button>' : ''}</div>${d ? '<p class="soft" style="margin-top:12px">התחלה חדשה תמחק את התשובות של הניסיון שבאמצע.</p>' : ''}</div></div>`;
  $('#wk').dataset.pid = pid;
}
function open(pid, mode) {
  const d = S.draft[pid];
  if (mode === 'review') { const a = atts().filter(x => x.kind === 'paper' && x.pid === pid).at(-1); work = {pid, mode:'exam', ans:{...a.ans}, el:a.el, done:a, cur:'A'}; }
  else { work = mode === 'resume' ? {pid, mode:d.mode, ans:{...d.ans}, el:d.el, cur:'A'} : {pid, mode, ans:{}, el:0, cur:'A'}; save(); clearInterval(tick); let t0 = Date.now(); tick = setInterval(() => { const n = Date.now(); if (!work || work.done || work.drill) return; if (n - t0 < 15000) work.el += (n - t0) / 1000; t0 = n; clock(); if (Math.round(work.el) % 20 === 0) save(); }, 1000); }
  frame();
}
const save = () => saveDraft({pid:work.pid, mode:work.mode, ans:work.ans, el:Math.round(work.el), ts:Date.now()});
function clock() { const c = $('#clock'); if (c) c.textContent = work.mode === 'exam' && !work.done ? mmss(paper(work.pid).min * 60 - work.el) : mmss(work.el); }
function frame() {
  const p = paper(work.pid);
  $('#wk').innerHTML = `<div class="top"><div class="w"><span class="tabs" role="group" aria-label="חלקי המבחן">${Object.keys(W).map(k => `<button data-tab="${k}">${k}</button>`).join('')}</span><span class="clock num" id="clock"></span><span id="cnt" class="soft"></span><span style="flex:1"></span>${work.done ? `<a class="btn" href="#exams">למבחנים</a>` : '<button class="go" data-finish>סיום וציון</button>'}</div></div><div class="w pad"><div id="res"></div><div id="body"></div></div>`;
  if (work.done) result();
  section(); clock();
}
function section() {
  const p = paper(work.pid), k = work.cur; let no = 0;
  document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === k));
  $('#body').innerHTML = `<p class="soft">חלק <bdi>${k}</bdi>, ${HE[k]}, ${W[k]} נקודות. ${INS[k]}</p>` + p.ns.map(n => {
    const s = E[n].S[k];
    if (k === 'A' || k === 'C') return `<div class="read" style="margin-bottom:40px"><article class="en text" tabindex="0"><h2>${esc(s.title)}</h2>${passage(s)}</article><div>${s.ids.map(id => qHTML(id, ++no)).join('')}</div></div>`;
    return `<article class="en text gap" style="margin-bottom:20px"><h2>${esc(s.title)}</h2>${s.paras.map(q => `<p style="max-width:none">${q.map(x => { if (!x.gap) return fmt(x); no++; return `<span class="nb"><sup>(${no})</sup><select id="g-${x.id}" data-no="${no}" aria-label="blank ${no}"><option value=""></option>${order(x.id).map(o => `<option value="${o}">${esc(x.opts[o])}</option>`).join('')}</select></span>`; }).join('')}</p>`).join('')}</article><div style="margin-bottom:36px">${s.ids.map(id => `<div id="n-${id}" aria-live="polite"></div>`).join('')}</div>`;
  }).join('') + `<div class="row">${k !== 'D' ? `<button data-tab="${'BCD'['ABC'.indexOf(k)]}">לחלק הבא</button>` : work.done ? '' : '<button class="go" data-finish>סיום וציון</button>'}</div><p id="ask" role="alert"></p>`;
  for (const id of p.ids(k)) { const v = work.ans[id]; if (v !== undefined) { const s = document.getElementById('g-' + id), r = document.getElementById(id + '-' + v); if (s) s.value = v; if (r) r.checked = true; } if (work.done || (work.mode === 'learn' && v !== undefined)) reveal(id); }
  count();
}
function count() { const p = paper(work.pid), ids = p.ids(work.cur); $('#cnt').textContent = `${ids.filter(i => work.ans[i] !== undefined).length} מתוך ${ids.length} בחלק ${work.cur}`; }
function answer(id, v) {
  if (work.done || !Q[id]) return;
  if (work.drill) {
    if (work.ans[id] !== undefined) return;
    work.ans[id] = v; reveal(id); saveAtt({id:work.id, pid:work.pid, kind:'drill', ts:+work.id.slice(4), el:0, score:null, sec:null, ans:{...work.ans}});
    const n = Object.keys(work.ans).length, ok = Object.values(work.ans).filter(x => x === 0).length;
    if (n === work.ids.length) $('#dres').innerHTML = `<h2>${ok} מתוך ${n} נכונות</h2>`;
    return;
  }
  if (work.mode === 'learn' && work.ans[id] !== undefined) return;
  if (Number.isNaN(v)) delete work.ans[id]; else work.ans[id] = v;
  if (work.mode === 'learn') reveal(id);
  save(); count();
}
let sure = false;
function finish() {
  const p = paper(work.pid), all = Object.keys(W).flatMap(p.ids), miss = all.filter(i => work.ans[i] === undefined);
  if (miss.length && !sure) { sure = true; const by = Object.keys(W).filter(k => p.ids(k).some(i => miss.includes(i))).join(', '); $('#ask').textContent = `נשארו ${miss.length} שאלות ריקות (חלקים ${by}). במבחן לא משאירים ריק. לחיצה נוספת על "סיום וציון" תסיים בכל זאת.`; $('#ask').scrollIntoView({block:'center'}); return; }
  sure = false; clearInterval(tick);
  const sec = {}; let score = 0;
  for (const k in W) { const ids = p.ids(k), ok = ids.filter(i => work.ans[i] === 0).length; sec[k] = [ok, ids.length]; score += W[k] * ok / ids.length; }
  const a = {id:'att-' + Date.now(), pid:work.pid, kind:'paper', ts:Date.now(), el:Math.round(work.el), score:Math.round(score * 10) / 10, sec, ans:{...work.ans}};
  saveAtt(a); dropDraft(work.pid); work.done = a; work.cur = 'A'; frame(); scrollTo(0, 0);
}
function result() {
  const a = work.done, sk = {};
  for (const [id, v] of Object.entries(a.ans)) if (v !== 0) sk[Q[id].sk] = (sk[Q[id].sk] || 0) + 1;
  const top = Object.entries(sk).sort((x, y) => y[1] - x[1]).slice(0, 3);
  $('#res').innerHTML = `<div class="two res"><div><div class="big num">${a.score}</div><h2>${a.score >= 65 ? 'מעל ציון העובר' : `חסרות ${Math.round((65 - a.score) * 10) / 10} נקודות ל-65`}</h2><p>זמן: <bdi>${mmss(a.el)}</bdi>. ההסברים מופיעים מתחת לכל שאלה, בארבעת החלקים.</p><div class="row"><a class="btn go" href="#report">לדוח שלי</a><a class="btn" href="#drill-mistakes">לתקן טעויות</a></div></div><div>${Object.keys(W).map(k => bar(`<bdi>${k}</bdi> ${HE[k]}`, pct(...a.sec[k].map(Number)), `${+a.sec[k][0]}/${+a.sec[k][1]}`)).join('')}${top.length ? `<p style="margin-top:12px"><b>הנושאים עם הכי הרבה טעויות:</b> ${top.map(([k, n]) => `${SK[k][0]} (${n})`).join(', ')}.</p>` : ''}</div></div>`;
}

/* ---------- report ---------- */
let filter = '';
function report() {
  const st = stats(), P = st.papers, el = $('#rep');
  if (!Object.keys(st.hist).length) { el.innerHTML = `<div class="field"><div class="w pad"><h1>הדוח שלך יתמלא אחרי המבחן הראשון</h1><p style="font-size:18px;margin:14px 0">כל תשובה נרשמת לפי נושא. כאן יופיעו שלושת הנושאים שהכי כדאי לחזק, מגמת הציונים וכל הטעויות עם ההסבר.</p><a class="btn go" href="#exam-1">להתחיל במבחן 1</a></div></div>`; return; }
  const last = P.slice(-3), avg = last.length ? Math.round(last.reduce((x, a) => x + a.score, 0) / last.length) : null;
  const weak = st.rank.filter(k => st.sk[k].ok < st.sk[k].n).slice(0, 3);
  const sec = {A:[0,0],B:[0,0],C:[0,0],D:[0,0]}; for (const a of last) for (const k in sec) { sec[k][0] += +a.sec[k][0]; sec[k][1] += +a.sec[k][1]; }
  if (filter && !st.open.some(i => Q[i].sk === filter)) filter = '';
  const list = st.open.filter(i => !filter || Q[i].sk === filter).reverse(), kinds = [...new Set(st.open.map(i => Q[i].sk))];
  el.innerHTML = `<div class="field"><div class="w pad"><h1>${avg === null ? 'על מה לשים לב' : avg >= 65 ? `ממוצע ${avg}, מעל 65` : `ממוצע ${avg}, חסרות ${65 - avg} נקודות`}</h1><p style="font-size:18px;margin-top:12px">${last.length > 1 ? `לפי ${last.length} המבחנים האחרונים. ` : last.length ? 'לפי מבחן אחד. ' : ''}${st.open.length} טעויות פתוחות, ${st.fixed.length} תוקנו.</p><div class="row"><a class="btn go" href="#drill-mistakes">לתקן טעויות</a><button data-copy>העתקת הדוח</button><span id="copied" role="status"></span></div>
  <div class="focus">${weak.map(k => `<div><b class="big num">${pct(st.sk[k].ok, st.sk[k].n)}%</b><h3>${SK[k][0]}</h3><p>${esc(SK[k][3])}</p><a class="btn" href="#drill-${k}">לתרגל את הנושא</a></div>`).join('') || '<p>צריך לפחות 3 תשובות בנושא, עם טעות אחת לפחות, כדי לסמן אותו כחלש.</p>'}</div></div></div>
  <div class="w pad two"><div><h2>אחוז נכון לפי נושא</h2>${Object.keys(SK).filter(k => st.sk[k].n).sort((a, b) => st.sk[a].ok / st.sk[a].n - st.sk[b].ok / st.sk[b].n).map(k => bar(SK[k][0], pct(st.sk[k].ok, st.sk[k].n), pct(st.sk[k].ok, st.sk[k].n) + '%')).join('')}<p class="soft">מעט תשובות בנושא: האחוז עוד לא יציב.</p></div>
  <div><h2>ציונים</h2>${P.length ? P.slice(-10).map(a => bar(`${a.pid.replace('exam-', 'מבחן ').replace('sim-', 'הדמיה ')} <span class="soft num">${new Date(a.ts).toLocaleDateString('he-IL', {day:'numeric', month:'numeric'})}</span>`, a.score, Math.round(a.score))).join('') + `<h3 style="margin-top:24px">לפי חלק</h3>` + Object.keys(sec).map(k => bar(`<bdi>${k}</bdi> ${HE[k]}`, pct(...sec[k]), pct(...sec[k]) + '%')).join('') : '<p>ציון יופיע אחרי מבחן שלם.</p>'}</div></div>
  <div class="w pad" style="padding-top:0"><h2>הטעויות הפתוחות</h2>${st.open.length ? `<div class="chips"><button data-f="" aria-pressed="${!filter}">הכול (${st.open.length})</button>${kinds.map(k => `<button data-f="${k}" aria-pressed="${filter === k}">${SK[k][0]} (${st.open.filter(i => Q[i].sk === k).length})</button>`).join('')}</div>${list.slice(0, 60).map(id => { const q = Q[id], h = st.hist[id], v = h.at(-1), r = h.filter(x => x !== 0).length; return `<div class="mist"><span class="tag">${SK[q.sk][0]}</span> <a href="#exam-${q.n}">מבחן ${q.n}, חלק ${q.sec}</a>${r > 1 ? ` <b class="no">טעות חוזרת (${r})</b>` : ''}<p class="en" style="font-size:18px">${fmt(q.stem)}</p><p>ענית: <bdi class="en no">${esc(q.opts[v])}</bdi></p><p>נכון: <bdi class="en yes">${esc(q.opts[0])}</bdi></p><p>${esc(q.note)}</p></div>`; }).join('')}${list.length > 60 ? '<p>מוצגות 60 האחרונות. סננו לפי נושא כדי לראות את השאר.</p>' : ''}` : '<p>אין טעויות פתוחות.</p>'}</div>`;
}
function reportText() {
  const st = stats();
  return ['דוח תרגול, מבחן אנגלית מורחבת', ...st.papers.map(a => `${a.pid}: ${a.score}`), '', 'נושאים מהחלש לחזק:', ...st.rank.map(k => `${SK[k][0]}: ${pct(st.sk[k].ok, st.sk[k].n)}% (${st.sk[k].n}). ${SK[k][3]}`), '', 'טעויות פתוחות:', ...st.open.map(i => `[${SK[Q[i].sk][0]}] ${Q[i].stem}\n  ענית: ${Q[i].opts[st.hist[i].at(-1)]} | נכון: ${Q[i].opts[0]}\n  ${Q[i].note}`)].join('\n');
}

/* ---------- routing and events ---------- */
function route() {
  const h = location.hash.slice(1), pages = {exams:home, method, dictionary() {}, topics, report};
  if (work && !work.drill && !work.done) save();
  clearInterval(tick); work = null; sure = false;
  let show = 'exams';
  if (pages[h]) { show = h; pages[h](); }
  else if (paper(h)) { show = 'work'; let o; try { o = sessionStorage.getItem('tl-open'); } catch {} if (o === h && S.draft[h]) open(h, 'resume'); else start(h); }
  else if (/^drill-/.test(h) && (h === 'drill-mistakes' || Object.hasOwn(SK, h.slice(6)))) { show = 'work'; drill(h.slice(6)); }
  else home();
  try { if (show !== 'work') sessionStorage.removeItem('tl-open'); } catch {}
  document.querySelectorAll('main').forEach(m => m.hidden = m.id !== show);
  const nav = show !== 'work' ? show : h === 'drill-mistakes' ? 'report' : /^drill/.test(h) ? 'topics' : 'exams';
  document.querySelectorAll('header a').forEach(a => a.getAttribute('href') === '#' + nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}
addEventListener('hashchange', () => { route(); scrollTo(0, 0); });
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.start) { const pid = $('#wk').dataset.pid; try { sessionStorage.setItem('tl-open', pid); } catch {} open(pid, d.start); scrollTo(0, 0); }
  else if (d.tab) { work.cur = d.tab; sure = false; section(); scrollTo(0, 0); }
  else if ('finish' in d) finish();
  else if ('again' in d) { route(); scrollTo(0, 0); }
  else if (d.plan) { plan = +d.plan; try { localStorage.setItem('tl-plan', plan); } catch {} method(); }
  else if (d.f !== undefined) { filter = d.f; const y = scrollY; report(); scrollTo(0, y); }
  else if ('copy' in d) { try { await navigator.clipboard.writeText(reportText()); $('#copied').textContent = 'הועתק'; } catch { $('#copied').textContent = 'הדפדפן חסם את ההעתקה'; } }
});
document.addEventListener('change', e => {
  const t = e.target; if (!work) return;
  if (t.type === 'radio') answer(t.name, +t.value);
  else if (t.id.startsWith('g-')) answer(t.id.slice(2), t.value === '' ? NaN : +t.value);
});
route(); connect();
}
