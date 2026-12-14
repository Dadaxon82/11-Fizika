"""Fizika 11 elektron darsligi sahifalarini generatsiya qilish:  python gen/build.py .
Dizayn va tuzilma: «Umumiy fizika» interaktiv elektron darsligi (github.com/Dadaxon82/Umumiy-fizika) asosida."""
import os, sys, re
sys.path.insert(0, os.path.dirname(__file__))
from common import *
from mavzular import MODULES, TOPICS, LABS
from alifbo import html_to_new

OUT = sys.argv[1] if len(sys.argv) > 1 else "."
NT = len(TOPICS)
MOD = {r: (name, intl) for r, name, intl in MODULES}
AREA = {"mex": "Mexanika", "elektr": "Elektrodinamika", "optika": "Optika", "kvant": "Kvant va yadro fizikasi"}

def fix_math(html):
    f = lambda m: m.group(0).replace("<", "\\lt ")
    html = re.sub(r"\\\(.*?\\\)", f, html, flags=re.S)
    return re.sub(r"\$\$.*?\$\$", f, html, flags=re.S)


# Oddiy matndagi (formuladan tashqaridagi) "C_k", "ε_max", "U_{z}" kabi belgilar → C<sub>k</sub>.
# Formulalar, kod, skriptlar va teglar ichiga tegilmaydi.
PROTECT = re.compile(r"<script\b.*?</script>|<style\b.*?</style>|<pre\b.*?</pre>|<code\b.*?</code>|<textarea\b.*?</textarea>|<[^>]+>|\$\$.*?\$\$|\\\(.*?\\\)", re.S)
PLAIN_SUB = re.compile(r"(?<![\\A-Za-z])([A-Za-zΑ-Ωα-ω])_(?:\{([^{}<>]+)\}|([A-Za-z0-9À-ž‘’ʻ]+))")


def plain_subs(html):
    rep = lambda m: f"{m.group(1)}<sub>{m.group(2) or m.group(3)}</sub>"
    out, pos = [], 0
    for m in PROTECT.finditer(html):
        out.append(PLAIN_SUB.sub(rep, html[pos:m.start()]))
        out.append(m.group(0))
        pos = m.end()
    out.append(PLAIN_SUB.sub(rep, html[pos:]))
    return "".join(out)


# Matndagi yalang'och "<" (masalan, "A < 20") teg deb o'qilmasligi uchun &lt; ga aylantiriladi (skriptlardan tashqari)
SCRIPT_RE = re.compile(r"(<script\b.*?</script>|<style\b.*?</style>)", re.S)


def esc_bare_lt(html):
    parts = SCRIPT_RE.split(html)
    return "".join(p if i % 2 else re.sub(r"<(?=[\s\d=])", "&lt;", p) for i, p in enumerate(parts))


def write(name, html):
    html = html_to_new(plain_subs(esc_bare_lt(fix_math(html))))
    path = os.path.join(OUT, name)
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(html)


def strip_tags(s):
    return re.sub(r"<[^>]+>|\\\(|\\\)|\\[a-zA-Z]+|[{}$]", "", s)


def pager(prev, nxt):
    p = card_link(prev[0], "← Oldingi", prev[1], "") if prev else "<span></span>"
    n = card_link(nxt[0], "Keyingi →", nxt[1], "").replace('class="card"', 'class="card next"') if nxt else "<span></span>"
    return f'<nav class="pager" aria-label="Sahifalar">{p}{n}</nav>'


# Bosh sahifa kartochkalari uchun chiziqli ikonkalar (rangi CSS: currentColor)
_IC = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
FEAT_IC = {
    "lec": _IC + '<path d="M24 7 41 14.5 24 22 7 14.5Z"/><path d="M7 14.5V19L24 26.5 41 19v-4.5"/><path d="M7 23.5V28L24 35.5 41 28v-4.5"/><path d="M7 32.5V37L24 44.5 41 37v-4.5"/></svg>',
    "lab": _IC + '<path d="M18 6h12M20.5 6v13L9.6 37.4A3.8 3.8 0 0 0 12.9 43h22.2a3.8 3.8 0 0 0 3.3-5.6L27.5 19V6"/><path d="M13.6 31h20.8"/><circle cx="20" cy="36.6" r="1.7" fill="currentColor" stroke="none"/><circle cx="27.6" cy="35" r="1.3" fill="currentColor" stroke="none"/><circle cx="24.4" cy="39.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
    "mt": _IC + '<rect x="9" y="6" width="30" height="37" rx="4.5"/><path d="M15.5 16.5l2.6 2.6 4.6-5M27 16.5h6"/><path d="M15.5 26.5l2.6 2.6 4.6-5M27 26.5h6"/><path d="M16 36h17"/></svg>',
    "sim": _IC + '<rect x="4.5" y="7" width="39" height="27" rx="3.5"/><path d="M17 42h14M24 34v8"/><path d="M10 21c2.5 0 3.2-7 6.4-7s3.9 14 7.6 14 4.4-14 7.6-14 3.6 7 6.4 7"/></svg>',
}




