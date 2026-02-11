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

  it('should render an input field for gross income', () => {
    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross monthly income/i);
    expect(incomeInput).toBeInTheDocument();
  });

  it('should display the calculated tax based on gross income input', () => {
    (calculateIncomeTax as vi.Mock).mockReturnValue(12345.67); // Mock a specific tax result

    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross monthly income/i);

    fireEvent.change(incomeInput, { target: { value: '150000' } });

    // Assuming the calculated tax will be displayed in an element with a test id or role
    // For now, we'll look for text content.
    const taxDisplay = screen.getByText('Estimated Tax: R 12 345,67');
    expect(taxDisplay).toBeInTheDocument();
  });

  it('should display the calculated nett monthly income', () => {
    (calculateIncomeTax as vi.Mock).mockImplementation((grossAnnualIncome: number) => {
      // Mock tax calculation for 250000 annual income to be 28797
      if (grossAnnualIncome >= 249999 && grossAnnualIncome <= 250001) return 28797;
      return 0;
    });

    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross monthly income/i);

    fireEvent.change(incomeInput, { target: { value: '20833.33' } }); // Approx 250000 annual

    // Expected values for grossAnnual = 250000, tax = 28797
    // Nett Annual = 250000 - 28797 = 221203
    // Nett Monthly = 221203 / 12 = 18433.5833...
    const nettMonthlyDisplay = screen.getByText('Nett Monthly Income: R 18 433,58');
    expect(nettMonthlyDisplay).toBeInTheDocument();
  });
});
