import { taxTables } from '../data/taxTables';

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
  
  // Find the correct tax bracket for the grossIncome
  let applicableBracket: TaxBracket | undefined;
  for (const bracket of brackets) {
    if (grossIncome >= bracket.min && (bracket.max === null || grossIncome <= bracket.max)) {
      applicableBracket = bracket;
      break;
    }
  }

  if (applicableBracket) {
    taxBeforeRebates = applicableBracket.baseTax + (grossIncome - (applicableBracket.min - 1)) * applicableBracket.rate;
  } else {
    // This case should ideally not be reached if brackets cover all income ranges
    taxBeforeRebates = 0;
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