def stub(what="Bu bo‘lim"):
    return f'<div class="callout warn"><b>Tayyorlanmoqda</b>{what} keyingi bosqichda to‘ldiriladi.</div>'


def part(d, key, render):
    """Mazmun kaliti bo‘lsa — uni chiqaradi, bo‘lmasa — «Tayyorlanmoqda» belgisi."""
    return render(d[key]) if d.get(key) else stub()


def topic_of(n):
    return next(t for t in TOPICS if t["n"] == n)


def labs_of(n):
    return [b for b in LABS if b["topic"] == n]


def page(name, title, desc, active, crumbs, badge, h1, lead, chips, toc, S, pg=""):
    write(name, head(title, desc) + header(active) + '<main id="main">' + hero(crumbs, badge, h1, lead, chips) + doc(toc, S, pg) + "</main>" + footer())


# ---------------- Mavzu sahifalari ----------------
def topic_page(T):
    n = T["n"]
    name, intl = MOD[T["mod"]]
    toc = [("maqsad", "Maqsad va natijalar"), ("reja", "Reja va tayanch tushunchalar"), ("nazariya", "Nazariy qism"), ("misol", "Ishlangan misollar"),
           ("model", "Interaktiv model"), ("xatolar", "Tipik xato tushunchalar"), ("test", "Nazorat testi"), ("savollar", "Savol va topshiriqlar"),
           ("adabiyot", "Adabiyotlar"), ("oqituvchi", "O‘qituvchi uchun")]
    rel = "".join(f'<li><a href="lab{b["n"]}.html">{b["n"]}-laboratoriya ishi. {b["title"]}</a></li>' for b in labs_of(n))
    S = [sec("maqsad", 1, "Maqsad va kutilayotgan natijalar", part(T, "goal", lambda g: f"<p>{g}</p>") + (f'<h3>Darsdan so‘ng o‘quvchi:</h3>{ul(T["outcomes"])}' if T.get("outcomes") else "")),
         sec("reja", 2, "Reja va tayanch tushunchalar", part(T, "plan", lambda p: ul(p, True))),
         sec("nazariya", 3, "Nazariy qism", part(T, "theory", lambda th: "".join(f"<h3>{n}.{k+1}. {h}</h3>{b}" for k, (h, b) in enumerate(th)))),
         sec("misol", 4, "Ishlangan misollar", stub()),
         sec("model", 5, "Interaktiv model", stub("Interaktiv model va PhET havolalari")),
         sec("xatolar", 6, "Tipik xato tushunchalar", part(T, "mistakes", lambda m: table(["Noto‘g‘ri tasavvur", "To‘g‘ri tushuncha"], m))),
         sec("test", 7, "Nazorat testi (o‘z-o‘zini tekshirish)", part(T, "quiz", lambda q: quiz(q, f"m{n}"))),
         sec("savollar", 8, "Savol va topshiriqlar", stub() + (f"<h3>Bog‘liq laboratoriya ishlari</h3><ul>{rel}</ul>" if rel else "")),
         sec("adabiyot", 9, "Adabiyotlar", stub("Adabiyotlar ro‘yxati")),
         f'<section class="doc-sec teacher-note" id="oqituvchi"><h2>O‘qituvchi uchun: 45 daqiqalik dars rejasi</h2>{stub("Dars rejasi")}</section>']
    prev = (f"mavzu{n-1}.html", f"{n-1}-mavzu") if n > 1 else ("annotatsiya.html", "Darslik haqida")
    nxt = (f"mavzu{n+1}.html", f"{n+1}-mavzu") if n < NT else ("laboratoriya.html", "Laboratoriya ishlariga kirish")
    page(f"mavzu{n}.html", f"{n}-mavzu: {strip_tags(T['short'])}", strip_tags(T["title"]), "index.html#mavzular",
         [("index.html", "Bosh sahifa"), ("index.html#mavzular", "Mavzular"), ("", f"{n}-mavzu")], f"{n}-mavzu · {T['mod']}. {name}", T["title"], "",
         [("c", f"M{n}"), ("v", f"{T['mod']}. {name}"), ("g", intl)], toc, S, pager(prev, nxt))


