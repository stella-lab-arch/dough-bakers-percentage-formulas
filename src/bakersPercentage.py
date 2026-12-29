"""Zero-dependency Baker's Percentage & Dough Formulation Engine (MIT License).

Companion open-source math library for https://doughcalculator.io/
"""

import math
from typing import Dict

YEAST_MULTIPLIERS: Dict[str, float] = {
    "idy": 1.0,
    "ady": 1.25,
    "fresh": 3.0,
}


def calculate_pizza_dough(
    balls: int,
    ball_weight_grams: float,
    hydration_pct: float,
    salt_pct: float = 2.5,
    oil_pct: float = 0.0,
    sugar_pct: float = 0.0,
    yeast_idy_pct: float = 0.2,
    yeast_type: str = "idy",
) -> Dict[str, float]:
    """Solve total formula weights backwards from dough ball count and target weight."""
    if balls <= 0 or ball_weight_grams <= 0:
        raise ValueError("balls and ball_weight_grams must be positive")
    if yeast_type not in YEAST_MULTIPLIERS:
        raise ValueError(f"Unsupported yeast_type: {yeast_type}")

    effective_yeast_pct = yeast_idy_pct * YEAST_MULTIPLIERS[yeast_type]
    total_dough = balls * ball_weight_grams
    total_pct = 100.0 + hydration_pct + salt_pct + oil_pct + sugar_pct + effective_yeast_pct

    total_flour = (total_dough * 100.0) / total_pct
    total_water = (total_flour * hydration_pct) / 100.0

    return {
        "total_dough_grams": round(total_dough, 1),
        "total_flour_grams": round(total_flour, 1),
        "total_water_grams": round(total_water, 1),
        "salt_grams": round((total_flour * salt_pct) / 100.0, 1),
        "oil_grams": round((total_flour * oil_pct) / 100.0, 1),
        "sugar_grams": round((total_flour * sugar_pct) / 100.0, 1),
        "yeast_grams": round((total_flour * effective_yeast_pct) / 100.0, 2),
    }


def split_with_preferment(
    total_flour_grams: float,
    total_water_grams: float,
    preferment_flour_pct: float,
    preferment_hydration_pct: float = 100.0,
) -> Dict[str, Dict[str, float]]:
    """Split flour & water into preferment and final mix so true hydration stays exact."""
    if not (0.0 <= preferment_flour_pct <= 100.0):
        raise ValueError("preferment_flour_pct must be between 0 and 100")
    pref_flour = total_flour_grams * (preferment_flour_pct / 100.0)
    pref_water = pref_flour * (preferment_hydration_pct / 100.0)
    final_water = total_water_grams - pref_water
    if final_water < 0:
        raise ValueError("Preferment water exceeds total dough water")

    return {
        "preferment": {
            "flour_grams": round(pref_flour, 1),
            "water_grams": round(pref_water, 1),
            "total_grams": round(pref_flour + pref_water, 1),
        },
        "final_mix": {
            "flour_grams": round(total_flour_grams - pref_flour, 1),
            "water_grams": round(final_water, 1),
        },
    }


def convert_yeast(grams: float, from_type: str, to_type: str) -> float:
    """Convert between Instant Dry (idy), Active Dry (ady), and Fresh Cake (fresh) yeast."""
    if from_type not in YEAST_MULTIPLIERS or to_type not in YEAST_MULTIPLIERS:
        raise ValueError("Invalid yeast type; expected idy, ady, or fresh")
    idy_grams = grams / YEAST_MULTIPLIERS[from_type]
    return round(idy_grams * YEAST_MULTIPLIERS[to_type], 2)


def dough_weight_from_pan(
    shape: str = "round",
    diameter_inches: float = 0.0,
    width_inches: float = 0.0,
    length_inches: float = 0.0,
    thickness_grams_per_sq_in: float = 2.2,
) -> Dict[str, float]:
    """Estimate target dough ball weight (grams) from round or rectangular pan geometry."""
    if shape == "round":
        if diameter_inches <= 0:
            raise ValueError("diameter_inches must be positive")
        area = math.pi * (diameter_inches / 2.0) ** 2
    elif shape == "rectangular":
        if width_inches <= 0 or length_inches <= 0:
            raise ValueError("width_inches and length_inches must be positive")
        area = width_inches * length_inches
    else:
        raise ValueError("shape must be 'round' or 'rectangular'")

    return {
        "area_sq_in": round(area, 1),
        "recommended_dough_grams": round(area * thickness_grams_per_sq_in),
    }
