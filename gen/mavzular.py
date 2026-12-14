"""11-sinf fizika: bo'limlar, mavzular va laboratoriya ishlari ro'yxati (darslik tuzilmasi).

Har bir mavzu / laboratoriya lug'atiga keyinchalik mazmun kalitlari qo'shiladi (goal, outcomes, plan, terms,
theory, examples, mistakes, quiz, questions, refs ...). Kalit bo'lmasa, sahifada «Tayyorlanmoqda» belgisi chiqadi.

Xalqaro moslik: IB DP Physics (2025-yilgi baholash, A–E mavzular) va Cambridge International AS & A Level Physics (9702)
o'quv dasturlarining tegishli bo'limlari.
"""

# (rim raqami, nomi, xalqaro moslik)
MODULES = [
    ("I", "Magnit maydon va elektromagnit induksiya", "IB D.2, D.3, D.4 · Cambridge 20, 21"),
    ("II", "Tebranishlar va to‘lqinlar", "IB C.1–C.5 · Cambridge 7, 8, 17, 21"),
    ("III", "Optika", "IB C.2, C.3 · Cambridge 8"),
    ("IV", "Maxsus nisbiylik nazariyasi asoslari", "IB A.5"),
    ("V", "Kvant fizikasi va atom tuzilishi", "IB E.1, E.2 · Cambridge 22"),
    ("VI", "Atom yadrosi va elementar zarralar", "IB E.3, E.4 · Cambridge 11, 23"),
    ("VII", "Astrofizika va koinot", "IB E.5 · Cambridge 25"),
]

# n — mavzu raqami, mod — bo'lim, title — to'liq nom, short — kartochkadagi qisqa nom, area — sohasi (laboratoriya xavfsizligi uchun ham)
T = [
    (1, "I", "Magnit maydon. Magnit induksiya vektori. Amper kuchi", "Magnit maydon va Amper kuchi"),
    (2, "I", "Lorens kuchi. Zaryadli zarralarning magnit maydondagi harakati", "Lorens kuchi"),
    (3, "I", "Moddaning magnit xossalari", "Moddaning magnit xossalari"),
    (4, "I", "Elektromagnit induksiya hodisasi. Faradey qonuni va Lens qoidasi", "Elektromagnit induksiya"),
    (5, "I", "O‘zinduksiya. Induktivlik. Magnit maydon energiyasi", "O‘zinduksiya va induktivlik"),
    (6, "II", "Mexanik tebranishlar. Garmonik tebranishlar tenglamasi", "Garmonik tebranishlar"),
    (7, "II", "Matematik va prujinali mayatnik. Majburiy tebranishlar, rezonans", "Mayatniklar va rezonans"),
    (8, "II", "Elektromagnit tebranishlar. Tebranish konturi. Tomson formulasi", "Tebranish konturi"),
    (9, "II", "O‘zgaruvchan tok. Aktiv, induktiv va sig‘im qarshilik", "O‘zgaruvchan tok"),
    (10, "II", "Transformator. Elektr energiyasini ishlab chiqarish va uzatish", "Transformator va energiya uzatish"),
    (11, "II", "Mexanik to‘lqinlar. Tovush va uning xarakteristikalari", "Mexanik to‘lqinlar va tovush"),
    (12, "II", "Elektromagnit to‘lqinlar. Radioaloqa asoslari", "Elektromagnit to‘lqinlar"),
    (13, "III", "Yorug‘likning qaytishi va sinishi. To‘la ichki qaytish", "Qaytish va sinish qonunlari"),
    (14, "III", "Linzalar. Yupqa linza formulasi. Optik asboblar", "Linzalar va optik asboblar"),
    (15, "III", "Yorug‘lik interferensiyasi. Yung tajribasi", "Yorug‘lik interferensiyasi"),
    (16, "III", "Yorug‘lik difraksiyasi. Difraksion panjara", "Difraksiya va difraksion panjara"),
    (17, "III", "Yorug‘lik dispersiyasi va qutblanishi", "Dispersiya va qutblanish"),
    (18, "IV", "Maxsus nisbiylik nazariyasi postulatlari. Vaqt va uzunlikning nisbiyligi", "Nisbiylik postulatlari"),
    (19, "IV", "Relyativistik dinamika. Massa va energiya bog‘liqligi", "Massa va energiya: \\(E=mc^2\\)"),
    (20, "V", "Issiqlik nurlanishi. Plank gipotezasi", "Issiqlik nurlanishi"),
    (21, "V", "Fotoeffekt. Eynshteyn tenglamasi", "Fotoeffekt"),
    (22, "V", "Foton. Yorug‘lik bosimi. De-Broyl to‘lqinlari", "Foton va de-Broyl to‘lqinlari"),
    (23, "V", "Atom tuzilishi. Rezerford tajribasi. Bor postulatlari", "Atom modellari"),
    (24, "V", "Atom spektrlari. Lazerlar", "Atom spektrlari va lazerlar"),
    (25, "VI", "Atom yadrosining tarkibi. Yadro kuchlari. Bog‘lanish energiyasi", "Atom yadrosi"),
    (26, "VI", "Radioaktivlik. Radioaktiv yemirilish qonuni", "Radioaktivlik"),
    (27, "VI", "Yadro reaksiyalari. Bo‘linish va sintez. Yadro energetikasi", "Yadro reaksiyalari va energetika"),
    (28, "VI", "Ionlovchi nurlanishning biologik ta’siri. Dozimetriya", "Nurlanish va dozimetriya"),
    (29, "VI", "Elementar zarralar. Standart model", "Elementar zarralar"),
    (30, "VII", "Yulduzlar: tuzilishi, energiya manbai va evolyutsiyasi", "Yulduzlar evolyutsiyasi"),
    (31, "VII", "Koinot tuzilishi va kengayishi. Xabbl qonuni", "Koinot va Xabbl qonuni"),
]
TOPICS = [dict(n=n, mod=m, title=t, short=s) for n, m, t, s in T]

