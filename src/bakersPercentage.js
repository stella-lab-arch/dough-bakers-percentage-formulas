/**
 * Zero-dependency Baker's Percentage & Dough Formulation Engine (MIT License).
 * Companion open-source math library for https://doughcalculator.io/
 */

export const YEAST_MULTIPLIERS = Object.freeze({
  idy: 1.0,
  ady: 1.25,
  fresh: 3.0,
});

function round1(n) {
  return Math.round(n * 10) / 10;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

/**
 * Solve total formula weights backwards from dough ball count & target weight.
 */
export function calculatePizzaDough({
  balls,
  ballWeightGrams,
  hydrationPct,
  saltPct = 2.5,
  oilPct = 0,
  sugarPct = 0,
  yeastIdyPct = 0.2,
  yeastType = "idy",
}) {
  if (balls <= 0 || ballWeightGrams <= 0) {
    throw new RangeError("balls and ballWeightGrams must be positive numbers");
  }
  const yeastFactor = YEAST_MULTIPLIERS[yeastType];
  if (!yeastFactor) {
    throw new RangeError(`Unsupported yeastType: ${yeastType}`);
  }

  const effectiveYeastPct = yeastIdyPct * yeastFactor;
  const totalDough = balls * ballWeightGrams;
  const totalPct =
    100 + hydrationPct + saltPct + oilPct + sugarPct + effectiveYeastPct;

  const totalFlour = (totalDough * 100) / totalPct;
  const totalWater = (totalFlour * hydrationPct) / 100;

  return {
    totalDoughGrams: round1(totalDough),
    totalFlourGrams: round1(totalFlour),
    totalWaterGrams: round1(totalWater),
    saltGrams: round1((totalFlour * saltPct) / 100),
    oilGrams: round1((totalFlour * oilPct) / 100),
    sugarGrams: round1((totalFlour * sugarPct) / 100),
    yeastGrams: round2((totalFlour * effectiveYeastPct) / 100),
    yeastType,
  };
}

/**
 * Split total flour & water into preferment (sourdough levain, poolish, or biga)
 * and final mix so true dough hydration never drifts upward.
 */
export function splitWithPreferment({
  totalFlourGrams,
  totalWaterGrams,
  prefermentFlourPct,
  prefermentHydrationPct = 100,
}) {
  if (prefermentFlourPct < 0 || prefermentFlourPct > 100) {
    throw new RangeError("prefermentFlourPct must be between 0 and 100");
  }
  const prefFlour = totalFlourGrams * (prefermentFlourPct / 100);
  const prefWater = prefFlour * (prefermentHydrationPct / 100);
  const finalWater = totalWaterGrams - prefWater;

  if (finalWater < 0) {
    throw new RangeError(
      "Preferment water exceeds total dough water; lower prefermentFlourPct or raise target hydration"
    );
  }

  return {
    preferment: {
      flourGrams: round1(prefFlour),
      waterGrams: round1(prefWater),
      totalGrams: round1(prefFlour + prefWater),
    },
    finalMix: {
      flourGrams: round1(totalFlourGrams - prefFlour),
      waterGrams: round1(finalWater),
    },
  };
}

/**
 * Convert between Instant Dry (idy), Active Dry (ady), and Fresh Cake (fresh) yeast.
 */
export function convertYeast(grams, fromType, toType) {
  const fromMult = YEAST_MULTIPLIERS[fromType];
  const toMult = YEAST_MULTIPLIERS[toType];
  if (!fromMult || !toMult) {
    throw new RangeError("Invalid yeast type; expected idy, ady, or fresh");
  }
  const idyGrams = grams / fromMult;
  return round2(idyGrams * toMult);
}

/**
 * Estimate target dough ball weight (grams) from round or rectangular pan geometry.
 */
export function doughWeightFromPan({
  shape = "round",
  diameterInches,
  widthInches,
  lengthInches,
  thicknessGramsPerSqIn = 2.2,
}) {
  let areaSqIn = 0;
  if (shape === "round") {
    if (!diameterInches || diameterInches <= 0) {
      throw new RangeError("diameterInches must be positive for round pans");
    }
    const r = diameterInches / 2;
    areaSqIn = Math.PI * r * r;
  } else if (shape === "rectangular") {
    if (!widthInches || !lengthInches || widthInches <= 0 || lengthInches <= 0) {
      throw new RangeError("widthInches and lengthInches must be positive");
    }
    areaSqIn = widthInches * lengthInches;
  } else {
    throw new RangeError("shape must be 'round' or 'rectangular'");
  }
  return {
    areaSqIn: round1(areaSqIn),
    recommendedDoughGrams: Math.round(areaSqIn * thicknessGramsPerSqIn),
  };
}
