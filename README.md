# Fizika 11 — interaktiv elektron darslik

11-sinf o‘quvchilari uchun fizika fanidan xalqaro talablar (IB DP Physics, Cambridge International AS & A Level Physics 9702) asosidagi ochiq elektron darslik. Dizayn va tuzilma [Umumiy fizika](https://github.com/Dadaxon82/Umumiy-fizika) darsligidan olingan.

## Tarkibi

| Bo‘lim | Fayllar |
|---|---|
| Bosh sahifa: bo‘limlar, mavzular va laboratoriya ishlari ro‘yxati | `index.html` |
| 31 ta mavzu, 7 bo‘lim (M1–M31) | `mavzu1.html` … `mavzu31.html` |
| Laboratoriyaga kirish | `laboratoriya.html` |
| 12 ta laboratoriya ishi | `lab1.html` … `lab12.html` |
| Darslik haqida va xalqaro moslik jadvali | `annotatsiya.html` |
| Baholash, o‘qituvchi uchun, lug‘at | `baholash.html`, `oqituvchi.html`, `glossariy.html` |

## Papkalar

- `gen/` — sahifalar generatori. Mavzu va laboratoriyalar ro‘yxati: `gen/mavzular.py`; shablonlar: `gen/common.py`; sahifalar: `gen/build.py`.
- `css/`, `js/` — uslublar va sahifa skripti (kun/tun rejimi, UZ/RU/EN, ovozli o‘qish).
- `vendor/` — KaTeX (formulalar) va shriftlar.
- `img/` — rasmlar.

## Sahifalarni yaratish

HTML fayllarni qo‘lda tahrirlamang: `gen/` dagi ma’lumotni o‘zgartiring va qayta generatsiya qiling.

```
python gen/build.py .
```

Mavzu lug‘atiga `goal`, `outcomes`, `plan`, `theory`, `mistakes`, `quiz` kalitlari qo‘shilsa, sahifada «Tayyorlanmoqda» o‘rniga mazmun chiqadi (laboratoriya uchun: `equip`, `theory`, `steps`, `questions`).

## Litsenziya

Mazmun — CC BY-NC-SA 4.0, kod — MIT. Batafsil: `LICENSE`, `LICENSE-CODE`.
