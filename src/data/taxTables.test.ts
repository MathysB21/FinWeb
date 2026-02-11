import { taxTables, taxYear2024_2025 } from './taxTables';

describe('Tax Tables Data Structure', () => {
  it('should contain data for the 2024/2025 tax year', () => {
    expect(taxTables['2024/2025']).toBeDefined();
    expect(taxTables['2024/2025']).toEqual(taxYear2024_2025);
  });

  it('should have correct income tax brackets for 2024/2025', () => {
    const brackets = taxYear2024_2025.brackets;
    expect(brackets.length).toBe(7);
    expect(brackets[0].min).toBe(1);
    expect(brackets[0].max).toBe(237100);
    expect(brackets[0].rate).toBe(0.18);
    expect(brackets[6].max).toBeNull();
    expect(brackets[6].rate).toBe(0.45);
  });

  it('should have correct tax rebates for 2024/2025', () => {
    const rebates = taxYear2024_2025.rebates;
    expect(rebates.primary).toBe(17235);
    expect(rebates.secondary).toBe(9444);
    expect(rebates.tertiary).toBe(3145);
  });

  it('should have correct medical scheme fees tax credits for 2024/2025', () => {
    const medicalCredits = taxYear2024_2025.medicalCredits;
    expect(medicalCredits.taxpayer).toBe(364);
    expect(medicalCredits.firstDependent).toBe(364);
    expect(medicalCredits.additionalDependent).toBe(246);
  });

  it('should have correct tax thresholds for 2024/2025', () => {
    const thresholds = taxYear2024_2025.thresholds;
    expect(thresholds.below65).toBe(95750);
    expect(thresholds.age65to75).toBe(148217);
    expect(thresholds.age75AndAbove).toBe(165689);
  });
});
