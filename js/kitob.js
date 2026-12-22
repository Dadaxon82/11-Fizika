/* Fizika 11 elektron darslik: sahifa mantig'i (oddiy sayt va bitta sahifali ilova uchun umumiy) */
(() => {
'use strict';
const D = document, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)], KT = window.KITOB, BR = window.BIRLIK;
const SPA = !!D.body.dataset.spa, main = $('#main');
// ---------- Saqlash ----------
const LS = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('f11e-' + k)); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('f11e-' + k, JSON.stringify(v)); } catch (e) { } } };
const R = Object.assign({ q: {}, t: {}, r: {}, l: {}, f: {} }, LS.get('n', {}));   // q: test, t: topshiriq, r: reja bandi, l: laboratoriya, f: maydonlar
let sT; const save = () => { clearTimeout(sT); sT = setTimeout(() => LS.set('n', R), 200); };
addEventListener('pagehide', () => LS.set('n', R));
let page = '', lang = LS.get('lang', 'uz');
const show = (e, cls, html) => { e.hidden = false; e.classList.remove('ok', 'no', 'info'); e.classList.add(cls); e.innerHTML = html; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// ---------- 3D ko'rinishlar: ko'rinishga yaqinlashganda yuklanadi, ko'pi bilan 4 tasi ishlaydi ----------
const live = []; const MAXV = 4;
const dead = v => { v.visible = false; v.paused = true; v.kick = v.resize = v.render = () => { }; if (v.raf) cancelAnimationFrame(v.raf); if (v.renderer) { v.renderer.dispose(); v.renderer.forceContextLoss(); } };
const unmount = el => { const v = el._v; if (!v) return; el.style.minHeight = el.offsetHeight + 'px'; el.dataset.p = JSON.stringify(v.p); dead(v); el._v = null; el.classList.remove('v3-on'); el.innerHTML = '<p class="muted v3-wait">3D model yuklanmoqda…</p>'; const i = live.indexOf(el); if (i >= 0) live.splice(i, 1); if (vio) { vio.unobserve(el); vio.observe(el); } };
const mount = el => {
  if (el._v || !el.isConnected) return el._v; const mid = e => { const r = e.getBoundingClientRect(); return Math.abs((r.top + r.bottom) / 2 - innerHeight / 2); };
  while (live.length >= MAXV) unmount(live.slice().sort((a, b) => mid(b) - mid(a))[0]);
  try { new L3.View(el); live.push(el); el.style.minHeight = ''; if (el._v) el._v.on((ev, d, v) => el.dispatchEvent(new CustomEvent('v3', { detail: { ev, d, v } }))); } catch (e) { console.error(e); el.textContent = '3D model ochilmadi: ' + e.message; }
  return el._v;
};
const vio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mount(e.target); }), { rootMargin: '250px' }) : null;
L3.mount = (r = D) => $$('.v3', r).forEach(e => vio ? vio.observe(e) : mount(e));
const setV = (el, p) => { const v = mount(el); if (!v) return; v.set(p, true); };

