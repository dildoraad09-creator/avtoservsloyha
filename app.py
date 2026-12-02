"""ASMS (Avtoservis boshqaruv tizimi) uchun validatsiya va hisob-kitob moduli."""

import re

ORDER_STATUSES = (
    "Yangi buyurtma",
    "Diagnostika",
    "Mijoz tasdig‘ini kutmoqda",
    "Ta'mirlash jarayonida",
    "Sifat nazorati",
    "Tayyor",
    "Mijozga topshirildi",
    "Bekor qilindi",
)

PLATE_PATTERN = re.compile(r"^\d{2}\s+[A-Z]\s+\d{3}\s+[A-Z]{2}$")


def valid_grade(grade):
    """Usta yoki xizmat sifat bahosini (0..100 butun son) tekshiradi."""
    return isinstance(grade, int) and not isinstance(grade, bool) and 0 <= grade <= 100


def calc_order_total(service_prices, parts, discount=0, paid=0):
    """ASMS buyurtmasi bo'yicha xizmatlar, ehtiyot qismlar, yakuniy summa va qarzdorlikni hisoblaydi."""
    if discount < 0 or paid < 0:
        raise ValueError("Chegirma va to'lov manfiy bo'lishi mumkin emas")
    if any(price < 0 for price in service_prices):
        raise ValueError("Xizmat narxi manfiy bo'lishi mumkin emas")
    if any(part["price"] < 0 or part["qty"] < 0 for part in parts):
        raise ValueError("Ehtiyot qism narxi va miqdori manfiy bo'lishi mumkin emas")

    services_sum = sum(service_prices)
    parts_sum = sum(part["price"] * part["qty"] for part in parts)
    subtotal = services_sum + parts_sum
    total = max(0, subtotal - discount)
    debt = max(0, total - paid)
    return {
        "services_sum": services_sum,
        "parts_sum": parts_sum,
        "total": total,
        "debt": debt,
    }


def is_low_stock(qty, min_qty):
    """Ombordagi ehtiyot qism qoldig'i minimal chegaraga yetganini aniqlaydi."""
    if qty < 0 or min_qty < 0:
        raise ValueError("Ombor miqdori manfiy bo'lishi mumkin emas")
    return qty <= min_qty


def valid_plate(plate):
    """O'zbekiston avtomobil davlat raqami formatini tekshiradi (masalan: '01 A 777 AA')."""
    if not isinstance(plate, str):
        return False
    return bool(PLATE_PATTERN.match(plate.strip().upper()))


def valid_order_status(status):
    """Buyurtma holati ASMS tizimidagi 8 ta ruxsat etilgan holatdan biri ekanini tekshiradi."""
    return isinstance(status, str) and status in ORDER_STATUSES
