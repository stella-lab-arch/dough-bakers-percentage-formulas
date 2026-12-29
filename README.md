# Baker's Percentage & Pizza Dough Formulas (MIT License)

Zero-dependency JavaScript & Python math library plus structured JSON/CSV presets for scaling pizza and artisan bread dough by **Baker's Percentage**, subtracting **sourdough starter / poolish / biga** hydration accurately, converting **pan geometry** to dough weight, and scaling **yeast types** to 0.01 g precision.

Built as the open-source reference formula pack alongside **[Dough Calculator (`doughcalculator.io`)](https://doughcalculator.io/)**.

---

## Included Tools & Datasets

- `src/bakersPercentage.js` & `src/bakersPercentage.py` — Pure functions for:
  - `calculatePizzaDough` (solves backward from dough ball count & target grams)
  - `splitWithPreferment` (subtracts poolish / biga / 100%-hydration levain flour & water so true dough hydration never drifts)
  - `convertYeast` (Instant Dry `1.0x`, Active Dry `1.25x`, Fresh Cake `3.0x`)
  - `doughWeightFromPan` (round 6–18 in & rectangular Detroit pan surface-area scaling)
- `data/pizza-styles.json` & `data/pizza-styles.csv` — Verified Baker's Percentage presets for Neapolitan, NY Style 48h Cold Ferment, Detroit Pan, Sourdough Levain, and Semolina Crisp doughs.
- `data/yeast-conversion.json` — Cold-ferment (39 °F / 4 °C) 24h / 48h / 72h yeast dosing curves and flour cup-to-gram benchmarks.
- `tests/test_formulas.mjs` & `tests/test_formulas.py` — Automated unit tests for both JS and Python implementations.

## Interactive Browser Calculators

Need a visual, zero-login workbench in the kitchen? Every formula in this repo runs live in the browser at **[doughcalculator.io](https://doughcalculator.io/)**:

- **[Main Dough Calculator](https://doughcalculator.io/)** & **[Pizza Dough Calculator](https://doughcalculator.io/pizza-dough-calculator)**
- **[Dough Hydration Calculator](https://doughcalculator.io/dough-hydration-calculator)** (with starter/preferment deduction)
- **[Sourdough Pizza Dough Calculator](https://doughcalculator.io/sourdough-calculator)**
- **[Detroit Style Pizza Dough Calculator](https://doughcalculator.io/detroit-style-pizza-dough)**
- **[Dough Ball Weight Chart](https://doughcalculator.io/dough-ball-weight)** & **[Baker's Percentage Guide](https://doughcalculator.io/bakers-percentage)**
- **[Poolish & Biga Preferments](https://doughcalculator.io/poolish)** & **[Yeast Conversion Table](https://doughcalculator.io/yeast-conversion)**

## Quick Usage

### JavaScript (Node 18+)

```js
import { calculatePizzaDough, splitWithPreferment } from "./src/bakersPercentage.js";

const batch = calculatePizzaDough({
  balls: 4,
  ballWeightGrams: 250,
  hydrationPct: 63,
  saltPct: 2.8,
  yeastIdyPct: 0.2,
});
console.log(batch);
// { totalDoughGrams: 1000, totalFlourGrams: 602.4, totalWaterGrams: 379.5, saltGrams: 15.1, ... }
```

### Run Tests

```bash
node tests/test_formulas.mjs
python3 -m unittest tests/test_formulas.py -v
```

## License

Code and data in this repository are released under the **MIT License** (see `LICENSE`).
