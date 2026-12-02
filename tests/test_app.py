"""ASMS validatsiya va hisob-kitob funksiyalari uchun pytest unit-testlari."""

import pytest

from app import (
    calc_order_total,
    is_low_stock,
    valid_grade,
    valid_order_status,
    valid_plate,
)


def test_valid_grade_boundaries():
    assert valid_grade(0) is True
    assert valid_grade(100) is True
    assert valid_grade(85) is True


def test_valid_grade_out_of_range():
    assert valid_grade(-1) is False
    assert valid_grade(101) is False


def test_valid_grade_rejects_bool_and_string():
    assert valid_grade(True) is False
    assert valid_grade(False) is False
    assert valid_grade("90") is False
    assert valid_grade(85.5) is False
    assert valid_grade(None) is False


def test_calc_order_total_with_discount_and_partial_payment():
    result = calc_order_total(
        service_prices=[120000, 150000],
        parts=[{"price": 420000, "qty": 1}, {"price": 75000, "qty": 2}],
        discount=40000,
        paid=500000,
    )
    assert result == {
        "services_sum": 270000,
        "parts_sum": 570000,
        "total": 800000,
        "debt": 300000,
    }


def test_calc_order_total_negative_values_raise():
    with pytest.raises(ValueError):
        calc_order_total([100000], [], discount=-5000)
    with pytest.raises(ValueError):
        calc_order_total([100000], [{"price": 50000, "qty": -1}])


def test_calc_order_total_over_discount_and_overpayment():
    over_discount = calc_order_total([100000], [], discount=150000, paid=0)
    assert over_discount["total"] == 0
    assert over_discount["debt"] == 0

    over_paid = calc_order_total([100000], [], discount=0, paid=150000)
    assert over_paid["total"] == 100000
    assert over_paid["debt"] == 0


def test_is_low_stock():
    assert is_low_stock(4, 6) is True
    assert is_low_stock(5, 5) is True
    assert is_low_stock(18, 5) is False
    with pytest.raises(ValueError):
        is_low_stock(-1, 5)


def test_valid_plate():
    assert valid_plate("01 A 777 AA") is True
    assert valid_plate("10 t 321 da") is True
    assert valid_plate("01 777 AAA") is False
    assert valid_plate(12345) is False


def test_valid_order_status():
    assert valid_order_status("Diagnostika") is True
    assert valid_order_status("Mijozga topshirildi") is True
    assert valid_order_status("Noma'lum holat") is False
