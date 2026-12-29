import assert from "node:assert/strict";
import {
  calculatePizzaDough,
  splitWithPreferment,
  convertYeast,
  doughWeightFromPan,
} from "../src/bakersPercentage.js";

// 1. Backward total-dough solver (4 x 250g = 1000g @ 63% hydration)
const neapolitan = calculatePizzaDough({
  balls: 4,
  ballWeightGrams: 250,
  hydrationPct: 63,
  saltPct: 2.8,
  yeastIdyPct: 0.2,
});
assert.equal(neapolitan.totalDoughGrams, 1000);
assert.ok(Math.abs(neapolitan.totalFlourGrams - 602.4) <= 0.1);
assert.ok(Math.abs(neapolitan.totalWaterGrams - 379.5) <= 0.1);
assert.equal(neapolitan.yeastGrams, 1.2);

// 2. Preferment subtraction preserves true hydration
const split = splitWithPreferment({
  totalFlourGrams: 600,
  totalWaterGrams: 390,
  prefermentFlourPct: 20,
  prefermentHydrationPct: 100,
});
assert.equal(split.preferment.flourGrams, 120);
assert.equal(split.preferment.waterGrams, 120);
assert.equal(split.finalMix.flourGrams, 480);
assert.equal(split.finalMix.waterGrams, 270);

// 3. Yeast conversions (1g IDY = 1.25g ADY = 3.0g Fresh)
assert.equal(convertYeast(1.0, "idy", "ady"), 1.25);
assert.equal(convertYeast(1.0, "idy", "fresh"), 3.0);
assert.equal(convertYeast(3.0, "fresh", "idy"), 1.0);

// 4. Pan geometry (10x14 Detroit pan = 140 sq in)
const detroit = doughWeightFromPan({
  shape: "rectangular",
  widthInches: 10,
  lengthInches: 14,
  thicknessGramsPerSqIn: 3.7,
});
assert.equal(detroit.areaSqIn, 140);
assert.equal(detroit.recommendedDoughGrams, 518);

console.log("All JavaScript Baker's Percentage tests passed (4/4).");