# ---------------- Laboratoriya sahifalari ----------------
SAFETY = {
    "mex": ["Yuk va mayatniklarni ehtiyotkorlik bilan osing; tebranayotgan jism yo‘nalishida turmang.", "Asboblarni ish tugagach dastlabki holatiga qaytaring."],
    "elektr": ["Zanjirni faqat manba o‘chirilgan holda yig‘ing; o‘qituvchi tekshirmaguncha tokni ulamang.", "Ampermetrni ketma-ket, voltmetrni parallel ulang; o‘lchash chegarasini kattasidan boshlang.", "Izolyatsiyasi shikastlangan simlardan foydalanmang; ish tugagach manbani o‘chiring."],
    "optika": ["Lazer nurini ko‘zga va boshqa o‘quvchiga yo‘naltirmang.", "Linza va panjaralar sirtini barmoq bilan ushlamang — faqat chetidan tuting.", "Yorug‘lik manbalari qiziydi: ularni sovigandan keyin siljiting."],
    "kvant": ["Yuqori kuchlanishli manbalar faqat o‘qituvchi ruxsati bilan yoqiladi.", "Spektral lampalarga uzoq vaqt to‘g‘ridan-to‘g‘ri qaramang.", "Kompyuter tajribasida natijalarni faylga saqlang va hisobotga ilova qiling."],
}


def lab_page(b):
    n, t = b["n"], topic_of(b["topic"])
    toc = [("maqsad", "Ishning maqsadi"), ("jihoz", "Asbob va jihozlar"), ("nazariy", "Nazariy asos"), ("tartib", "Bajarish tartibi"), ("jadval", "O‘lchash jadvali"),
           ("hisob", "Hisoblash va xatolik"), ("model", "Virtual model"), ("savollar", "Nazorat savollari"), ("xavfsizlik", "Xavfsizlik"), ("baho", "Hisobot va baholash")]
    S = [sec("maqsad", 1, "Ishning maqsadi", f'<p>{b["title"]}.</p><p class="muted">Nazariy asos: <a href="mavzu{t["n"]}.html">{t["n"]}-mavzu. {t["title"]}</a>.</p>'
                                              '<div class="callout info"><b>Tayyorgarlik</b>Darsdan oldin nazariy asos va bajarish tartibini o‘qing, o‘lchash jadvalini daftarga chizib keling. Xatoliklarni hisoblash qoidalari: <a href="laboratoriya.html">laboratoriya ishlariga kirish</a>.</div>'),
         sec("jihoz", 2, "Asbob va jihozlar", part(b, "equip", ul)),
         sec("nazariy", 3, "Nazariy asos", part(b, "theory", str)),
         sec("tartib", 4, "Ishni bajarish tartibi", part(b, "steps", lambda s: ul(s, True))),
         sec("jadval", 5, "O‘lchash natijalari jadvali", stub()),
         sec("hisob", 6, "Natijalarni hisoblash va xatolikni baholash", stub()),
         sec("model", 7, "Virtual model", stub("Virtual model") + ('<p class="muted">Bu ishni maktabda asbob bo‘lmasa, to‘liq virtual model bilan bajarish mumkin.</p>' if b["virtual"] else "")),
         sec("savollar", 8, "Nazorat savollari", part(b, "questions", lambda q: ul(q, True))),
         sec("xavfsizlik", 9, "Xavfsizlik texnikasi", ul(SAFETY[b["area"]] + ["Laboratoriyada ovqatlanish va ruxsatsiz asbobni yoqish taqiqlanadi."])),
         sec("baho", 10, "Hisobot va baholash", "<h3>Hisobot tarkibi</h3>" + ul(["Ish nomi, maqsadi, asbob va jihozlar", "Qurilma (zanjir) sxemasi va hisoblash formulasi", "O‘lchash natijalari jadvali (birliklari bilan)", "Hisoblash va xatolik; natija \\(x=\\bar x\\pm\\Delta x\\) ko‘rinishida", "Grafik (zarur bo‘lsa) va xulosa"], True) + '<p class="muted">Baholash mezonlari: <a href="baholash.html">Baholash</a>.</p>')]
    prev = (f"lab{n-1}.html", f"{n-1}-laboratoriya") if n > 1 else ("laboratoriya.html", "Laboratoriyaga kirish")
    nxt = (f"lab{n+1}.html", f"{n+1}-laboratoriya") if n < len(LABS) else ("baholash.html", "Baholash")
    chips = [("c", f"L{n}"), ("v", AREA[b["area"]]), ("a", f"Mavzu: M{t['n']}")] + ([("g", "Virtual variant bor")] if b["virtual"] else [])
    page(f"lab{n}.html", f"{n}-laboratoriya ishi: {b['title']}", b["title"], "index.html#laboratoriya",
         [("index.html", "Bosh sahifa"), ("index.html#laboratoriya", "Laboratoriya"), ("", f"L{n}")], f"{n}-laboratoriya ishi", b["title"], "", chips, toc, S, pager(prev, nxt))


