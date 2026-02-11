import { calculateIncomeTax } from './taxCalculatorLogic';
import { taxYear2024_2025 } from '../data/taxTables';

describe('calculateIncomeTax', () => {
  // Test cases based on SARS 2024/2025 tax year for individuals below 65
  it('should correctly calculate tax for income within the first bracket (below R237,100)', () => {
    const taxableIncome = 150000;
    const expectedTax = (150000 * 0.18) - taxYear2024_2025.rebates.primary; // 27000 - 17235 = 9765
    expect(calculateIncomeTax(taxableIncome, 2024, 60)).toBe(expectedTax);
  });

  it('should correctly calculate tax for income within the second bracket (R237,101 – R370,500)', () => {
    const taxableIncome = 300000;
    const expectedTax = 42678 + ((300000 - 237100) * 0.26) - taxYear2024_2025.rebates.primary; // 42678 + 16354 = 59032 - 17235 = 41797
    expect(calculateIncomeTax(taxableIncome, 2024, 60)).toBe(expectedTax);
  });

  it('should correctly calculate tax for income just above the threshold (below 65)', () => {
    const taxableIncome = 95750; // Threshold for below 65
    const expectedTax = 0; // Should be 0 due to threshold and rebates
    expect(calculateIncomeTax(taxableIncome, 2024, 60)).toBe(expectedTax);
  });

  it('should return 0 tax for income below the threshold', () => {
    const taxableIncome = 50000;
    expect(calculateIncomeTax(taxableIncome, 2024, 60)).toBe(0);
  });

  // Test cases for age-based rebates
  it('should apply secondary rebate for individuals aged 65 to 74', () => {
    const taxableIncome = 150000;
    const expectedTax = (150000 * 0.18) - (taxYear2024_2025.rebates.primary + taxYear2024_2025.rebates.secondary); // 27000 - (17235 + 9444) = 27000 - 26679 = 321
    expect(calculateIncomeTax(taxableIncome, 2024, 68)).toBe(expectedTax);
  });

  it('should apply tertiary rebate for individuals aged 75 and above', () => {
    const taxableIncome = 170000;
    const expectedTax = (170000 * 0.18) - (taxYear2024_2025.rebates.primary + taxYear2024_2025.rebates.secondary + taxYear2024_2025.rebates.tertiary); // 30600 - (17235 + 9444 + 3145) = 30600 - 29824 = 776
    expect(calculateIncomeTax(taxableIncome, 2024, 78)).toBe(expectedTax);
  });

  it('should handle tax-free income correctly (below threshold age 65-74)', () => {
    const taxableIncome = 148217; // Threshold for 65-74
    expect(calculateIncomeTax(taxableIncome, 2024, 70)).toBe(0);
  });

  it('should handle tax-free income correctly (below threshold age 75+)', () => {
    const taxableIncome = 165689; // Threshold for 75+
    expect(calculateIncomeTax(taxableIncome, 2024, 80)).toBe(0);
  });

  it('should correctly calculate tax for income R250,000 (second bracket, age 30)', () => {
    const taxableIncome = 250000;
    // Calculation: 42678 (base for second bracket) + (250000 - 237100) * 0.26 - 17235 (primary rebate)
    // = 42678 + (12900 * 0.26) - 17235
    // = 42678 + 3354 - 17235
    // = 46032 - 17235 = 28797
    const expectedTax = 28797;
    expect(calculateIncomeTax(taxableIncome, 2024, 30)).toBe(expectedTax);
  });
});
