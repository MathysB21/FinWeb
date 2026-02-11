import { taxTables } from '../data/taxTables';

export function calculateIncomeTax(
  grossIncome: number,
  taxYear: number,
  age: number,
  medicalAidContributions: number = 0, // Annual contribution
  raContributions: number = 0, // Annual contribution
  donations: number = 0 // Annual contribution
): number {
  const yearKey = taxYear.toString() + "/" + (taxYear + 1).toString();
  const taxData = taxTables[yearKey];

  if (!taxData) {
    throw new Error(`Tax data for year ${yearKey} not found.`);
  }

  const { brackets, rebates, medicalCredits, thresholds } = taxData;

  // 1. Determine Taxable Income after deductions (RA and Donations)
  let currentTaxableIncome = grossIncome;

  // RA Contributions Deduction (Limited to lesser of 27.5% of taxable income or R350,000)
  const raDeductionLimit = Math.min(grossIncome * 0.275, 350000); // 27.5% of remuneration, max R350k
  const actualRaDeduction = Math.min(raContributions, raDeductionLimit);
  currentTaxableIncome -= actualRaDeduction;

  // Donations Deduction (Limited to 10% of taxable income after RA)
  const donationsDeductionLimit = currentTaxableIncome * 0.10;
  const actualDonationsDeduction = Math.min(donations, donationsDeductionLimit);
  currentTaxableIncome -= actualDonationsDeduction;

  // Ensure taxable income doesn't go below zero
  currentTaxableIncome = Math.max(0, currentTaxableIncome);

  // Determine applicable threshold based on age
  let applicableThreshold = thresholds.below65;
  if (age >= 75) {
    applicableThreshold = thresholds.age75AndAbove;
  } else if (age >= 65) {
    applicableThreshold = thresholds.age65to75;
  }

  // If taxable income is below the applicable threshold, no tax is payable
  if (currentTaxableIncome <= applicableThreshold) {
    return 0;
  }

  // 2. Calculate Tax before rebates using the tax brackets
  let taxBeforeRebates = 0;
  let applicableBracket: { baseTax: number; min: number; rate: number; } | undefined;

  for (const bracket of brackets) {
    if (currentTaxableIncome >= bracket.min && (bracket.max === null || currentTaxableIncome <= bracket.max)) {
      applicableBracket = bracket;
      break;
    }
  }

  if (applicableBracket) {
    // The min of the first bracket is 1, so (min - 1) is 0 for the first bracket
    taxBeforeRebates = applicableBracket.baseTax + (currentTaxableIncome - (applicableBracket.min - 1)) * applicableBracket.rate;
  } else {
    // Should ideally not be reached if brackets cover all income ranges
    taxBeforeRebates = 0;
  }

  // 3. Apply Standard Rebates
  let totalRebates = rebates.primary;
  if (age >= 65) {
    totalRebates += rebates.secondary;
  }
  if (age >= 75) {
    totalRebates += rebates.tertiary;
  }

  // 4. Apply Medical Schemes Tax Credit (MTC)
  // For simplicity, assuming only taxpayer (1 person) for MTC.
  // MTC is a credit, not a deduction from taxable income.
  // It reduces the *calculated tax* directly.
  let medicalTaxCredit = 0;
  if (medicalAidContributions > 0) { // Assume any contribution means MTC applies for taxpayer
    medicalTaxCredit = medicalCredits.taxpayer * 12; // Annual MTC
  }

  // Final Tax Calculation
  const totalTax = taxBeforeRebates - totalRebates - medicalTaxCredit;

  // Ensure tax is not negative
  return Math.max(0, totalTax);
}
