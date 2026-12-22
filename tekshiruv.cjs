// Hamma sahifadagi javob o‘z tekshirgichidan o‘tishini tekshiradi: node tekshiruv.cjs
const fs = require('fs'), path = require('path');
const B = require('./js/birlik.js');
let soni = 0, xato = 0;
const xabar = (...a) => { xato++; console.error(...a); };
for (const f of fs.readdirSync(__dirname).filter(f => f.endsWith('.html'))) {
  const s = fs.readFileSync(path.join(__dirname, f), 'utf8');
  for (const [, k, j, ph] of s.matchAll(/data-k="([^"]+)" data-ans='([^']*)'>.*?placeholder="([^"]*)"/gs)) {
    soni++;
    const a = JSON.parse(j.replace(/&quot;/g, '"'));
    const matn = a.map(([v, u]) => String(v).replace('.', ',').replace(/e\+?(-?\d+)/, ' · 10^$1') + (u ? ' ' + u : '')).join('; ');
    const [ok, izoh] = B.checkAll(matn, a);
    if (!ok) xabar(f, k, matn, izoh);
    if (a.length > 1 !== ph.includes('«;»')) xabar(f, k, 'maydondagi ko‘rsatma javoblar soniga mos emas:', ph);
  }
}
for (const [t, a, kut] of [['0', [[0, 'V']], 1], ['5', [[5, 'V']], 0], ['5 A', [[5, 'V']], 0], ['6,2 million', [[6.22, '']], 1]])
  if (B.checkAll(t, a)[0] !== kut) xabar('birlik.js:', t);
console.log(`${soni} ta javob tekshirildi, ${xato} ta xato`);
process.exit(xato ? 1 : 0);