// ---------- Til va rejim ----------
const applyLang = () => {
  const i = { uz: 0, ru: 1, en: 2 }[lang]; D.documentElement.dataset.til = lang;
  $$('[data-t]').forEach(e => { const u = KT.ui[e.dataset.t]; if (u) { e.textContent = u[i]; e.lang = lang; } });
  $$('[data-mt],[data-bt]').forEach(e => { const a = e.dataset.mt ? KT.mt[e.dataset.mt - 1] : KT.bt[e.dataset.bt - 1]; if (e._uz == null) e._uz = e.innerHTML; if (i) e.textContent = a[i - 1]; else e.innerHTML = e._uz; e.lang = lang; });
  $$('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  const n = $('.lang-note'); n.hidden = !i; n.lang = lang; n.textContent = ['', 'Переведены меню, названия разделов, тем и термины. Текст тем и задания остаются на узбекском языке.', 'Menus, section names, topic titles and key terms are translated. Lesson text and tasks remain in Uzbek.'][i];
};
$$('.lang-switch button').forEach(b => b.onclick = () => { lang = b.dataset.lang; LS.set('lang', lang); applyLang(); });
const relook = () => live.slice().forEach(el => { const top = el; unmount(top); });
$('.theme-btn').onclick = () => { const t = D.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; D.documentElement.dataset.theme = t; LS.set('t', t); };
let lastTheme = D.documentElement.dataset.theme;
new MutationObserver(() => { const t = D.documentElement.dataset.theme; if (t === lastTheme) return; lastTheme = t; relook(); }).observe(D.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
const mt = $('.menu-toggle'), nl = $('.nav-links');
mt.onclick = () => { const o = nl.classList.toggle('open'); mt.setAttribute('aria-expanded', o); };
nl.addEventListener('click', () => { nl.classList.remove('open'); mt.setAttribute('aria-expanded', false); });
D.addEventListener('keydown', e => { if (e.key === 'Escape' && nl.classList.contains('open')) { nl.classList.remove('open'); mt.setAttribute('aria-expanded', false); mt.focus(); } });

// ---------- Topshiriq holati ----------
const done = (k, ok) => { if (R.t[k] === 1 && !ok) return; R.t[k] = ok ? 1 : 0; save(); mark(k); };
const mark = k => { const b = $(`[data-k="${k}"]`); if (b) b.classList.toggle('okb', R.t[k] === 1); const c = b && b.closest('.mcard'); if (c) cardState(c); };
const cardKeys = c => $$('[data-k]', c).map(x => x.dataset.k);
const cardState = c => { const ks = cardKeys(c), ok = ks.length && ks.every(k => R.t[k] === 1); c.classList.toggle('solved', !!ok); const id = c.dataset.task; if (ok) R.t['c:' + id] = 1; else delete R.t['c:' + id]; };

// ---------- Hodisalar (bitta tinglovchi) ----------
const plainBtn = t => t.closest('button');
main.addEventListener('click', e => {
  const b = plainBtn(e.target); if (!b) return; const d = b.dataset;
  if ('check' in d) { const w = b.closest('.numb'), i = $('input', w), r = BR.checkAll(i.value, JSON.parse(w.dataset.ans)); show($('.fbk', w), r[0] ? 'ok' : 'no', r[1]); i.setAttribute('aria-invalid', !r[0]); done(w.dataset.k, r[0]); if (r[0]) bandDone(w.closest('.reja')); }
  else if ('hint' in d) { const o = $('.hints', b.closest('.numb')); o.hidden = false; const n = $$('li', o).find(l => l.hidden); if (n) n.hidden = false; if (!$$('li', o).some(l => l.hidden)) b.disabled = true; }
  else if ('self' in d) { const w = b.closest('.modb'); $$('[data-self]', w).forEach(x => x.setAttribute('aria-pressed', x === b)); done(w.dataset.k, d.self === '1'); if (d.self === '0') { delete R.t[w.dataset.k]; save(); mark(w.dataset.k); $('details', w).open = false; } }
  else if ('mode' in d) { const c = b.closest('.mcard'); $$('[data-mode]', c).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('details.sol', c).forEach(x => x.open = d.mode === 'learn'); }
  else if ('step' in d) { const r = b.closest('.reja'), t = $$('[role=tab]', r), i = t.findIndex(x => x.getAttribute('aria-selected') === 'true'); tab(r, Math.max(0, Math.min(6, i + +d.step)), true); }
  else if (b.getAttribute('role') === 'tab') tab(b.closest('.reja'), $$('[role=tab]', b.closest('.reja')).indexOf(b), true);
  else if ('saveTx' in d) { const r = b.closest('.reja'), c = $('input:checked', r), f = $('.fbk', b.closest('.step-pane')); if (!c) return show(f, 'no', 'Avval bitta javobni tanlang.'); band(r).tx = +c.value; save(); show(f, 'info', 'Taxminingiz saqlandi. Uni 5-qadamda natija bilan solishtirasiz.'); }
  else if ('xato' in d) { const f = $('.fbk', b.closest('.step-pane')), ok = d.xato === f.dataset.right, w = f._w || (f._w = f.innerHTML); show(f, ok ? 'ok' : 'no', (ok ? '<b>To‘g‘ri.</b> ' : '<b>Yana o‘ylab ko‘ring.</b> ') + w); }
  else if ('quiz' in d) quizCheck(b.closest('.quiz'));
  else if ('quizReset' in d) { const q = b.closest('.quiz'); $$('input', q).forEach(i => { i.checked = false; delete R.f[page + '|' + i.name]; }); $$('.q', q).forEach(x => x.classList.remove('right', 'wrong')); $('.quiz-result', q).textContent = ''; save(); }
  else if ('set' in d) { const w = b.closest('.preset'); $$('[data-set]', w).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.callout', w).innerHTML = d.d; setV(D.getElementById(w.dataset.for), JSON.parse(d.set)); }
  else if ('copy' in d) copy($('pre', b.parentNode).textContent, b);
  else if ('listen' in d) speak(b);
  else if ('jadd' in d || 'jclr' in d) jurnal(b.closest('.jurnal'), 'jadd' in d);
  else if ('lm' in d || 'row' in d || 'labCheck' in d || 'labReset' in d) lab(b.closest('.labw'), b);
  else if ('pad' in d) pad(b.closest('.chiz'), b);
  else if ('padclr' in d) { const c = $('canvas.padc', b.closest('.chiz')); c.getContext('2d').clearRect(0, 0, c.width, c.height); }
});
const copy = (t, b) => { const o = b.textContent, ok = () => { b.textContent = 'Nusxalandi'; setTimeout(() => b.textContent = o, 1500); }, no = () => { const r = D.createRange(); const p = $('pre', b.parentNode); if (p) { r.selectNodeContents(p); getSelection().removeAllRanges(); getSelection().addRange(r); } b.textContent = 'Belgilandi, nusxa oling'; }; try { navigator.clipboard.writeText(t).then(ok, no); } catch (e) { no(); } };
// 7 qadam
const band = r => R.r[r.dataset.rid] || (R.r[r.dataset.rid] = { s: 0 });
const bandDone = r => { if (!r) return; const b = band(r); b.d = 1; b.s |= 127; save(); tabMarks(r); };
const tabMarks = r => { const b = band(r); $$('[role=tab]', r).forEach((t, i) => t.classList.toggle('done', !!(b.s & 1 << i))); };
const tab = (r, i, foc) => {
  const T = $$('[role=tab]', r), P = $$('.step-pane', r), was = T.findIndex(x => x.getAttribute('aria-selected') === 'true'), b = band(r); if (was !== i) b.s |= 1 << was;
  T.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; P[j].hidden = j !== i; }); if (foc) T[i].focus({ preventScroll: true }); tabMarks(r); save();
  $('[data-step="-1"]', r).disabled = i === 0; $('[data-step="1"]', r).disabled = i === 6;
  if (i === 4) { const f = $('.tx-back', r), t = b.tx; if (t == null) show(f, 'info', 'Siz 2-qadamda taxmin saqlamagansiz. Qaytib, taxmin qilib ko‘ring.'); else { const l = $(`input[name="${r.id}-tx"][value="${t}"]`, r).nextElementSibling.innerHTML, rt = $(`input[name="${r.id}-tx"][value="${r.dataset.a}"]`, r).nextElementSibling.innerHTML, ok = +r.dataset.a === t; show(f, ok ? 'ok' : 'no', `Taxminingiz: <b>${l}</b>. ${ok ? 'Taxmin tasdiqlandi.' : `To‘g‘ri javob: <b>${rt}</b>.`} ${r.dataset.why}`); } }
};
main.addEventListener('keydown', e => {
  if (e.target.getAttribute && e.target.getAttribute('role') === 'tab') { const r = e.target.closest('.reja'), T = $$('[role=tab]', r), i = T.indexOf(e.target), n = { ArrowRight: (i + 1) % 7, ArrowLeft: (i + 6) % 7, Home: 0, End: 6 }[e.key]; if (n != null) { e.preventDefault(); tab(r, n, true); } }
  else if (e.key === 'Enter' && e.target.matches('.numb input')) { e.preventDefault(); $('[data-check]', e.target.closest('.numb')).click(); }
});
// Test
const quizCheck = q => {
  let n = 0, un = 0; const Q = $$('.q', q); Q.forEach(x => { const c = $('input:checked', x); x.classList.remove('right', 'wrong'); if (!c) { un++; return; } const ok = c.value === x.dataset.a; n += ok; x.classList.add(ok ? 'right' : 'wrong'); });
  const o = $('.quiz-result', q); if (un) { o.textContent = `${un} ta savolga javob berilmagan. Hozircha to‘g‘ri: ${n} / ${Q.length}.`; return; }
  const p = R.q[q.dataset.tid]; R.q[q.dataset.tid] = Math.max(p || 0, n); save(); o.textContent = `Natija: ${n} / ${Q.length}. ` + (n >= Q.length * .9 ? 'A’lo!' : n >= Q.length * .7 ? 'Yaxshi. Xato savollarning izohini o‘qing.' : 'Nazariya va reja bandlariga qaytib, yana urinib ko‘ring.');
};
main.addEventListener('change', e => {
  const t = e.target, m = t.closest('.quiz.mini'); if (m) { const q = $('.q', m), ok = t.value === q.dataset.a; q.classList.remove('right', 'wrong'); q.classList.add(ok ? 'right' : 'wrong'); done(m.dataset.k, ok); }
  keep(t);
});
main.addEventListener('input', e => keep(e.target));
// Maydonlarni saqlash va tiklash
const NOKEEP = '.v3,.mfilter,.sel,.lt';
const key = t => page + '|' + (t.type === 'radio' ? t.name : t._i);
const keep = t => { if (!t.matches || !t.matches('input,textarea') || t.type === 'range' || t.closest(NOKEEP)) return; const k = key(t), v = t.type === 'radio' ? t.value : t.value; if (v === '') delete R.f[k]; else R.f[k] = v; save(); };
const restore = () => { let i = 0; $$('input,textarea', main).forEach(t => { if (t.type === 'range' || t.closest(NOKEEP)) return; if (t.type === 'radio') { if (R.f[page + '|' + t.name] === t.value) t.checked = true; } else { t._i = i++; const v = R.f[key(t)]; if (v != null) t.value = v; } }); };

// ---------- Ovoz ----------
let talking = null; const hush = () => { if (window.speechSynthesis) speechSynthesis.cancel(); if (talking) { talking.classList.remove('on'); talking.setAttribute('aria-pressed', false); talking = null; } };
const speak = b => {
  if (talking) return hush(); let n = $('.v-msg', b.parentNode); if (!n) { n = D.createElement('span'); n.className = 'v-msg small muted'; n.setAttribute('role', 'status'); b.after(n); } n.textContent = '';
  if (!window.speechSynthesis) { n.textContent = 'Bu brauzer ovozli o‘qishni qo‘llamaydi.'; return; }
  const go = () => {
    const V = speechSynthesis.getVoices(), v = V.find(x => /^uz/i.test(x.lang)) || V.find(x => /^tr/i.test(x.lang)) || V.find(x => /^az/i.test(x.lang)); if (!v) { n.textContent = 'Qurilmangizda o‘zbekcha yoki turkcha ovoz topilmadi.'; return; }
    const S = $$('#kirish > p:not(.small), #kirish > ul:first-of-type li, #nazariya p, #nazariya h3, #bobda li, #hikoya p', main).filter(x => !x.closest('figure,.formula,table')).map(x => { const c = x.cloneNode(true); $$('.katex-html,annotation,.tri,sup', c).forEach(y => y.remove()); return c.textContent.replace(/[‘’ʻ]/g, "'").trim(); }).filter(Boolean);
    talking = b; b.classList.add('on'); b.setAttribute('aria-pressed', true); S.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = .95; if (i === S.length - 1) u.onend = hush; speechSynthesis.speak(u); });
  };
  if (speechSynthesis.getVoices().length) go(); else { let k = 0; speechSynthesis.onvoiceschanged = () => { if (!k++) go(); }; setTimeout(() => { if (!k++) go(); }, 800); }
};

