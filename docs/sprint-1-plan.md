# ASMS — Sprint 1 va Backlog Rejasi (L3)

**Loyiha:** Avtoservis boshqaruv tizimi (Auto Service Management System — ASMS)  
**Jira Loyiha kaliti:** `ASMS` (Scrum loyiha)  
**Muallif:** Ergashova Dildora (233-guruh)  
**Repozitoriy:** https://github.com/dildoraad09-creator/avtoservsloyha  
**Jonli demo:** https://dildoraad09-creator.github.io/avtoservsloyha/

---

## 1. Product Backlog (8 ta Issue)

| Key | Issue nomi | Turi | Prioritet | Story Points | Sprint / Holat |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `ASMS-1` | Kirish sahifasi, email/parol validatsiyasi va 8 ta demo rol ruxsatlari | Story | Highest | 5 | Sprint 1 (`In Review`) |
| `ASMS-2` | Dashboard statistikasi va kam qoldiq ogohlantirishlari | Story | High | 3 | Sprint 1 (`In Progress`) |
| `ASMS-3` | Mijozlar (CRM) va Avtomobillar bazasi (VIN, davlat raqami, tarix) | Story | Highest | 5 | Sprint 1 (`To Do`) |
| `ASMS-4` | Ta'mirlash buyurtmalari (8 bosqichli holat) va kvitansiya chop etish | Story | Highest | 8 | Sprint 1 (`To Do`) |
| `ASMS-5` | Ehtiyot qismlar ombori va buyurtmada avtomatik kirim-chiqim | Story | High | 5 | Product Backlog |
| `ASMS-6` | Xizmatlar katalogi va ustalar foizli ish haqi hisobi | Story | Medium | 3 | Product Backlog |
| `ASMS-7` | Moliya/kassa (naqd, karta, o‘tkazma, qarzdorlik) bo‘limi | Story | High | 5 | Product Backlog |
| `ASMS-8` | CSV/PDF hisobotlar eksporti, JSON zaxira nusxa va Audit jurnali | Task | Medium | 3 | Product Backlog |

---

## 2. Sprint 1 Rejasi

- **Sprint nomi:** `ASMS Sprint 1`
- **Davomiyligi:** 2 hafta (`02.12.2026 – 16.12.2026`)
- **Tanlangan Issue'lar:** `ASMS-1` (5 SP), `ASMS-2` (3 SP), `ASMS-3` (5 SP), `ASMS-4` (8 SP) — jami **21 Story Points**
- **Sprint Goal:** *"Avtoservis xodimlari tizimga xavfsiz kirib, mijoz va avtomobillarni ro‘yxatga olish hamda ta'mirlash buyurtmalarini yaratish imkoniyatiga ega bo‘lishi."*

### Kutilgan 3 ta natija
1. 8 ta rol (`Super Admin`, `Direktor`, `Menejer`, `Usta`, `Omborchi`, `Kassir`, `Buxgalter`, `Administrator`) email/parol validatsiyasi va parolni ko‘rsatish funksiyasi bilan tizimga xatosiz kiradi.
2. Mijoz va avtomobil ma'lumotlari (telefon, davlat raqami, VIN, yurgan masofa) saqlanadi va tezkor qidiriladi.
3. Ta'mirlash buyurtmalari 8 bosqichli holat bo‘yicha boshqariladi va Dashboard ko‘rsatkichlari real vaqtda yangilanadi.

### Sprintga issue tanlash asoslanishi
Birinchi sprintga loyihaning asosiy o‘zagini tashkil etuvchi `ASMS-1` (autentifikatsiya va rollar), `ASMS-3` (mijoz va avtomobil bazasi) hamda `ASMS-4` (buyurtmalar oqimi) kiritildi, chunki ombor (`ASMS-5`), moliya (`ASMS-7`) va hisobotlar (`ASMS-8`) modullari bevosita mijoz-avtomobil-buyurtma zanjiriga bog‘liq. `ASMS-2` (Dashboard) esa tizimning umumiy holatini darhol ko‘rsatib turish uchun tanlandi. Jami `21 SP` hajm 2 haftalik sprint sig‘imiga mos keladi.

---

## 3. Git Branch va Pull Request Jarayoni (`ASMS-1`)

- **Branch:** `feature/login`
- **Commit 1:** `ASMS-1: add email and password validation on login`
- **Commit 2:** `ASMS-1: add password toggle UI and Sprint 1 plan`
- **Conflict amaliyoti:** `main` branchdagi sarlavha yangilanishi bilan `index.html` da yuzaga kelgan merge conflict hal qilindi.
- **PR maqsadi:** `feature/login` → `main` (Jira `ASMS-1` bilan bog‘langan).
