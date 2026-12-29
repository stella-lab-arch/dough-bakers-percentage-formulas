import os
import sys
import unittest

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "src"))
from bakersPercentage import (
    calculate_pizza_dough,
    convert_yeast,
    dough_weight_from_pan,
    split_with_preferment,
)


class TestBakersPercentage(unittest.TestCase):
    def test_backward_dough_solver(self):
        res = calculate_pizza_dough(
            balls=4, ball_weight_grams=250, hydration_pct=63, salt_pct=2.8, yeast_idy_pct=0.2
        )
        self.assertEqual(res["total_dough_grams"], 1000.0)
        self.assertAlmostEqual(res["total_flour_grams"], 602.4, places=1)
        self.assertAlmostEqual(res["total_water_grams"], 379.5, places=1)
        self.assertEqual(res["yeast_grams"], 1.2)

    def test_preferment_subtraction(self):
        split = split_with_preferment(600, 390, preferment_flour_pct=20, preferment_hydration_pct=100)
        self.assertEqual(split["preferment"]["flour_grams"], 120.0)
        self.assertEqual(split["preferment"]["water_grams"], 120.0)
        self.assertEqual(split["final_mix"]["flour_grams"], 480.0)
        self.assertEqual(split["final_mix"]["water_grams"], 270.0)

    def test_yeast_conversion(self):
        self.assertEqual(convert_yeast(1.0, "idy", "ady"), 1.25)
        self.assertEqual(convert_yeast(1.0, "idy", "fresh"), 3.0)
        self.assertEqual(convert_yeast(3.0, "fresh", "idy"), 1.0)

    def test_pan_geometry(self):
        detroit = dough_weight_from_pan(
            shape="rectangular", width_inches=10, length_inches=14, thickness_grams_per_sq_in=3.7
        )
        self.assertEqual(detroit["area_sq_in"], 140.0)
        self.assertEqual(detroit["recommended_dough_grams"], 518)


if __name__ == "__main__":
    unittest.main()
