import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { TaxCalculator } from './TaxCalculator';
import { calculateIncomeTax } from '@/calculator/taxCalculatorLogic';
import { vi } from 'vitest';

// Mock the calculateIncomeTax function to control its output for testing
vi.mock('@/calculator/taxCalculatorLogic', () => ({
  calculateIncomeTax: vi.fn(),
}));

describe('TaxCalculator', () => {
  beforeEach(() => {
    // Reset the mock before each test
    (calculateIncomeTax as vi.Mock).mockClear();
    // Default mock implementation
    (calculateIncomeTax as vi.Mock).mockReturnValue(0);
  });

/*
  it('should render an input field for gross monthly income', () => {
    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross monthly income/i);
    expect(incomeInput).toBeInTheDocument();
  });

  it('should display the calculated tax based on gross income input', () => {
    (calculateIncomeTax as vi.Mock).mockReturnValue(12345.67); // Mock a specific tax result

    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross monthly income/i);

    fireEvent.change(incomeInput, { target: { value: '150000' } });

    const taxDisplay = screen.getByText('Estimated Tax: R 12 345,67');
    expect(taxDisplay).toBeInTheDocument();
  });

  it('should display the calculated nett monthly income', () => {
    (calculateIncomeTax as vi.Mock).mockImplementation((grossAnnualIncome: number) => {
      if (grossAnnualIncome >= 249999 && grossAnnualIncome <= 250001) return 28797;
      return 0;
    });

    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross monthly income/i);

    fireEvent.change(incomeInput, { target: { value: '20833.33' } }); // Approx 250000 annual

    const nettMonthlyDisplay = screen.getByText('Nett Monthly Income: R 18 433,58');
    expect(nettMonthlyDisplay).toBeInTheDocument();
  });

  it('should render an input field for medical aid contributions', () => {
    render(<TaxCalculator />);
    const medicalInput = screen.getByLabelText(/medical aid contributions/i);
    expect(medicalInput).toBeInTheDocument();
  });

  it('should render an input field for retirement annuity contributions', () => {
    render(<TaxCalculator />);
    const raInput = screen.getByLabelText(/retirement annuity contributions/i);
    expect(raInput).toBeInTheDocument();
  });

  it('should render an input field for donations', () => {
    render(<TaxCalculator />);
    const donationsInput = screen.getByLabelText(/donations to approved organisations/i);
    expect(donationsInput).toBeInTheDocument();
  });

  // New tests for displaying tax savings
  it('should display tax savings from RA contributions', () => {
    // Mock calculateIncomeTax to show a difference with and without RA
    (calculateIncomeTax as vi.Mock)
      .mockImplementationOnce((grossAnnualIncome, taxYear, age, medical, ra, don) => {
        // Tax without RA
        return 41797; // For 300000 gross annual income
      })
      .mockImplementationOnce((grossAnnualIncome, taxYear, age, medical, ra, don) => {
        // Tax with RA of 50000 (effectively tax on 250000 annual income)
        return 28797;
      });

    render(<TaxCalculator />);
    fireEvent.change(screen.getByLabelText(/gross monthly income/i), { target: { value: '25000' } }); // 300000 annual
    fireEvent.change(screen.getByLabelText(/retirement annuity contributions/i), { target: { value: '50000' } });

    // Savings = 41797 - 28797 = 13000
    const taxSavingsDisplay = screen.getByText(/tax savings from ra contributions: r 13 000,00/i);
    expect(taxSavingsDisplay).toBeInTheDocument();
  });

  it('should display tax savings from Donations', () => {
    // Mock calculateIncomeTax to show a difference with and without Donations
    (calculateIncomeTax as vi.Mock)
      .mockImplementationOnce((grossAnnualIncome, taxYear, age, medical, ra, don) => {
        // Tax without Donations
        return 41797; // For 300000 gross annual income
      })
      .mockImplementationOnce((grossAnnualIncome, taxYear, age, medical, ra, don) => {
        // Tax with Donations of 10000 (effectively tax on 290000 annual income)
        return 39197;
      });

    render(<TaxCalculator />);
    fireEvent.change(screen.getByLabelText(/gross monthly income/i), { target: { value: '25000' } }); // 300000 annual
    fireEvent.change(screen.getByLabelText(/donations to approved organisations/i), { target: { value: '10000' } });

    // Savings = 41797 - 39197 = 2600
    const taxSavingsDisplay = screen.getByText(/tax savings from donations: r 2 600,00/i);
    expect(taxSavingsDisplay).toBeInTheDocument();
  });

  it('should display tax savings from Medical Aid Contributions (MTC)', () => {
    // Mock calculateIncomeTax to show a difference with and without MTC
    (calculateIncomeTax as vi.Mock)
      .mockImplementationOnce((grossAnnualIncome, taxYear, age, medical, ra, don) => {
        // Tax without MTC
        return 18765; // For 200000 gross annual income, age 30
      })
      .mockImplementationOnce((grossAnnualIncome, taxYear, age, medical, ra, don) => {
        // Tax with MTC (deducting 4368 from tax)
        return 14397;
      });

    render(<TaxCalculator />);
    fireEvent.change(screen.getByLabelText(/gross monthly income/i), { target: { value: '16666.67' } }); // 200000 annual
    fireEvent.change(screen.getByLabelText(/medical aid contributions/i), { target: { value: '1000' } });

    // Savings = 18765 - 14397 = 4368 (which is the annual MTC)
    const taxSavingsDisplay = screen.getByText(/tax savings from medical aid: r 4 368,00/i);
    expect(taxSavingsDisplay).toBeInTheDocument();
  });
*/
});