// ---------- O'lchovlar jurnali ----------
const num = s => typeof s === 'number' ? s : NaN;
const jurnal = (w, add) => {
  const el = D.getElementById(w.dataset.for), k = w.dataset.k; let J = R.f[k] || null; if (!add) { delete R.f[k]; save(); return jdraw(w); }
  const v = mount(el); if (!v) return; const f = x => L3.fmt(x, Math.abs(x) >= 100 ? 1 : 3).replace(/(,\d*?)0+$/, '$1').replace(/,$/, '');
  const cols = [], row = []; for (const c in v.sc.ctl) { const o = v.sc.ctl[c]; cols.push([o.l + (o.u ? ', ' + o.u : ''), o.opts ? 0 : 1]); row.push(o.opts ? o.opts[v.p[c]] : +(+v.p[c]).toFixed(4)); }
  const rd = v.sc.read ? v.readings() : []; rd.forEach(r => { cols.push([r[1] + (r[3] ? ', ' + r[3] : ''), typeof r[2] === 'number' ? 1 : 0]); row.push(typeof r[2] === 'number' ? +r[2].toPrecision(5) : r[2]); });
  if (!J || J.c.length !== cols.length) J = { c: cols, r: [], x: -1, y: -1 }; J.c = cols; J.r.push(row); if (J.r.length > 40) J.r.shift(); R.f[k] = J; save(); jdraw(w);
};
const jdraw = w => {
  const o = $('.jr-out', w), J = R.f[w.dataset.k]; if (!J) { o.innerHTML = '<p class="muted">Hali o‘lchov yo‘q.</p>'; return; }
  const n = J.c.map((c, i) => c[1] ? i : -1).filter(i => i >= 0), vr = n.filter(i => new Set(J.r.map(r => r[i])).size > 1); const nc = J.c.length; let x = J.x, y = J.y; if (!n.includes(x)) x = vr[0] ?? n[0]; if (!n.includes(y)) y = vr.find(i => i > x) ?? n[n.length - 1];
  const f = v => typeof v === 'number' ? BR.nf(v) : v, sel = (id, v) => `<select data-ax="${id}" aria-label="${id} o‘qi">${n.map(i => `<option value="${i}"${i === v ? ' selected' : ''}>${J.c[i][0]}</option>`).join('')}</select>`;
  let g = ''; if (J.r.length > 1) {
    const P = J.r.map(r => [num(r[x]), num(r[y])]).filter(p => isFinite(p[0]) && isFinite(p[1])), rg = a => { let lo = Math.min(...a), hi = Math.max(...a); if (lo > 0 && lo < hi * .6) lo = 0; if (lo === hi) { lo -= 1; hi += 1; } return [lo, hi]; }, [xa, xb] = rg(P.map(p => p[0])), [ya, yb] = rg(P.map(p => p[1])), X = v => 60 + (v - xa) / (xb - xa) * 420, Y = v => 220 - (v - ya) / (yb - ya) * 190;
    g = `<div class="jr-ax"><label>Gorizontal ${sel('x', x)}</label><label>Vertikal ${sel('y', y)}</label></div><svg class="jr-g" viewBox="0 0 500 260" role="img" aria-label="O‘lchovlar grafigi: ${esc(J.c[y][0])} va ${esc(J.c[x][0])}">${[0, 1, 2, 3, 4].map(i => { const a = xa + (xb - xa) * i / 4, b = ya + (yb - ya) * i / 4; return `<path class="gr" d="M${X(a)} 30V220M60 ${Y(b)}H480"/><text x="${X(a)}" y="236" text-anchor="middle">${f(+a.toPrecision(3))}</text><text x="54" y="${Y(b) + 4}" text-anchor="end">${f(+b.toPrecision(3))}</text>`; }).join('')}${P.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5"/>`).join('')}<text x="270" y="254" text-anchor="middle" class="ax">${esc(J.c[x][0])}</text><text x="60" y="18" class="ax">${esc(J.c[y][0])}</text></svg>`;
  }
  o.innerHTML = `<div class="tw" tabindex="0" role="region" aria-label="O‘lchovlar jadvali"><table class="t"><thead><tr><th scope="col">№</th>${J.c.map(c => `<th scope="col">${c[0]}</th>`).join('')}</tr></thead><tbody>${J.r.map((r, i) => `<tr><td>${i + 1}</td>${r.map(v => `<td>${f(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${g}`;
  $$('[data-ax]', o).forEach(s => s.onchange = () => { J.x = x; J.y = y; J[s.dataset.ax] = +s.value; save(); jdraw(w); });
};

// ---------- Baholanadigan laboratoriya ----------
const lab = (w, b) => {
  const el = D.getElementById(w.dataset.for), rows = JSON.parse(w.dataset.rows), tr = JSON.parse(w.dataset.truth), tol = JSON.parse(w.dataset.tol), I = $$('tbody tr', w).map(r => $$('input', r)), f = $('.fbk', w), d = b.dataset;
  const mark = () => $$('td', w).forEach(t => t.classList.remove('ok', 'no'));
  if ('row' in d) { setV(el, rows[d.row]); if (w.classList.contains('demo')) { tr[d.row].forEach((v, j) => I[d.row][j].value = L3.fmt(v, Math.abs(v) < 10 ? 2 : 1)); } else show(f, 'info', 'Holat o‘rnatildi. Model ko‘rsatishlarini o‘qib, jadvalga yozing.'); el.scrollIntoView({ block: 'center' }); }
  else if ('lm' in d) { const demo = d.lm === 'demo'; w.classList.toggle('demo', demo); $$('[data-lm]', w).forEach(x => { const on = x === b; x.setAttribute('aria-pressed', on); x.className = on ? 'primary' : 'secondary'; }); mark(); I.flat().forEach(i => { i.value = ''; i.readOnly = demo; }); show(f, 'info', demo ? 'Namoyish: har bir qatordagi «O‘rnatish»ni bosing, model shu holatga o‘tadi va qiymatlar jadvalga yoziladi.' : 'Har bir holatni o‘rnating, o‘lchang va jadvalni o‘zingiz to‘ldiring.'); }
  else if ('labReset' in d) { mark(); I.flat().forEach(i => i.value = ''); f.hidden = true; }
  else { if (w.classList.contains('demo')) return show(f, 'info', 'Namoyish rejimida baho qo‘yilmaydi. «O‘zim bajaraman»ni tanlang.'); let ok = 0, all = 0, em = 0; I.forEach((r, i) => r.forEach((inp, j) => { all++; const p = BR.parse(inp.value), t = tr[i][j], c = inp.closest('td'); c.classList.remove('ok', 'no'); if (!p) { em++; return; } const g = Math.abs(p.v - t) <= Math.max(Math.abs(t) * tol[j], Math.abs(t) < 1e-6 ? .02 : 0, 6e-3); ok += g; c.classList.add(g ? 'ok' : 'no'); inp.setAttribute('aria-invalid', !g); })); if (em) return show(f, 'no', `${em} ta katak bo‘sh.`); const s = Math.round(10 * ok / all); R.l[w.dataset.lab] = Math.max(R.l[w.dataset.lab] || 0, s); save(); show(f, ok === all ? 'ok' : 'no', `${ok} / ${all} ta natija to‘g‘ri. Ball: ${s} / 10.` + (ok < all ? ' Qizil kataklarni qayta o‘lchang yoki hisobni tekshiring.' : ' Endi xulosa savollariga o‘ting.')); }
};

// ---------- Rasm ustiga chizish ----------
const pads = r => $$('.chiz', r).forEach(c => { const d = D.createElement('div'); d.className = 'padb'; d.innerHTML = '<button type="button" class="secondary" data-pad aria-pressed="false">✎ Rasm ustiga chizish</button><button type="button" class="secondary" data-padclr hidden>Tozalash</button>'; c.append(d); });
const pad = (w, b) => {
  const P = $('.paper', w); let c = $('canvas.padc', w); const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Chizishni tugatish' : '✎ Rasm ustiga chizish'; $('[data-padclr]', w).hidden = !on;
  if (!c) { c = D.createElement('canvas'); c.className = 'padc'; const r = P.getBoundingClientRect(); c.width = r.width * 2; c.height = r.height * 2; P.append(c); const x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round'; x.lineWidth = 5; x.strokeStyle = '#c81e3a'; let go = false; const at = e => { const q = c.getBoundingClientRect(); return [(e.clientX - q.left) / q.width * c.width, (e.clientY - q.top) / q.height * c.height]; }; c.onpointerdown = e => { go = true; c.setPointerCapture(e.pointerId); x.beginPath(); x.moveTo(...at(e)); }; c.onpointermove = e => { if (!go) return; x.lineTo(...at(e)); x.stroke(); }; c.onpointerup = c.onpointercancel = () => go = false; }
  c.style.pointerEvents = on ? 'auto' : 'none'; c.style.touchAction = on ? 'none' : 'auto';
};

// ---------- Umumiy sahifalar ----------
const norm = s => s.toLowerCase().replace(/[‘’'ʻ`]/g, ''), href = (p, h) => SPA ? `#${p}${h ? '-' + h : ''}` : `${p}.html${h ? '#' + h : ''}`;
const PGS = {
  index() { const q = $('#q'), o = $('#qout'); q.oninput = () => { const s = norm(q.value.trim()); if (s.length < 2) { o.innerHTML = ''; return; } const r = [...KT.m.filter(m => norm(m[3] + ' ' + KT.mt[m[0] - 1].join(' ')).includes(s) || m[1] === s).map(m => [href(m[2]), `<b>${m[1]}</b> ${m[3]}`, 'mavzu']), ...KT.x.filter(x => x[0].startsWith(s)).map(x => [href(x[1]), `<b>${x[0]}-mashq</b> ${x[2]}`, 'mashq']), ...KT.g.filter(g => norm(g[0] + ' ' + g[2]).includes(s)).map(g => [href(g[1], 'kirish'), g[0], 'atama · ' + g[2]])]; o.innerHTML = r.length ? r.slice(0, 20).map(x => `<li><a href="${x[0]}">${x[1]}</a> <span class="muted">${x[2]}</span></li>`).join('') : '<li class="muted">Hech narsa topilmadi. Boshqa so‘z bilan urinib ko‘ring.</li>'; }; },
  masalalar() {
    let lim = 30; const F = ['fb', 'fs', 'ft', 'fh', 'fq'].map(i => $('#' + i)), TN = { hisob: 'hisoblash', sifat: 'tushuntirish', jadval: 'jadval', chizish: 'chizish', test: 'test' }, st = window._mf || []; F.forEach((f, i) => { if (st[i]) f.value = st[i]; });
    const draw = () => { const [b, s, t, h, q] = window._mf = F.map(f => f.value), nq = norm(q.trim()), r = KT.t.filter(x => (!b || x[0][5] === b) && (!s || x[3] === s) && (!t || x[4] === t) && (!h || (h === '1') === !!R.t['c:' + x[0]]) && (!nq || norm(x[5]).includes(nq))); $('#mc').textContent = `${r.length} ta topshiriq`; $('#ml').innerHTML = r.slice(0, lim).map(x => { const m = KT.m[x[2] - 1]; return `<a class="mcard lk${R.t['c:' + x[0]] ? ' solved' : ''}" href="${href(x[1], x[0])}"><span class="mh"><b>${x[0]}</b><span class="chip">${x[3] === 'D' ? 'Darslik' : 'Mashq daftari'}</span><span class="chip v">${TN[x[4]]}</span>${R.t['c:' + x[0]] ? '<span class="chip g">yechilgan</span>' : ''}</span><span class="cond">${esc(x[5])}${x[5].length > 148 ? '…' : ''}</span>${m ? `<span class="muted small">${m[1]}. ${m[3]}</span>` : ''}</a>`; }).join(''); $('#mm').hidden = r.length <= lim; };
    F.forEach(f => f.oninput = () => { lim = 30; draw(); }); $('#mm').onclick = () => { lim += 30; draw(); }; draw();
  },
  natijalarim() {
    const tot = {}, ok = {}; KT.t.forEach(x => { const k = x[2]; tot[k] = (tot[k] || 0) + 1; if (R.t['c:' + x[0]]) ok[k] = (ok[k] || 0) + 1; });
    const rows = KT.m.map(m => ({ m, q: R.q[m[4]], b: [1, 2, 3].filter(i => (R.r[`${m[4]}-R${i}`] || {}).d).length, t: ok[m[0]] || 0, T: tot[m[0]] || 0, l: m[8] ? R.l[m[0]] : null })), S = (f) => rows.reduce((a, r) => a + f(r), 0), Q = S(r => r.m[7]), c = [['Test', S(r => r.q || 0), Q], ['Reja bandlari', S(r => r.b), S(r => r.m[5])], ['Topshiriqlar', Object.values(ok).reduce((a, b) => a + b, 0), KT.t.length], ['Laboratoriya', Object.values(R.l).reduce((a, b) => a + b, 0), KT.m.filter(m => m[8]).length * 10]];
    $('#nsum').innerHTML = `<div class="nsum">${c.map(([t, a, b]) => `<div class="ncard"><b>${a} / ${b}</b><span>${t}</span><div class="bar" role="progressbar" aria-label="${t}" aria-valuemin="0" aria-valuemax="${b}" aria-valuenow="${a}"><i style="width:${100 * a / b}%"></i></div></div>`).join('')}</div>`;
    $('#ntab').innerHTML = `<table class="t"><thead><tr><th scope="col">Mavzu</th><th scope="col">Test</th><th scope="col">Reja bandlari</th><th scope="col">Topshiriqlar</th><th scope="col">Laboratoriya</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row"><a href="${href(r.m[2])}">${r.m[1]}. ${r.m[3]}</a></th><td>${r.q == null ? '–' : r.q + ' / ' + r.m[7]}</td><td>${r.m[5] ? r.b + ' / ' + r.m[5] : '–'}</td><td>${r.t} / ${r.T}</td><td>${r.m[8] ? (r.l == null ? '–' : r.l + ' / 10') : ''}</td></tr>`).join('')}</tbody></table>`;
    $('#ncsv').onclick = e => copy('Mavzu;Nomi;Test;Test jami;Bandlar;Bandlar jami;Topshiriq;Topshiriq jami;Laboratoriya\n' + rows.map(r => [r.m[1], r.m[3], r.q ?? '', r.m[7], r.b, r.m[5], r.t, r.T, r.l ?? ''].join(';')).join('\n'), e.target);
    let arm = 0; $('#nclr').onclick = e => { if (!arm) { arm = 1; $('#nmsg').textContent = 'Barcha natija va yozuvlar o‘chadi. Tasdiqlash uchun yana bir marta bosing.'; setTimeout(() => { arm = 0; const m = $('#nmsg'); if (m) m.textContent = ''; }, 6000); return; } for (const k of 'qtrlf') R[k] = {}; LS.set('n', R); PGS.natijalarim(); $('#nmsg').textContent = 'Natijalar o‘chirildi.'; };
  },
  glossariy() { const q = $('#gq'); q.oninput = () => { const s = norm(q.value.trim()); $$('.gls tbody tr').forEach(r => r.hidden = !!s && !norm([...r.cells].slice(0, 3).map(c => c.textContent).join(' ')).includes(s)); }; },
  laboratoriya() { $('#allsc').onchange = e => { $$('#allv .v3').forEach(unmount); $('#allv').innerHTML = `<div class="v3" data-scene="${e.target.value}"></div>`; L3.mount($('#allv')); }; $$('[data-labc]').forEach(c => { const s = R.l[c.dataset.labc]; if (s != null) c.insertAdjacentHTML('beforeend', `<p class="chip g">Natija: ${s} / 10</p>`); }); }
};

// ---------- Sahifani ishga tushirish ----------
let tocIO;
const init = () => {
  $$('.reja', main).forEach(r => { tab(r, 0); const b = R.r[r.dataset.rid]; if (b && b.tx != null) { const i = $(`input[name="${r.id}-tx"][value="${b.tx}"]`, r); if (i) i.checked = true; } });
  restore(); $$('.mcard[data-task]', main).forEach(c => { cardKeys(c).forEach(k => { if (R.t[k] === 1) { const b = $(`[data-k="${k}"]`, c); b.classList.add('okb'); } }); cardState(c); });
  $$('.quiz.mini', main).forEach(q => { const c = $('input:checked', q); if (c) $('.q', q).classList.add(c.value === $('.q', q).dataset.a ? 'right' : 'wrong'); });
  $$('.jurnal', main).forEach(jdraw); pads(main); if (PGS[page]) PGS[page](); applyLang(); L3.mount(main);
  const L = $$('.toc a', main); if (tocIO) tocIO.disconnect(); if (L.length && 'IntersectionObserver' in window) { const by = {}; L.forEach(a => by[a.dataset.sec || a.getAttribute('href').slice(1)] = a); tocIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { L.forEach(a => { a.classList.remove('on'); a.removeAttribute('aria-current'); }); const a = by[e.target.id]; if (a) { a.classList.add('on'); a.setAttribute('aria-current', 'true'); } } }), { rootMargin: '-20% 0px -70% 0px' }); $$('.doc-sec', main).forEach(s => tocIO.observe(s)); }
};
if (!SPA) { page = D.body.dataset.page; init(); return; }

// ---------- Bitta sahifali rejim: #mavzu-1-1 yoki #mavzu-1-1-test ----------
const PGL = KT.pg.map(p => p[0]).sort((a, b) => b.length - a.length), cache = {};
window.KP = (id, h) => { cache[id] = h; };
const parseH = () => { const h = decodeURIComponent(location.hash.slice(1)); if (!h) return ['index', '']; const p = PGL.find(x => h === x || h.startsWith(x + '-')); return p ? [p, h.slice(p.length + 1)] : D.getElementById(h) ? [page, h] : ['index', h === 'main' ? '' : h]; };
const pack = id => { const m = id.match(/^(mavzu|mashq)-(\d)/); return m ? m[1] + '-' + m[2] : 'umumiy'; }, packs = {};
const load = id => cache[id] ? Promise.resolve() : packs[pack(id)] || (packs[pack(id)] = new Promise((ok, no) => { const s = D.createElement('script'); s.src = `p/${pack(id)}.js`; s.onload = ok; s.onerror = () => { delete packs[pack(id)]; s.remove(); no(); }; D.head.append(s); }));
const fixLinks = (r, id) => $$('a[href]', r).forEach(a => { const h = a.getAttribute('href'); if (h[0] === '#') { if (h.length > 1 && h !== '#main') { a.dataset.sec = h.slice(1); a.setAttribute('href', `#${id}-${h.slice(1)}`); } } else { const m = h.match(/^([\w-]+)\.html(?:#(.*))?$/); if (m) a.setAttribute('href', `#${m[1]}${m[2] ? '-' + m[2] : ''}`); } });
fixLinks($('.site-header'), 'index'); fixLinks($('.footer'), 'index');
const seek = (a, first) => { const t = a && D.getElementById(a); if (t) { const d = t.closest('details'); if (d) d.open = true; t.scrollIntoView(); if (!first) { t.tabIndex = -1; t.focus({ preventScroll: true }); } } else scrollTo(0, 0); };
let turn = 0;
const route = async first => {
  const [id, a] = parseH(); if (id === page) return seek(a); const my = ++turn; hush();
  try { await load(id); } catch (e) { main.innerHTML = '<p class="container muted yuk">Sahifa yuklanmadi. Internet aloqasini tekshirib, sahifani yangilang.</p>'; page = ''; return; }
  if (my !== turn) return; live.slice().forEach(el => { dead(el._v); }); live.length = 0;
  page = id; main.innerHTML = cache[id]; fixLinks(main, id); const p = KT.pg.find(x => x[0] === id); D.title = id === 'index' ? p[1] : p[1] + ' · Fizika 11'; $$('.nav-links a').forEach(x => x.dataset.nav === p[2] ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  D.documentElement.style.scrollBehavior = 'auto'; init(); seek(a, true); if (!first && !a) main.focus({ preventScroll: true }); if (a) setTimeout(() => { if (page === id) seek(a, true); }, 350); setTimeout(() => D.documentElement.style.scrollBehavior = '', 600);
};
addEventListener('hashchange', () => route()); route(true);
D.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a.skip-link'); if (a) { e.preventDefault(); main.focus(); } });
})();
