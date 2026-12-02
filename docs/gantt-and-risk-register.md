# 4-Laboratoriya ishi: Gantt diagrammasi va Risk registri (ASMS)

**Loyiha:** Avtoservis boshqaruv tizimi (Auto Service Management System – ASMS)  
**Repozitoriy:** https://github.com/dildoraad09-creator/avtoservsloyha  
**Jonli demo (GitHub Pages):** https://dildoraad09-creator.github.io/avtoservsloyha/  
**Loyiha xartiyasi:** [`docs/project-charter.md`](./project-charter.md)  
**Excel ish kitobi:** [`docs/ASMS_Gantt_va_Risk_Registri.xlsx`](./ASMS_Gantt_va_Risk_Registri.xlsx)  
**Muallif / Talaba:** Ergashova Dildora (233-guruh)  
**Sana:** 02.12.2026  

---

## 1. Loyiha WBS (Work Breakdown Structure) va Gantt jadvali

Loyiha 4 haftalik (20 ish kuni: `26.11.2026` – `23.12.2026`) MVP reja asosida 12 ta vazifa va 4 ta nazorat nuqtasiga (Milestone) ajratilgan. Tuzilma amaliyot shartlariga (`talablar 3 kun`, `UI 5 kun`, `backend/JS mantiq 8 kun`, `integratsiya 4 kun`, `test 5 kun`) hamda GitHub Issues (`#1`–`#5`) bilan to‘liq bog‘langan.

| WBS | Vazifa / Milestone | Modul / GitHub Issue | Mas'ul | Boshl. | Tugash | Davom. | Bog‘liqlik | Kritik yo‘l |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **1.1** | Texnik topshiriq va talablar tahlili | `avtoservsloyha.docx` | Ergashova D. (Tahlilchi) | 26.11.2026 | 27.11.2026 | 2 kun | — | **Ha** |
| **1.2** | Loyiha xartiyasi va GitHub repo sozlash | `docs/project-charter.md`, `.gitignore` | Ergashova D. (PM) | 30.11.2026 | 30.11.2026 | 1 kun | 1.1 (FS) | **Ha** |
| **M1** | **Milestone 1: Talablar va Xartiya tasdiqlandi** | GitHub Repo + Charter | Ergashova D. | 30.11.2026 | 30.11.2026 | 0 kun | 1.2 (FS) | **Ha** |
| **2.1** | Login (8 rol) va Dashboard/Sidebar UI | `index.html`, `style.css` (`Issue #1`) | Ergashova D. (UI/UX) | 01.12.2026 | 02.12.2026 | 2 kun | 1.2 (FS) | Yo‘q |
| **2.2** | Buyurtma, CRM, Ombor, Moliya sahifalari UI | `index.html`, `style.css` (`Issue #2–#5`) | Ergashova D. (UI/UX) | 03.12.2026 | 07.12.2026 | 3 kun | 2.1 (FS) | Yo‘q |
| **M2** | **Milestone 2: ASMS interfeysi (UI) tayyor** | 10 ta bo‘lim maketi | Ergashova D. | 07.12.2026 | 07.12.2026 | 0 kun | 2.2 (FS) | Yo‘q |
| **3.1** | State (`localStorage`), CRUD va 8 rol RBAC | `script.js` (`Issue #1`, `#2`) | Ergashova D. (JS/Backend) | 01.12.2026 | 04.12.2026 | 3 kun | 1.2 (FS) | **Ha** |
| **3.2** | Buyurtma (8 holat) va Ombor avto-chiqim mantiqi | `script.js` (`Issue #3`, `#4`) | Ergashova D. (JS/Backend) | 07.12.2026 | 09.12.2026 | 3 kun | 3.1 (FS) | **Ha** |
| **3.3** | Moliya/Kassa, ish haqi va CSV/PDF eksport | `script.js` (`Issue #5`) | Ergashova D. (JS/Backend) | 10.12.2026 | 11.12.2026 | 2 kun | 3.2 (FS) | **Ha** |
| **4.1** | Modullar integratsiyasi, Audit jurnali, JSON zaxira | `script.js` + UI bog‘lash | Ergashova D. (Full-stack) | 14.12.2026 | 15.12.2026 | 2 kun | 2.2 (FS), 3.3 (FS) | **Ha** |
| **4.2** | GitHub Pages (`.nojekyll`) va hujjatlar integratsiyasi | `README.md`, `.nojekyll`, Pages | Ergashova D. (DevOps) | 16.12.2026 | 17.12.2026 | 2 kun | 4.1 (FS) | **Ha** |
| **M3** | **Milestone 3: MVP funksional integratsiyasi tayyor** | GitHub Pages Demo | Ergashova D. | 17.12.2026 | 17.12.2026 | 0 kun | 4.2 (FS) | **Ha** |
| **5.1** | 8 rol va biznes-oqim funksional testlash | `Issues #1–#5` tekshiruvi | Ergashova D. (QA) | 18.12.2026 | 21.12.2026 | 2 kun | 4.2 (FS) | **Ha** |
| **5.2** | Mobil moslashuv (Responsive) va xatolarni tuzatish | `style.css`, `script.js` | Ergashova D. (QA/UI) | 22.12.2026 | 23.12.2026 | 2 kun | 5.1 (FS) | **Ha** |
| **5.3** | Yakuniy yakunlash, hisobotlar va himoyaga tayyorlash | L1–L4 hisobot, GitHub | Ergashova D. (PM) | 24.12.2026 | 24.12.2026 | 1 kun | 5.2 (FS) | **Ha** |
| **M4** | **Milestone 4: Deadline — ASMS MVP himoyaga tayyor** | GitHub Pages | Ergashova D. | 23.12.2026 | 23.12.2026 | 0 kun | 5.3 (FS) | **Ha** |

