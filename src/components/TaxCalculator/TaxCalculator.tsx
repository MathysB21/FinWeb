import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { calculateIncomeTax } from '@/calculator/taxCalculatorLogic';

export const TaxCalculator: React.FC = () => {
  const [grossIncome, setGrossIncome] = useState<number>(0);
  const [age, setAge] = useState<number>(30); // Default age for calculation
  const [calculatedTax, setCalculatedTax] = useState<number>(0);

  useEffect(() => {
    // Assuming current tax year is 2024 for demonstration
    const currentTaxYear = 2024;
    const tax = calculateIncomeTax(grossIncome, currentTaxYear, age);
    setCalculatedTax(tax);
  }, [grossIncome, age]);

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-ZA', { style: 'currency', currency: 'ZAR' });
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">South African Tax Calculator</h2>
      
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="grossIncome">Gross Income</Label>
        <Input
          type="number"
          id="grossIncome"
          placeholder="e.g., 250000"
          value={grossIncome}
          onChange={(e) => setGrossIncome(parseFloat(e.target.value) || 0)}
        />
      </div>

      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="age">Age</Label>
        <Input
          type="number"
          id="age"
          placeholder="e.g., 30"
          value={age}
          onChange={(e) => setAge(parseInt(e.target.value) || 0)}
        />
      </div>

      <div className="mt-4">
        <h3 className="text-xl font-semibold">Estimated Tax: {formatCurrency(calculatedTax)}</h3>
      </div>
    </div>
  );
};