# n — ish raqami, topic — nazariy asos bo'lgan mavzu, area — mex | elektr | optika | kvant, virtual — haqiqiy asbob o'rniga model bilan bajarilishi mumkin
B = [
    (1, 4, "elektr", "Elektromagnit induksiya hodisasini o‘rganish", False),
    (2, 7, "mex", "Matematik mayatnik yordamida erkin tushish tezlanishini aniqlash", False),
    (3, 7, "mex", "Prujinali mayatnik tebranish davrining yuk massasiga bog‘liqligini o‘rganish", False),
    (4, 9, "elektr", "O‘zgaruvchan tok zanjirida induktiv va sig‘im qarshilikni o‘lchash", False),
    (5, 10, "elektr", "Transformatorning transformatsiya koeffitsiyentini aniqlash", False),
    (6, 13, "optika", "Shishaning sindirish ko‘rsatkichini aniqlash", False),
    (7, 14, "optika", "Yig‘uvchi linzaning fokus masofasi va optik kuchini aniqlash", False),
    (8, 16, "optika", "Difraksion panjara yordamida yorug‘lik to‘lqin uzunligini o‘lchash", False),
    (9, 21, "kvant", "Fotoeffekt qonunlarini o‘rganish va Plank doimiysini baholash", True),
    (10, 24, "kvant", "Spektroskop yordamida chiziqli spektrlarni kuzatish", False),
    (11, 26, "kvant", "Radioaktiv yemirilish qonunini modellashtirish (yarim yemirilish davri)", True),
    (12, 29, "kvant", "Zaryadli zarralar treklarini fotosuratlar bo‘yicha o‘rganish", False),
]
LABS = [dict(n=n, topic=t, area=a, title=ti, virtual=v) for n, t, a, ti, v in B]
