/* Son va birliklarni tushunuvchi modul: brauzerda ham, yig'ishda ham ishlaydi */
(function (g, f) { if (typeof module === 'object') module.exports = f(); else g.BIRLIK = f(); })(typeof self !== 'undefined' ? self : this, function () {
const nf = v => { const a = Math.abs(v); let s; if (a && (a < 1e-3 || a >= 1e5)) { let e = Math.floor(Math.log10(a) + 1e-9), m = v / 10 ** e; s = (+m.toFixed(3) === 1 ? '' : (+m.toFixed(3) + '·')) + '10' + String(e).replace(/[-\d]/g, c => ({ '-': '⁻' }[c] || '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])); } else s = String(+v.toPrecision(6)); return s.replace('.', ','); };
const ansT = a => a.map(([v, u]) => nf(v) + (u ? ' ' + u : '')).join('; ');

// ---------- Birliklar: har bir birlik [ko'paytuvchi, kg, m, s, A, K] ----------
const U = { m: [1, 0, 1], g: [1e-3, 1], s: [1, 0, 0, 1], A: [1, 0, 0, 0, 1], K: [1, 0, 0, 0, 0, 1], N: [1, 1, 1, -2], J: [1, 1, 2, -2], W: [1, 1, 2, -3], Pa: [1, 1, -1, -2], Hz: [1, 0, 0, -1], C: [1, 0, 0, 1, 1], V: [1, 1, 2, -3, -1], 'Ω': [1, 1, 2, -3, -2], Om: [1, 1, 2, -3, -2], om: [1, 1, 2, -3, -2], F: [1, -1, -2, 4, 2], T: [1, 1, 0, -2, -1], Wb: [1, 1, 2, -2, -1], H: [1, 1, 2, -2, -2], l: [1e-3, 0, 3], eV: [1.6e-19, 1, 2, -2], Bq: [1, 0, 0, -1], cd: [1, 0, 0, 0, 0, 0, 1], lm: [1, 0, 0, 0, 0, 0, 1], lx: [1, 0, -2, 0, 0, 0, 1] };
const W = { ...U, t: [1e3, 1], h: [3600, 0, 0, 1], soat: [3600, 0, 0, 1], min: [60, 0, 0, 1], sut: [86400, 0, 0, 1], kun: [86400, 0, 0, 1], yil: [31557600, 0, 0, 1], c: [3e8, 0, 1, -1], VA: [1, 1, 2, -3], '%': [.01], '°': [Math.PI / 180], rad: [1], marta: [1], ta: [1], '1': [1], '°C': [1, 0, 0, 0, 0, 1], '⁰C': [1, 0, 0, 0, 0, 1], dB: [1] };
const PF = { p: 1e-12, n: 1e-9, 'µ': 1e-6, 'μ': 1e-6, u: 1e-6, m: 1e-3, c: 1e-2, d: .1, k: 1e3, M: 1e6, G: 1e9, T: 1e12 };
// Ruscha va inglizcha yozilgan birliklar ham qabul qilinadi: «Ом», «мкФ», «кВт·ч», «раз», «years»
const KB = { м: 'm', г: 'g', с: 's', А: 'A', К: 'K', Н: 'N', Дж: 'J', Вт: 'W', Па: 'Pa', Гц: 'Hz', Кл: 'C', В: 'V', Ом: 'Ω', ом: 'Ω', Ф: 'F', Тл: 'T', Вб: 'Wb', Гн: 'H', л: 'l', эВ: 'eV', Бк: 'Bq', кд: 'cd', лм: 'lm', лк: 'lx', Гр: 'Gy', Зв: 'Sv', бит: 'bit' }, KP = { мк: 'µ', п: 'p', н: 'n', м: 'm', с: 'c', д: 'd', к: 'k', М: 'M', Г: 'G', Т: 'T' };
const KX = Object.fromEntries('т=t;ч=h;час=h;часа=h;часов=h;hour=h;hours=h;мин=min;минут=min;минуты=min;минута=min;minute=min;minutes=min;секунд=s;секунды=s;сут=sut;сутки=sut;суток=sut;день=kun;дня=kun;дней=kun;day=kun;days=kun;год=yil;года=yil;лет=yil;year=yil;years=yil;yr=yil;раз=marta;раза=marta;time=marta;times=marta;шт=ta;штук=ta;штуки=ta;рад=rad;моль=mol;дБ=dB;Мпк=Mpk;Mpc=Mpk;св.год=yy;св.лет=yy;ly=yy;а.е.м=u;кВтч=kWh;ohm=Ω;Ohm=Ω;ohms=Ω;°С=°C;⁰С=°C'.split(';').map(x => x.split('=')));
const lotin = t => { if (W[t]) return t; const q = t.replace(/\.$/, ''); if (KX[q]) return KX[q]; if (KB[q]) return KB[q]; for (const p in KP) if (q.startsWith(p) && KB[q.slice(p.length)]) return KP[p] + KB[q.slice(p.length)]; return t; };
const unit = s => {
  const r = [1, 0, 0, 0, 0, 0, 0]; s = s.replace(/\s/g, '').replace(/[()]/g, ''); if (!s) return r;
  const d = s.match(/^[·*×]?10\^?([-⁻]?[\d⁰¹²³⁴-⁹]+)(?=[^\d⁰¹²³⁴-⁹])/); if (d) { r[0] = 10 ** +d[1].replace(/[⁻⁰¹²³⁴-⁹]/g, c => c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)); s = s.slice(d[0].length); } // «·10⁶ m/s»
  let sg = 1; for (let tk of s.split(/([\/·*])/)) {
    if (tk === '/') { sg = -1; continue; } if (tk === '·' || tk === '*' || !tk) continue;
    const m = tk.match(/^(1|[^\d⁻²³⁻¹^-]+)\^?(.*)$/); if (!m) return null;
    let e = m[2] ? +m[2].replace(/[⁻¹²³]/g, c => ({ '⁻': '-', '¹': 1, '²': 2, '³': 3 }[c])) : 1; if (isNaN(e)) return null; e *= sg;
    const n = lotin(m[1]); let k = 1, u = W[n]; if (!u) { k = PF[n[0]]; u = U[n.slice(1)]; if (!k || !u) return null; }
    r[0] *= (k * u[0]) ** e; for (let i = 1; i < 7; i++) r[i] += (u[i] || 0) * e;
  } return r;
};
const parse = s => {
  s = s.trim().replace(/[−–]/g, '-').replace(/[\u00a0\u202f]/g, ' ').replace(/[⁻⁰¹²³⁴-⁹]+(?=\s|$)/, (x, i, all) => /10$/.test(all.slice(0, i)) ? '^' + x.replace(/./g, c => c === '⁻' ? '-' : '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)) : x);
  s = s.replace(/^([+-]?)10\s*\^/, '$11·10^');
  const m = s.match(/^([+-]?\d[\d ]*(?:[.,]\d+)?)?\s*(?:[eE]([+-]?\d+)|[·*x×]?\s*10\s*\^\s*\(?([+-]?\d+)\)?)?\s*(.*)$/); if (!m || (m[1] == null && m[3] == null)) return null;
  return { v: (m[1] ? parseFloat(m[1].replace(/ /g, '').replace(',', '.')) : 1) * 10 ** +(m[2] || m[3] || 0), u: m[4].trim() };
};
const check = (txt, [v, u]) => {
  const p = parse(txt); if (!p) return [0, 'Son kiriting, masalan: ' + nf(12.5) + (u ? ' ' + u : '')];
  const need = unit(u); let x = p.v, g = need;
  if (!p.u) { if (u && !['marta', 'ta', ''].includes(u)) return [0, 'Birligini ham yozing, masalan: ' + u]; }
  else { g = unit(p.u); if (!g) return [0, `«${p.u.replace(/[<>&]/g, '')}» birligi tushunilmadi. Kutilgan ko‘rinish: ${u || 'birliksiz son'}`]; if (g.slice(1).some((e, i) => e !== need[i + 1])) return [0, 'Bu boshqa kattalikning birligi. Nima so‘ralganini qayta o‘qing.']; }
  const a = x * g[0], b = v * need[0], r = b ? a / b : a;
  if (b === 0 ? Math.abs(a) < 1e-12 : Math.abs(r - 1) < .035) return [1, 'To‘g‘ri!'];
  if (Math.abs(r + 1) < .035) return [0, 'Son to‘g‘ri, ishorasini tekshiring.'];
  const l = Math.log10(Math.abs(r)); if (r > 0 && Math.abs(l - Math.round(l)) < .015 && Math.round(l)) return [0, `Javob 10${String(Math.abs(Math.round(l))).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])} marta ${l > 0 ? 'katta' : 'kichik'}: birliklarni SI ga o‘tkazishni tekshiring.`];
  return [0, 'Hali to‘g‘ri emas. Formulani va berilganlarni qayta tekshiring.'];
};

Object.assign(W, { kWh: [3.6e6, 1, 2, -2], MWh: [3.6e9, 1, 2, -2], GWh: [3.6e12, 1, 2, -2], 'm.a.b.': [1.66e-27, 1], 'm.a.b': [1.66e-27, 1], VAr: [1, 1, 2, -3], piksel: [1], zarra: [1], yemirilish: [1], sr: [1], kg: [1, 1], u: [1.66e-27, 1], mol: [1], bit: [1], bayt: [8], Mpk: [3.0857e22, 0, 1], yy: [9.46e15, 0, 1], sutka: [86400, 0, 0, 1], 'kg/dm³': [1000, 1, -3] });Object.assign(U, { bit: [1], Gy: [1, 0, 2, -2], Sv: [1, 0, 2, -2] });Object.assign(W, { Gy: [1, 0, 2, -2], Sv: [1, 0, 2, -2] });Object.assign(PF, { f: 1e-15, P: 1e15 });
// Bir nechta javob: «12 V; 0,6 A»
const checkAll = (txt, ans) => {
  const p = txt.split(/;/).map(x => x.trim()).filter(Boolean);
  if (p.length < ans.length) return [0, p.length ? `${ans.length} ta javob kerak. Ularni nuqtali vergul bilan ajrating.` : 'Avval javobni yozing.'];
  for (let i = 0; i < ans.length; i++) { const r = check(p[i], ans[i]); if (!r[0]) return [0, (ans.length > 1 ? `${i + 1}-javob: ` : '') + r[1]]; }
  return [1, 'To‘g‘ri!'];
};
return { U, W, unit, parse, check, checkAll, nf, ansT };
});