def simple_page(name, title, desc, active, badge, lead, sections):
    toc = [(sid, t) for sid, t, _ in sections]
    S = [sec(sid, k + 1, t, body) for k, (sid, t, body) in enumerate(sections)]
    page(name, title, desc, active, [("index.html", "Bosh sahifa"), ("", title)], badge, title, lead, [], toc, S)


def lab_intro_page():
    simple_page("laboratoriya.html", "Laboratoriya ishlariga kirish", "O‘lchash xatoliklari, natijalarni qayta ishlash, xavfsizlik va hisobot talablari", "index.html#laboratoriya",
                "Laboratoriya praktikumi", "Fizik kattaliklarni o‘lchash, xatoliklarni baholash, grafik qurish, xavfsizlik qoidalari va hisobot talablari.",
                [("olchash", "O‘lchash va o‘lchov asboblari", stub()), ("xatolik", "O‘lchash xatoliklari", stub()), ("grafik", "Grafik qurish", stub()),
                 ("xavfsizlik", "Umumiy xavfsizlik qoidalari", stub()), ("hisobot", "Hisobot talablari", stub()),
                 ("ishlar", "Laboratoriya ishlari ro‘yxati", ul([f'<a href="lab{b["n"]}.html">{b["n"]}. {b["title"]}</a>' for b in LABS], True))])


def annot_page():
    rows = [[f"{r}. {name}", ", ".join(f'<a href="mavzu{t["n"]}.html">M{t["n"]}</a>' for t in TOPICS if t["mod"] == r), intl] for r, name, intl in MODULES]
    simple_page("annotatsiya.html", "Darslik haqida", "Fizika 11 — annotatsiya, tuzilma va xalqaro standartlarga muvofiqlik", "annotatsiya.html",
                "Kirish", "11-sinf o‘quvchilari uchun interaktiv elektron darslik: maqsadi, tuzilmasi va xalqaro o‘quv dasturlariga muvofiqligi.",
                [("annotatsiya", "Annotatsiya", stub("Annotatsiya (o‘zbek, rus va ingliz tillarida)")),
                 ("tuzilma", "Darslik tuzilmasi", f'<p>Darslik {len(MODULES)} bo‘lim, {NT} mavzu va {len(LABS)} laboratoriya ishidan iborat. Har bir mavzu sahifasi bir xil tartibda: maqsad va natijalar, reja, nazariya, ishlangan misollar, interaktiv model, tipik xatolar, nazorat testi, savol va topshiriqlar, adabiyotlar va o‘qituvchi uchun dars rejasi.</p>'),
                 ("xalqaro", "Xalqaro standartlarga muvofiqlik", '<p>Har bir bo‘lim IB Diploma Programme Physics va Cambridge International AS &amp; A Level Physics (9702) dasturlarining tegishli mavzulariga moslashtirilgan.</p>'
                  + table(["Bo‘lim", "Mavzular", "Xalqaro moslik"], rows)),
                 ("natijalar", "Ta’lim natijalari", stub())])