> Eslatma: WBS `5.1–5.3` ish kunlari K16–K20: K16 (`17.12`), K17 (`18.12`), K18 (`21.12`), K19 (`22.12`), K20 (`23.12.2026`). (Aniq ish kunlari taqvimi quyida).

Aniq ish kunlari bo‘yicha taqsimot (K1 = `26.11.2026`, shanba/yakshanba dam olish kunlari):
- `1.1`: K1–K2 (`26.11`–`27.11`), `1.2` + `M1`: K3 (`30.11`)
- `2.1`: K4–K5 (`01.12`–`02.12`), `2.2` + `M2`: K6–K8 (`03.12`–`07.12`)
- `3.1`: K4–K6 (`01.12`–`03.12`), `3.2`: K7–K9 (`04.12`–`08.12`), `3.3`: K10–K11 (`09.12`–`10.12`)
- `4.1`: K12–K13 (`11.12`–`14.12`), `4.2` + `M3`: K14–K15 (`15.12`–`16.12`)
- `5.1`: K16–K17 (`17.12`–`18.12`), `5.2`: K18–K19 (`21.12`–`22.12`), `5.3` + `M4`: K20 (`23.12.2026`)

![Asosiy Gantt diagrammasi](./images/gantt_asosiy.png)

### Kritik yo‘l (Critical Path)
`1.1 (2k) → 1.2 (1k) → 3.1 (3k) → 3.2 (3k) → 3.3 (2k) → 4.1 (2k) → 4.2 (2k) → 5.1 (2k) → 5.2 (2k) → 5.3 (1k)` = **20 ish kuni (4 hafta)**.  
UI tarmog‘i (`2.1` + `2.2` = 5 kun) K8 da tugaydi va `4.1` boshlanadigan K12 gacha **3 kunlik zaxira vaqti (Float = 3 kun)**ga ega.

---

## 2. Risk registri (P × I bo‘yicha saralangan)

