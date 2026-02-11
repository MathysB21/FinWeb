import { taxTables, TaxBracket, TaxRebate, TaxThreshold } from '../data/taxTables';

export function calculateIncomeTax(grossIncome: number, taxYear: number, age: number): number {
  const yearKey = taxYear.toString() + "/" + (taxYear + 1).toString();
  const taxData = taxTables[yearKey];

  if (!taxData) {
    throw new Error(`Tax data for year ${yearKey} not found.`);
  }

  const { brackets, rebates, thresholds } = taxData;

  // Determine applicable threshold
  let applicableThreshold = thresholds.below65;
  if (age >= 75) {
    applicableThreshold = thresholds.age75AndAbove;
  } else if (age >= 65) {
    applicableThreshold = thresholds.age65to75;
  }

  // If gross income is below the applicable threshold, no tax is payable
  if (grossIncome <= applicableThreshold) {
    return 0;
  }

  let taxBeforeRebates = 0;
  for (const bracket of brackets) {
    if (grossIncome > bracket.min) {
      const taxableAmountInBracket = Math.min(grossIncome, bracket.max !== null ? bracket.max : grossIncome) - (bracket.min - 1);
      taxBeforeRebates = bracket.baseTax + (taxableAmountInBracket * bracket.rate);
    }
  }

  // Apply rebates
  let totalRebates = rebates.primary;
  if (age >= 65) {
    totalRebates += rebates.secondary;
  }
  if (age >= 75) {
    totalRebates += rebates.tertiary;
  }

  const totalTax = taxBeforeRebates - totalRebates;

  // Ensure tax is not negative
  return Math.max(0, totalTax);
}