def stub_pages():
    simple_page("baholash.html", "Baholash", "Baholash mezonlari va rubrikalar", "baholash.html", "Baholash", "Mavzu testlari, laboratoriya hisobotlari va nazorat ishlari uchun baholash mezonlari.",
                [("mezonlar", "Baholash mezonlari", stub()), ("rubrika", "Laboratoriya hisoboti rubrikasi", stub())])
    simple_page("oqituvchi.html", "O‘qituvchi uchun", "O‘qituvchi uchun qo‘llanma va taqvim", "oqituvchi.html", "O‘qituvchi", "Darslikdan sinfda foydalanish bo‘yicha qo‘llanma, taqvim-mavzu rejasi va dars rejasi shablonlari.",
                [("qollanma", "Qo‘llanma", stub()), ("taqvim", "Taqvim-mavzu rejasi", ul([f'<a href="mavzu{t["n"]}.html">{t["n"]}. {t["title"]}</a>' for t in TOPICS], True))])
    simple_page("glossariy.html", "Atamalar lug‘ati", "O‘zbekcha–ruscha–inglizcha fizik atamalar lug‘ati", "glossariy.html", "Ilova", "Darslikdagi fizik atamalar: o‘zbekcha–ruscha–inglizcha, qisqa ta’rif va mavzu havolasi.",
                [("atamalar", "Atamalar", stub("Lug‘at"))])


