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
    const incomeInput = screen.getByLabelText(/gross income/i);
    expect(incomeInput).toBeInTheDocument();
  });

  it('should display the calculated tax based on gross income input', () => {
    (calculateIncomeTax as vi.Mock).mockReturnValue(12345.67); // Mock a specific tax result

    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross income/i);

    fireEvent.change(incomeInput, { target: { value: '150000' } });

    // Assuming the calculated tax will be displayed in an element with a test id or role
    // For now, we'll look for text content.
    const taxDisplay = screen.getByText('Estimated Tax: R 12 345,67');
    expect(taxDisplay).toBeInTheDocument();
  });
});
