# Loyiha Xartiyasi (Project Charter)

**Loyiha nomi:** Avtoservis boshqaruv tizimi (Auto Service Management System – ASMS)  
**Loyiha turi:** Web-platforma (GitHub Pages’da ishlaydigan MVP)  
**Mas'ul / Muallif:** Ergashova Dildora  
**Sana:** 01.12.2026  
**Repozitoriy:** https://github.com/dildoraad09-creator/avtoservsloyha  
**Jonli veb-sahifa:** https://dildoraad09-creator.github.io/avtoservsloyha/  
**Texnik topshiriq:** [`avtoservsloyha.docx`](../avtoservsloyha.docx)

---

## 1. Muammo tavsifi

Avtoservisda mijozlar va avtomobillar tarixi, ta'mirlash buyurtmalari holati, ustalar bandligi, ehtiyot qismlar ombori kirim-chiqimi hamda kassa-moliya hisob-kitoblari daftarda yoki tarqoq elektron jadvallarda yuritilganda xatolar ko‘payadi, ombordagi minimal qoldiq va mijoz qarzdorligi o‘z vaqtida aniqlanmaydi, rahbariyat uchun tezkor tahliliy hisobotlarni shakllantirish qiyinlashadi.

---

## 2. Loyiha xartiyasi (Asosiy jadval)

| Band | Mazmuni |
| :--- | :--- |
| **Maqsad** | Avtoservis faoliyatini avtomatlashtirish: mijozlar, avtomobillar, buyurtmalar, ehtiyot qismlar ombori, moliya va xodimlar nazoratini yagona veb-ilovada birlashtirish |
| **Natija** | GitHub Pages’da ishlaydigan MVP veb-ilova (`index.html`, `style.css`, `script.js`, `localStorage`): Login (8 ta rol), Dashboard, Buyurtmalar, Mijozlar, Avtomobillar, Xizmatlar, Ombor, Xodimlar, Moliya, Hisobotlar |
| **Foydalanuvchilar** | Super Admin, Direktor, Administrator, Menejer, Usta, Omborchi, Kassir, Buxgalter (8 ta rol) |
| **Muddat** | 4 hafta |
| **Resurslar** | 1 nafar talaba (Ergashova Dildora), HTML5, CSS3, JavaScript, localStorage, Git, GitHub, GitHub Pages |
| **Mas'ul** | Ergashova Dildora |
| **KPI (Muvaffaqiyat mezonlari)** | 8 ta demo rol tizimga xatosiz kiradi; buyurtmaga ehtiyot qism qo‘shilganda ombor qoldig‘i 100% avtomatik ayriladi; yangi buyurtma ochish 2 daqiqadan oshmaydi; CSV/PDF hisobotlar yuklanadi |
| **Xatarlar** | Talablarning kengayib ketishi (scope creep); brauzer `localStorage` xotirasi tozalanib ketishi (JSON backup bilan yumshatiladi) |
| **Cheklovlar** | MVP bosqichi GitHub Pages’da statik xosting sifatida ishlaydi va ma’lumotlarni brauzer `localStorage` xotirasida saqlaydi; keyingi bosqichda PostgreSQL/NestJS backend’ga ulanadi |

---

## 3. Qamrov (Scope)

| Qamrovga kiradi (In-Scope — MVP) | Qamrovga kirmaydi (Out-of-Scope / Keyingi bosqich) |
| :--- | :--- |
| 8 ta demo rol login va ruxsatlar | Real vaqtdagi PostgreSQL / NestJS server backend (keyingi bosqich) |
| Dashboard statistikasi va kam qoldiq ogohlantirishlari | Alohida mobil ilova (Android / iOS) |
| Mijozlar (CRM) va Avtomobillar xizmat tarixi | Mijozlar uchun alohida shaxsiy kabinet |
| Buyurtmalar (8 ta holat) va kvitansiya chop etish | Telegram bot va SMS shlyuz integratsiyasi |
| Ombor (avtomatik ayrilish va bekor qilinganda qaytarish) | Onlayn bank to‘lov tizimlari (Click, Payme) va shtrix-kod skaneri |
| Moliya/kassa, CSV/PDF eksport, JSON zaxira nusxa, Audit jurnali | Ko‘p filialli (multi-branch) markazlashgan server |

---

## 4. Manfaatdor tomonlar (Stakeholders)

| Manfaatdor tomon | Loyihadagi roli va manfaati |
| :--- | :--- |
| **Direktor** | Kunlik tushum, xarajatlar, sof foyda va ustalar samaradorligini real vaqtda ko‘rish |
| **Super Admin / Administrator** | Tizim xavfsizligi, foydalanuvchi rollari, mijozlar va buyurtmalarni tartibli boshqarish |
| **Menejer** | Mijozlarni qabul qilish, buyurtmalarni ustaga biriktirish va holatlarni kuzatish |
| **Usta** | Biriktirilgan ta'mirlash buyurtmalari va bajariladigan ishlarni aniq ko‘rish |
| **Omborchi** | Ehtiyot qismlar kirim-chiqimi va minimal qoldiq ogohlantirishlarini nazorat qilish |
| **Kassir / Buxgalter** | Naqd, karta va o‘tkazma to‘lovlarini, qarzdorlik va moliyaviy hisobotlarni xatosiz yuritish |
| **Mijoz (Avtomobil egasi)** | Tez xizmat ko‘rsatilishi, shaffof narxlar va ta'mirlash tarixining saqlanishi |
| **O‘qituvchi** | Loyiha hujjatlari va GitHub Pages’dagi ishlaydigan MVP natijasini baholash |

---

## 5. To‘rt haftalik ish rejasi (Milestones)

| Hafta | Bosqich | Bajariladigan ishlar | Nazorat nuqtasi (Milestone) |
| :--- | :--- | :--- | :--- |
| **1-hafta** | Tahlil va loyihalash | Texnik topshiriq, loyiha xartiyasi va GitHub repozitoriyasi | Xartiya va repozitoriy tasdiqlanadi |
| **2-hafta** | Interfeys (HTML/CSS) | Login (8 rol), sidebar menyu va barcha modullar sahifalari | Interfeys va navigatsiya tayyor |
| **3-hafta** | Dastur mantiqi (JS) | Buyurtmalar (8 holat), ombor avtomatik chiqimi, kassa, `localStorage` | Barcha biznes mantiq ishlaydi |
| **4-hafta** | Test va GitHub Pages | CSV/PDF eksport, audit jurnali, GitHub Pages’ga joylash | Loyiha jonli havolada himoyaga tayyor |

---

## 6. GitHub Issues havolalari

Loyiha vazifalarini kuzatish uchun GitHub Issues bo‘limida quyidagi vazifalar rejalashtirilgan (`mvp` va `documentation` labellari bilan):

1. `Issue #1` — Login sahifasi va 8 ta demo rol ruxsatlarini sozlash (`mvp`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/1
2. `Issue #2` — Mijozlar (CRM) va Avtomobillar boshqaruvi moduli (`mvp`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/2
3. `Issue #3` — Ta'mirlash buyurtmalari (8 bosqichli holat) va kvitansiya (`mvp`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/3
4. `Issue #4` — Ehtiyot qismlar ombori va buyurtmada avtomatik kirim-chiqim (`mvp`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/4
5. `Issue #5` — Moliya/kassa, CSV/PDF hisobotlar va GitHub Pages hujjatlari (`mvp`, `documentation`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/5