| ID | Xatar tavsifi | P | I | R = P×I | Daraja | Egasi | Oldini olish / Javob rejasi | Trigger | Status |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **R-01** | Asosiy JS/Backend mantiqi (buyurtma 8 holati + ombor avto-chiqimi) kechikishi | 4 | 5 | **20** | Kritik | Ergashova D. | Modullarni bo‘lib kunlik commit; UI buferidan (3k) va parallel testdan foydalanish | 5-kunda `Issue #3` mantiqi tayyor bo‘lmasa | Ochiq / Nazoratda |
| **R-02** | Brauzer `localStorage` xotirasi tozalanishi natijasida ma’lumot yo‘qolishi | 4 | 4 | **16** | Yuqori | Ergashova D. | `createDefaultState()` va JSON eksport/import zaxira funksiyasi | Test paytida buyurtma ma’lumotlari yo‘qolsa | Yumshatildi (JSON backup) |
| **R-03** | Talablar kengayishi (Scope creep: Telegram bot, Click/Payme, server) | 3 | 5 | **15** | Yuqori | Ergashova D. | `docs/project-charter.md` da Out-of-Scope chegarasi; Sprint 2 ga o‘tkazish | Yangi talablar 20 kunlik muddatni oshirsa | Nazoratda |
| **R-04** | 8 ta rol ruxsatlari (RBAC) kesishishida xatolik | 3 | 4 | **12** | O‘rta-Yuqori | Ergashova D. | `DEMO_USERS[].tabs` matritsasini markazlashtirish va rollarni testlash | Usta/Kassir ruxsatsiz bo‘limni ko‘rsa | Monitoring |
| **R-05** | Qisman to‘lov, chegirma va qarzdorlik hisobida nomuvofiqlik | 3 | 4 | **12** | O‘rta-Yuqori | Ergashova D. | `calcOrderTotals()` yagona funksiyasidan foydalanish | Kassa kirimi buyurtma qoldig‘iga teng bo‘lmasa | Monitoring |
| **R-06** | GitHub Pages deploy yoki `.nojekyll` / nisbiy yo‘l xatosi | 2 | 4 | **8** | O‘rta | Ergashova D. | Nisbiy yo‘llar va `.nojekyll` faylini saqlash | `github.io` da 404 yoki CSS yuklanmasa | Yopildi |
| **R-07** | Mobil/planshet ekranlarida katta jadvallar buzilishi | 3 | 2 | **6** | O‘rta | Ergashova D. | `style.css` da `@media` so‘rovlar va gorizontal scroll | 375px ekranda jadval chiqib ketsa | Nazoratda |
| **R-08** | CSV/PDF eksportda shrift (UTF-8) yoki chop etish formati xatosi | 2 | 3 | **6** | O‘rta | Ergashova D. | CSV da UTF-8 BOM (`\uFEFF`) va `@media print` qoidalari | Excel’da o‘zbekcha belgilar buzilsa | Monitoring |

![Risk matritsasi](./images/risk_matritsa.png)

---

## 3. Kechikish ssenariysi: “Backend / JS mantiq 3 kun kechikdi”

`3.2` (Buyurtma 8 holati va Ombor avto-chiqimi) kritik yo‘lda turgani sababli **3 kunlik kechikish** (`3 kun → 6 kun`) quyidagi o‘zgarishlarga olib keladi:
- `3.3`, `4.1`, `4.2`, `5.1`, `5.2`, `5.3` vazifalari va `M3`, `M4` nazorat nuqtalari **+3 ish kuniga** siljiydi (`23.12.2026 → 28.12.2026`).
- `R-01` riski **“Faollashdi (Triggered)”** holatiga o‘tadi (`P=5, I=5, R=25`) va favqulodda javob rejasi (test va integratsiyani qisman parallel olib borish — *fast-tracking*) ishga tushiriladi.

![3 kunlik kechikish Gantt diagrammasi](./images/gantt_kechikish_3kun.png)