# ---------------- Bosh sahifa ----------------
def index_page():
    mods = ""
    for r, name, intl in MODULES:
        ts = [t for t in TOPICS if t["mod"] == r]
        cards = "".join(card_link(f"mavzu{t['n']}.html", f"{t['n']}-mavzu", t["short"], strip_tags(t["title"])) for t in ts)
        mods += f'<h3 class="mod-h" style="margin:1.6rem 0 .8rem">{r}. {name} <span class="muted" style="font-weight:500;font-size:.9rem">· M{ts[0]["n"]}–M{ts[-1]["n"]} · {intl}</span></h3><div class="grid grid-3">{cards}</div>'
    lab_cards = card_link("laboratoriya.html", "Kirish", "O‘lchash, xatoliklar va xavfsizlik", "Laboratoriya ishlaridan oldin o‘qiladi: o‘lchash, xatolik, grafik, hisobot.")
    lab_cards += "".join(card_link(f"lab{b['n']}.html", f"L{b['n']}", b["title"], f"{AREA[b['area']]} · M{b['topic']}" + (" · virtual variant" if b["virtual"] else "")) for b in LABS)
    steps = [("1", "Diagnostika", "Savol va qisqa test orqali boshlang‘ich bilimni aniqlash."), ("2", "Nazariya", "Asosiy qonunlar, birliklar va qo‘llanish chegaralari."),
             ("3", "Interaktiv model", "Parametrni o‘zgartiring, natijani bashorat qiling va tekshiring."), ("4", "Masala", "Ishlangan misollar va tipik xatolar tahlili."),
             ("5", "Laboratoriya", "O‘lchash, xatolikni baholash va natijani qayta ishlash."), ("6", "Nazorat", "O‘z-o‘zini tekshirish testi va ijodiy topshiriqlar.")]
    st = "".join(f'<article class="card"><span class="badge">QADAM {a}</span><h3>{b}</h3><p class="muted">{c}</p></article>' for a, b, c in steps)
    feats = [("lec", "#mavzular", "01", f"{NT} ta mavzu", f"{len(MODULES)} bo‘lim: nazariya, ishlangan misollar, ovozli o‘qish va testlar."),
             ("lab", "#laboratoriya", "02", f"{len(LABS)} ta laboratoriya ishi", "Tartib, jadval, xatolik hisobi va virtual model."),
             ("mt", "annotatsiya.html#xalqaro", "03", "Xalqaro standartlar", "IB DP va Cambridge A Level dasturlariga moslashtirilgan."),
             ("sim", "oqituvchi.html", "04", "O‘qituvchi uchun", "Taqvim-mavzu rejasi va dars rejalari.")]
    fc = "".join(f'<a class="card feat" href="{h}"><span class="feat-ic">{FEAT_IC[i]}</span><div class="feat-head"><div class="feat-n">{n}</div><h3>{t}</h3></div><p>{d}</p></a>' for i, h, n, t, d in feats)
    html = head("Bosh sahifa", f"Fizika 11 — 11-sinf o‘quvchilari uchun xalqaro talablar asosidagi interaktiv elektron darslik: {NT} mavzu, {len(LABS)} laboratoriya ishi.", body_cls="home") + header() + f"""<main id="main">
<section class="hero-lab"><div class="hero-photo" aria-hidden="true"><img src="img/hero-lab.webp" alt="" width="882" height="392" fetchpriority="high"></div><div class="container"><div class="eyebrow">11-sinf · Umumiy o‘rta ta’lim · IB DP va Cambridge A Level asosida</div><h1>Tabiat qonunlarini tushuning, o‘lchang va modellashtiring.</h1></div></section>
<section class="intro"><div class="container"><p class="lead">Elektromagnit induksiyadan koinot tuzilishigacha — 11-sinf fizika dasturi va xalqaro o‘quv standartlari asosidagi ochiq interaktiv elektron darslik: har bir mavzu ovozli o‘qiladi, har bir qonunni modelda sinab ko‘rish va laboratoriyada o‘lchash mumkin.</p>
<div class="grid grid-4 feat-cards">{fc}</div></div></section>
<section id="darslik" class="section"><div class="container"><div class="section-head"><div class="eyebrow">Darslik haqida</div><h2>Annotatsiya, baholash va ilovalar</h2></div><div class="grid grid-3">
{card_link("annotatsiya.html", "Kirish", "Annotatsiya va xalqaro standartlar", "Darslik tuzilmasi, ta’lim natijalari va IB / Cambridge dasturlariga muvofiqlik.")}
{card_link("baholash.html", "Baholash", "Baholash mezonlari", "Testlar, laboratoriya hisobotlari va nazorat ishlari uchun rubrikalar.")}
{card_link("glossariy.html", "Ilova", "Atamalar lug‘ati", "O‘zbekcha–ruscha–inglizcha atamalar, qisqa ta’rif va mavzu havolasi.")}
</div></div></section>
<section id="model" class="section"><div class="container"><div class="section-head"><div class="eyebrow">O‘quv modeli</div><h2>Har bir mavzu bo‘yicha olti qadam</h2><p class="muted">Nazariya, interaktiv model, masala va laboratoriya tajribasi bitta o‘quv sikliga birlashtirilgan.</p></div><div class="grid grid-3">{st}</div></div></section>
<section id="mavzular" class="section"><div class="container"><div class="section-head"><div class="eyebrow">Mavzular</div><h2>{NT} ta mavzu — {len(MODULES)} bo‘lim</h2><p class="muted">Har bir bo‘lim yonida IB DP va Cambridge A Level dasturlaridagi mos mavzular ko‘rsatilgan.</p></div>{mods}</div></section>
<section id="laboratoriya" class="section"><div class="container"><div class="section-head"><div class="eyebrow">Laboratoriya mashg‘ulotlari</div><h2>{len(LABS)} ta laboratoriya ishi</h2><p class="muted">Har birida asbob-jihozlar, bajarish tartibi, o‘lchash jadvali, xatolik hisobi, virtual model va nazorat savollari.</p></div><div class="grid grid-3">{lab_cards}</div></div></section>
<section id="muallif" class="section"><div class="container"><div class="card"><div class="eyebrow">Muallif</div><h2>{AUTHOR}</h2><p class="muted">Muallif haqida ma’lumot tayyorlanmoqda.</p></div></div></section>
</main>""" + footer()
    write("index.html", html)


def notfound():
    # GitHub Pages 404 ni istalgan chuqurlikda ko‘rsatadi: nisbiy havolalar sayt ildiziga bog‘lanadi
    write("404.html", head("Sahifa topilmadi", "404").replace('<meta charset="UTF-8">', '<meta charset="UTF-8"><base href="/11-Fizika/">', 1) + header() + '<main id="main">' + hero([("index.html", "Bosh sahifa")], "404", "Sahifa topilmadi", "Bunday sahifa yo‘q yoki ko‘chirilgan. Bosh sahifaga qayting.") + "</main>" + footer())


if __name__ == "__main__":
    index_page()
    for T in TOPICS:
        topic_page(T)
    lab_intro_page()
    for b in LABS:
        lab_page(b)
    annot_page()
    stub_pages()
    notfound()
    print(f"{NT} mavzu, {len(LABS)} laboratoriya, bosh sahifa va 5 ta qo‘shimcha sahifa yaratildi → {OUT}")
