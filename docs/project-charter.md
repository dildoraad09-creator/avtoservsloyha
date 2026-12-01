# Loyiha Xartiyasi (Project Charter)

**Loyiha nomi:** Avtoservis boshqaruv tizimi (Auto Service Management System – ASMS)  
**Loyiha turi:** Web-platforma  
**Mas'ul / Muallif:** Ergashova Dildora  
**Sana:** 01.12.2026  
**Repozitoriy:** https://github.com/dildoraad09-creator/avtoservsloyha  
**Asosiy texnik hujjat:** `avtoservsloyha.docx` (Versiya 1.0, 26.11.2026)

---

## 1. Muammo tavsifi

Avtoservisda mijozlar va avtomobillar tarixi, ta'mirlash buyurtmalari holati, ustalar bandligi, ehtiyot qismlar ombori kirim-chiqimi hamda kassa-moliya hisob-kitoblari daftarda yoki tarqoq elektron jadvallarda yuritilganda xatolar ko‘payadi, ombordagi minimal qoldiq va mijoz qarzdorligi o‘z vaqtida aniqlanmaydi, rahbariyat uchun tezkor tahliliy hisobotlarni shakllantirish qiyinlashadi.

---

## 2. Loyiha xartiyasi (Asosiy jadval)

| Band | Mazmuni |
| :--- | :--- |
| **Maqsad** | Avtoservis faoliyatini avtomatlashtirish: mijozlar, avtomobillar, buyurtmalar, ehtiyot qismlar ombori, moliya va xodimlar nazoratini yagona veb-platformada birlashtirish |
| **Natija** | Ishlaydigan MVP veb-platforma: Dashboard, Mijozlar (CRM), Avtomobillar, Buyurtmalar (Service Orders), Xizmatlar, Ombor, Xodimlar, Moliya/Kassa va Hisobotlar modullari |
| **Foydalanuvchilar** | Super Admin, Direktor, Administrator, Menejer, Usta, Omborchi, Kassir, Buxgalter (8 ta rol) |
| **Muddat** | 4 hafta |
| **Resurslar** | 1 nafar talaba (dasturchi), React.js/Next.js, Tailwind CSS, Node.js/NestJS, PostgreSQL, Prisma ORM, JWT, Docker, GitHub |
| **Mas'ul** | Ergashova Dildora |
| **KPI (Muvaffaqiyat mezonlari)** | 8 ta foydalanuvchi roli xatosiz ishlaydi; buyurtmada ishlatilgan ehtiyot qismlar 100% ombordan avtomatik ayriladi; yangi buyurtma ochish 2 daqiqadan oshmaydi; PDF/Excel hisobotlar shakllanadi |
| **Xatarlar** | Talablarning kengayib ketishi (scope creep); ombor qoldig‘i va to‘lov hisob-kitoblarida sinxronizatsiya xatolari; muddat cheklovi |
| **Cheklovlar** | Birinchi bosqich (MVP) 4 haftada 1 ta avtoservis filiali uchun ishlab chiqiladi; dasturiy stek texnik topshiriqqa muvofiq veb-platforma ko‘rinishida bo‘ladi |

---

## 3. Qamrov (Scope)

| Qamrovga kiradi (In-Scope) | Qamrovga kirmaydi (Out-of-Scope / Keyingi bosqichlar) |
| :--- | :--- |
| JWT autentifikatsiya va 8 ta rol bo‘yicha ruxsatlar | Alohida mobil ilova (Android / iOS) |
| Dashboard (kunlik/haftalik/oylik statistika va grafiklar) | Mijozlar uchun alohida shaxsiy kabinet |
| Mijozlar (CRM) va Avtomobillar xizmat tarixi | Ko‘p filialli (multi-branch) murakkab boshqaruv |
| Buyurtmalar (8 ta holat: Yangi → Mijozga topshirildi) | Telegram bot va SMS shlyuz integratsiyasi |
| Xizmatlar katalogi va Ombor (avtomatik kirim-chiqim) | QR-kod va shtrix-kod apparat skaneri integratsiyasi |
| Moliya/kassa (naqd, karta, o‘tkazma, qarzdorlik) va PDF/Excel hisobotlar | Tashqi buxgalteriya tizimlari (1C va b.) bilan integratsiya |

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
| **O‘qituvchi** | Loyiha hujjatlari va amaliy natijalarning uslubiy talablarga mosligini baholash |

---

## 5. To‘rt haftalik ish rejasi (Milestones)

| Hafta | Bosqich | Bajariladigan ishlar | Nazorat nuqtasi (Milestone) |
| :--- | :--- | :--- | :--- |
| **1-hafta** | Tahlil va loyihalash | Talablarni aniqlashtirish, 20 jadvalli PostgreSQL/Prisma DB sxemasini tuzish | Xartiya va arxitektura tasdiqlanadi |
| **2-hafta** | UI/UX va asosiy modullar | JWT login (8 rol), Dashboard, Mijozlar, Avtomobillar va Xizmatlar modullari | Asosiy ma'lumotnomalar va interfeys tayyor |
| **3-hafta** | Asosiy biznes mantiq | Buyurtmalar (8 holat), Ombor avtomatik chiqimi, Moliya/kassa, PDF/Excel hisobotlar | Barcha biznes jarayonlar integratsiyasi tayyor |
| **4-hafta** | Test va namoyish | Funksional/xavfsizlik testlari, audit log tekshiruvi, Docker/VPS deploy | Loyiha himoyaga va ishga tushirishga tayyor |

---

## 6. GitHub Issues havolalari

Loyiha vazifalarini kuzatish uchun GitHub Issues bo‘limida quyidagi vazifalar rejalashtirilgan (`mvp` va `documentation` labellari bilan):

1. `Issue #1` — JWT autentifikatsiya va 8 ta foydalanuvchi roli ruxsatlarini sozlash (`mvp`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/1
2. `Issue #2` — Mijozlar (CRM) va Avtomobillar ma'lumotlar bazasi hamda CRUD moduli (`mvp`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/2
3. `Issue #3` — Ta'mirlash buyurtmalari (8 bosqichli holat) va usta biriktirish (`mvp`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/3
4. `Issue #4` — Ehtiyot qismlar ombori va buyurtmada avtomatik kirim-chiqim (`mvp`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/4
5. `Issue #5` — Moliya/kassa moduli va PDF/Excel hisobotlar eksporti (`mvp`, `documentation`) — https://github.com/dildoraad09-creator/avtoservsloyha/issues/5
