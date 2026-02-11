import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export const TaxCalculator: React.FC = () => {
  const [grossIncome, setGrossIncome] = useState<number>(0);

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
          onChange={(e) => setGrossIncome(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
};
