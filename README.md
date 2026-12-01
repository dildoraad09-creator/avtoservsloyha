# Avtoservis boshqaruv tizimi (ASMS)

**Auto Service Management System (ASMS)** — avtoservis faoliyatini avtomatlashtirish, mijozlar va avtomobillar hisobini yuritish, ta'mirlash buyurtmalarini boshqarish, ehtiyot qismlar omborini nazorat qilish hamda moliyaviy operatsiyalar va xodimlar faoliyatini monitoring qilishga mo‘ljallangan veb-platforma loyihasi.

---

## 1. Maqsad

Avtoservisda mijozlar bazasi, avtomobillarning ta'mirlash tarixi, buyurtmalar jarayoni, ehtiyot qismlar ombori va kassa-moliya operatsiyalarini yagona tizimga birlashtirish, qo‘lda yuritiladigan hisob-kitoblardagi xatolarni bartaraf etish hamda rahbariyat uchun real vaqt rejimida tahliliy hisobotlar taqdim etish.

### Asosiy modullar
- **Dashboard** — bugungi buyurtmalar, tushum, xarajatlar, sof foyda, ombor qoldig‘i va ustalar samaradorligi.
- **Mijozlarni boshqarish (CRM)** — mijozlar bazasi, telefon orqali qidirish, qarzdorlik va xizmat tarixi.
- **Avtomobillar boshqaruvi** — davlat raqami, VIN, yurgan masofa va texnik xizmat tarixi.
- **Buyurtmalar (Service Orders)** — 8 bosqichli holat nazorati (`Yangi buyurtma` → `Diagnostika` → ... → `Mijozga topshirildi`), usta biriktirish va kalkulyatsiya.
- **Xizmatlar katalogi** — dvigatel, moy almashtirish, diagnostika, xodovoy, tormoz, elektr va boshqa xizmatlar.
- **Ombor (Warehouse)** — kirim/chiqim, SKU, minimal qoldiq ogohlantirishi, buyurtma asosida avtomatik hisobdan chiqarish.
- **Xodimlar va ustalar** — lavozimlar, bajarilgan ishlar va ish haqi hisobi.
- **Moliya va kassa** — naqd, karta va bank o‘tkazmalari, qisman to‘lov, qarzdorlik, foyda va zarar hisoboti.
- **Hisobotlar va bildirishnomalar** — PDF/Excel eksport, Telegram bot/SMS integratsiya imkoniyati.

### Foydalanuvchi rollari
`Super Admin`, `Direktor`, `Administrator`, `Menejer`, `Usta`, `Omborchi`, `Kassir`, `Buxgalter`.

---

## 2. O‘rnatish (Installation)

Tavsiya etilgan texnologiyalar: **React.js / Next.js**, **Tailwind CSS**, **Node.js / NestJS**, **PostgreSQL**, **Prisma ORM**, **Docker**.

```bash
# 1. Repozitoriyni klonlash
git clone https://github.com/dildoraad09-creator/avtoservsloyha.git

# 2. Loyiha papkasiga kirish
cd avtoservsloyha

# 3. Muhit o'zgaruvchilarini sozlash (loyiha kodlari qo'shilgach)
cp .env.example .env

# 4. Bog'liqliklarni o'rnatish va ishga tushirish
npm install
npx prisma migrate dev
npm run dev
```

---

## 3. Foydalanish (Usage)

1. Tizimga tegishli rol (`Super Admin`, `Administrator`, `Menejer`, `Usta`, `Omborchi`, `Kassir`, `Buxgalter`, `Direktor`) login-paroli orqali kiriladi (JWT autentifikatsiya).
2. **Mijoz va avtomobil ro‘yxatga olinadi:** mijoz F.I.Sh., telefon raqami va avtomobilning davlat raqami, markasi, modeli, VIN va yurgan masofasi kiritiladi.
3. **Yangi buyurtma ochiladi:** murojaat sababi, aniqlangan nosozliklar, kerakli xizmatlar, ehtiyot qismlar va mas'ul usta biriktiriladi.
4. **Ta'mirlash va ombor:** sarflangan ehtiyot qismlar ombordan avtomatik ayriladi, buyurtma holati sifat nazorati va tayyor bosqichiga o‘tkaziladi.
5. **To‘lov va hisobot:** kassir to‘lovni qabul qiladi, avtomobil mijozga topshiriladi va barcha operatsiyalar bo‘yicha PDF/Excel hisobot shakllantiriladi.

---

## 4. Jamoa (Team)

| F.I.Sh. | Rol | Mas'uliyat |
| :--- | :--- | :--- |
| **Ergashova Dildora** | Loyiha muallifi / Dasturchi | Texnik topshiriq, loyiha xartiyasi, arxitektura, frontend/backend va hujjatlashtirish |

---

## Hujjatlar
- [Texnik topshiriq (`avtoservsloyha.docx`)](./avtoservsloyha.docx)
- [Loyiha xartiyasi (`docs/project-charter.md`)](./docs/project-charter.md)
