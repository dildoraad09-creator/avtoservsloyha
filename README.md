# Avtoservis boshqaruv tizimi (ASMS)

**Auto Service Management System (ASMS)** — avtoservis faoliyatini avtomatlashtirish, mijozlar va avtomobillar hisobini yuritish, ta'mirlash buyurtmalarini boshqarish, ehtiyot qismlar omborini nazorat qilish hamda moliyaviy operatsiyalar va xodimlar faoliyatini monitoring qilishga mo‘ljallangan veb-platforma.

🌐 **GitHub Pages (jonli demo):** https://dildoraad09-creator.github.io/avtoservsloyha/  
📄 **Texnik topshiriq:** [`avtoservsloyha.docx`](./avtoservsloyha.docx)  
📋 **Loyiha xartiyasi:** [`docs/project-charter.md`](./docs/project-charter.md)  
📊 **Gantt diagrammasi va Risk registri (4-laboratoriya):** [`docs/gantt-and-risk-register.md`](./docs/gantt-and-risk-register.md) | [`ASMS_Gantt_va_Risk_Registri.xlsx`](./docs/ASMS_Gantt_va_Risk_Registri.xlsx)  
🧪 **Code Review va CI pipeline (5-laboratoriya):** [`docs/ci-and-code-review.md`](./docs/ci-and-code-review.md) | [`PR #6`](https://github.com/dildoraad09-creator/avtoservsloyha/pull/6)

---

## 1. Maqsad

Avtoservisda mijozlar bazasi, avtomobillarning ta'mirlash tarixi, buyurtmalar jarayoni, ehtiyot qismlar ombori va kassa-moliya operatsiyalarini yagona veb-tizimga birlashtirish, daftarda yuritiladigan hisob-kitoblardagi xatolarni bartaraf etish hamda rahbariyat uchun tahliliy hisobotlar taqdim etish.

### Asosiy modullar (MVP — GitHub Pages’da ishlaydi)
- **Dashboard** — buyurtmalar soni, tushum, xarajatlar, sof foyda, kam qoldiq ogohlantirishlari.
- **Buyurtmalar (Service Orders)** — 8 bosqichli holat nazorati (`Yangi buyurtma` → `Diagnostika` → `Mijoz tasdig‘ini kutmoqda` → `Ta'mirlash jarayonida` → `Sifat nazorati` → `Tayyor` → `Mijozga topshirildi` / `Bekor qilindi`), kvitansiya chop etish.
- **Mijozlar (CRM) va Avtomobillar** — telefon orqali qidirish, qarzdorlik, davlat raqami, VIN va yurgan masofa.
- **Xizmatlar katalogi** — standart narxlar va taxminiy bajarilish vaqtlari.
- **Ombor (Warehouse)** — SKU, minimal qoldiq ogohlantirishi; buyurtmaga qo‘shilganda avtomatik ayriladi, bekor qilinganda omborga qaytariladi.
- **Xodimlar va ustalar** — bajarilgan buyurtmalar va foizli ish haqi hisobi.
- **Moliya va kassa** — naqd, karta, bank o‘tkazmasi, qisman to‘lov, qarzdorlik va xarajatlar.
- **Hisobotlar va Audit** — CSV (Excel) eksport, PDF/chop etish, JSON zaxira nusxa va amallar tarixi.

---

## 2. O‘rnatish (Installation)

Loyiha **HTML5, CSS3, JavaScript (`localStorage`)** asosida qurilgan bo‘lib, hech qanday server o‘rnatmasdan **GitHub Pages**’da va lokal brauzerda to‘g‘ridan-to‘g‘ri ishlaydi.

```bash
# 1. Repozitoriyni klonlash
git clone https://github.com/dildoraad09-creator/avtoservsloyha.git

# 2. Loyiha papkasiga kirish
cd avtoservsloyha

# 3. Ishga tushirish
# index.html faylini brauzerda oching yoki GitHub Pages orqali foydalaning
```

---

## 3. Foydalanish (Usage)

1. Kirish sahifasida 8 ta demo roldan birini tanlang (barcha demo akkauntlar uchun parol: `123456`):
   - `admin@asms.uz` — Super Admin
   - `direktor@asms.uz` — Direktor
   - `manager@asms.uz` — Menejer
   - `usta@asms.uz` — Usta
   - `ombor@asms.uz` — Omborchi
   - `kassir@asms.uz` — Kassir
   - `buxgalter@asms.uz` — Buxgalter
   - `admin2@asms.uz` — Administrator
2. **Yangi buyurtma** tugmasi orqali mijoz, avtomobil, usta, xizmatlar va ehtiyot qismlarni tanlab buyurtma yarating (ombor qoldig‘i avtomatik yangilanadi).
3. **Buyurtmalar** bo‘limidan holatni o‘zgartiring, kvitansiyani ko‘ring va **To‘lov** tugmasi orqali kassa kirimini rasmiylashtiring.
4. **Hisobotlar** bo‘limidan jadvallarni CSV (Excel), PDF yoki JSON formatida yuklab oling.

---

## 4. Jamoa (Team)

| F.I.Sh. | Rol | Mas'uliyat |
| :--- | :--- | :--- |
| **Ergashova Dildora** | Loyiha muallifi / Dasturchi | Texnik topshiriq, loyiha xartiyasi, HTML/CSS/JS veb-ilova va hujjatlashtirish |
