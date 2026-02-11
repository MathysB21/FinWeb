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
    (calculateIncomeTax as vi.Mock).mockImplementation((grossIncome: number) => {
      // For a grossIncome of 250000, mock tax to be 7765 (as per previous manual verification)
      if (grossIncome === 250000) return 7765;
      return 0;
    });

    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross monthly income/i);

    fireEvent.change(incomeInput, { target: { value: '250000' } });

    // (250000 - 7765) / 12 = 242235 / 12 = 20186.25
    const nettMonthlyDisplay = screen.getByText('Nett Monthly Income: R 20 186,25');
    expect(nettMonthlyDisplay).toBeInTheDocument();
  });
});
