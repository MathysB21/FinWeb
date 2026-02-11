import { render, screen } from '@testing-library/react';
import React from 'react';
import { TaxCalculator } from './TaxCalculator';

describe('TaxCalculator', () => {
  it('should render an input field for gross income', () => {
    render(<TaxCalculator />);
    const incomeInput = screen.getByLabelText(/gross income/i);
    expect(incomeInput).toBeInTheDocument();
  });
});
