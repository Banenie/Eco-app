import random
from .units import (
    TREES_PER_TON,
    WATER_LITERS_PER_TON,
    ENERGY_KWH_PER_TON,
    LITERS_PER_BOTTLE,
    LITERS_PER_BATHTUB,
    LITERS_PER_POOL,
)

KWH_PER_BULB_DAY = 0.12
KWH_PER_FRIDGE_DAY = 1.5
KWH_PER_PHONE_CHARGE = 0.012
KWH_PER_LAPTOP_DAY = 0.5
KWH_PER_TV_DAY = 0.3
KG_CO2_PER_KWH = 0.4
CO2_PER_CAR_KM = 0.12
CO2_PER_TREE_YEAR = 21


def _comparisons(kg: float) -> list[tuple[str, int, str]]:
    """Возвращает список (id, min_kg, text) для данного total_kg."""
    tons = kg / 1000
    trees = tons * TREES_PER_TON
    liters = tons * WATER_LITERS_PER_TON
    kwh = tons * ENERGY_KWH_PER_TON
    co2 = kwh * KG_CO2_PER_KWH

    return [
        ("trees", 1, f"Ты спас {trees:.1f} деревьев"),
        ("trees-football", 100, f"Ты сохранил {trees / 500:.2f} футбольных полей леса"),
        ("birds", 1, f"Ты дал дом {round(trees * 35)} птицам"),
        ("insects", 1, f"Ты приютил {round(trees * 500)} насекомых"),
        ("water-bottles", 1, f"Ты сэкономил {round(liters / LITERS_PER_BOTTLE)} 2-ух литровых бутылок воды"),
        ("water-bathtubs", 10, f"Ты сэкономил {round(liters / LITERS_PER_BATHTUB)} ванн воды"),
        ("water-pools", 100, f"Ты сэкономил {liters / LITERS_PER_POOL:.2f} олимпийских бассейнов воды"),
        ("energy-bulb-days", 1, f"Ты сэкономил {round(kwh / KWH_PER_BULB_DAY)} дней работы лампочки"),
        ("energy-phone", 1, f"Ты сэкономил {round(kwh / KWH_PER_PHONE_CHARGE)} зарядок телефона"),
        ("energy-tv", 1, f"Ты сэкономил {round(kwh / KWH_PER_TV_DAY)} дней работы телевизора"),
        ("co2-car", 1, f"Ты сэкономил {co2:.1f} кг CO₂ - это {round(co2 / CO2_PER_CAR_KM)} км езды на машине"),
        ("co2-trees", 1, f"Ты сэкономил {co2:.1f} кг CO₂ - столько дерево поглощает за {co2 / CO2_PER_TREE_YEAR:.1f} лет"),
    ]


def get_random_comparison(total_kg: float) -> dict | None:
    available = [(cid, text) for cid, min_kg, text in _comparisons(total_kg) if total_kg >= min_kg]
    if not available:
        return None
    cid, text = random.choice(available)
    return {"id": cid, "text": text}