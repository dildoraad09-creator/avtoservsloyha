# 5-Laboratoriya ishi: GitHub’da Code Review va GitHub Actions CI (ASMS)

**Loyiha:** Avtoservis boshqaruv tizimi (Auto Service Management System – ASMS)  
**Repozitoriy:** https://github.com/dildoraad09-creator/avtoservsloyha  
**Jonli demo (GitHub Pages):** https://dildoraad09-creator.github.io/avtoservsloyha/  
**Pull Request #6 (Merged):** https://github.com/dildoraad09-creator/avtoservsloyha/pull/6  
**Talaba:** Ergashova Dildora (233-guruh)  
**Sana:** 02.12.2026

---

## 1. Maqsad va vositalar

- **Maqsad:** ASMS loyihasida kod sifatini Code Review orqali tekshirish va har bir `push` / `pull_request` uchun GitHub Actions yordamida avtomatik `pytest` testlarini ishga tushirish.
- **Vositalar:** GitHub, Git, Python 3.12 (CI) / 3.14 (lokal), `pytest`, GitHub Actions, PowerShell.

---

## 2. Yaratilgan fayllar va CI pipeline

| Fayl | Vazifasi |
| :--- | :--- |
| [`app.py`](../app.py) | ASMS uchun 5 ta validatsiya va hisob-kitob funksiyasi (`valid_grade`, `calc_order_total`, `is_low_stock`, `valid_plate`, `valid_order_status`) |
| [`tests/test_app.py`](../tests/test_app.py) | 9 ta `pytest` unit-testi (chegara qiymatlar, `bool`/`float`/`None`/`str` rad etilishi, manfiy qiymatlar, chegirma/to‘lov chegaralari) |
| [`requirements-dev.txt`](../requirements-dev.txt) | Test muhiti bog‘liqligi (`pytest>=8.0.0`) |
| [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) | `push` (`main`, `feature/**`) va `pull_request` (`main`) hodisalarida avtomatik `Python CI` workflow |
| [`.github/pull_request_template.md`](../.github/pull_request_template.md) | PR uchun 5 bandli Code Review tekshiruv checklisti |

---

## 3. Ataylab xato, Failed CI tahlili va Code Review jarayoni

1. `feature/grade-validation` shoxida dastlabki commit (`0fbe61f`) da `valid_grade` funksiyasida `not isinstance(..., bool)` tekshiruvi ataylab qoldirildi.
2. Natijada quyidagi CI runlar **yiqildi (`failure`)**:
   - Push run #1: https://github.com/dildoraad09-creator/avtoservsloyha/actions/runs/46912968213
   - PR #6 run #2: https://github.com/dildoraad09-creator/avtoservsloyha/actions/runs/46931432232
   - **Sababi:** Python’da `bool` turi `int` sinfining vorisi (`issubclass(bool, int) == True`) bo‘lgani uchun `isinstance(True, int)` `True` qaytaradi va `0 <= 1 <= 100` sharti o‘tib, `test_valid_grade_rejects_bool_and_string` testida `assert valid_grade(True) is False` yiqilgan.
3. **PR #6 da qoldirilgan 3 ta inline Code Review izohi** (`#pullrequestreview-6155386719`):
   - **Input tekshiruvi:** [`app.py` #L23](https://github.com/dildoraad09-creator/avtoservsloyha/pull/6#discussion_r4773134748) — `not isinstance(grade, bool)` hamda `calc_order_total` da `part["price"] < 0` / `part["qty"] < 0` tekshiruvini qo‘shish.
   - **Nomlash:** [`app.py` #L19](https://github.com/dildoraad09-creator/avtoservsloyha/pull/6#discussion_r4773155352) — `x` parametrini `grade` deb nomlash.
   - **Test qamrovi:** [`tests/test_app.py` #L14](https://github.com/dildoraad09-creator/avtoservsloyha/pull/6#discussion_r4773191143) — `valid_grade(85.5)` (`float`), `discount > subtotal` (`total == 0`) va `paid > total` (`debt == 0`) uchun qo‘shimcha unit-testlar qo‘shish.

---

## 4. Tuzatish, Yashil CI va Merge natijasi

- Tuzatish commit (`c75fe0e`) push qilingach, lokal `pytest -v` da **9/9** test (`0.07s`) va GitHub Actions `Python CI` run #3 (**`success`**) muvaffaqiyatli yakunlandi:
  - **Yashil CI run #3:** https://github.com/dildoraad09-creator/avtoservsloyha/actions/runs/46931696831
- Barcha 3 ta review suhbati **Resolved** qilindi, checklist belgilandi va **PR #6** `main` shoxiga **merge** qilindi:
  - **Merge commit:** https://github.com/dildoraad09-creator/avtoservsloyha/commit/7330dc7477b2d99e7446047d4efe4f2a9131a92c
