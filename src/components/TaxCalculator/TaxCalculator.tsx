import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { calculateIncomeTax } from '@/calculator/taxCalculatorLogic';
import { DeductibleTooltip } from './DeductibleTooltip';

export const TaxCalculator: React.FC = () => {
  const [grossMonthlyIncome, setGrossMonthlyIncome] = useState<number>(0);
  const [age, setAge] = useState<number>(30); // Default age for calculation
  const [medicalAidContributions, setMedicalAidContributions] = useState<number>(0);
  const [raContributions, setRaContributions] = useState<number>(0);
  const [donations, setDonations] = useState<number>(0);
  const [calculatedTax, setCalculatedTax] = useState<number>(0);
  const [raTaxSavings, setRaTaxSavings] = useState<number>(0);
  const [donationsTaxSavings, setDonationsTaxSavings] = useState<number>(0);
  const [medicalTaxSavings, setMedicalTaxSavings] = useState<number>(0);


  const grossAnnualIncome = grossMonthlyIncome * 12;
  const currentTaxYear = 2024; // Assuming current tax year is 2024 for demonstration

  useEffect(() => {
    // Calculate tax with all deductibles
    const taxWithDeductions = calculateIncomeTax(
      grossAnnualIncome,
      currentTaxYear,
      age,
      medicalAidContributions,
      raContributions,
      donations
    );
    setCalculatedTax(taxWithDeductions);

    // Calculate tax without RA contributions for savings comparison
    const taxWithoutRA = calculateIncomeTax(
      grossAnnualIncome,
      currentTaxYear,
      age,
      medicalAidContributions,
      0, // No RA contributions
      donations
    );
    setRaTaxSavings(taxWithoutRA - taxWithDeductions);

    // Calculate tax without Donations for savings comparison
    const taxWithoutDonations = calculateIncomeTax(
      grossAnnualIncome,
      currentTaxYear,
      age,
      medicalAidContributions,
      raContributions,
      0 // No donations
    );
    setDonationsTaxSavings(taxWithoutDonations - taxWithDeductions);

    // Calculate tax without Medical Aid Contributions for savings comparison (MTC)
    const taxWithoutMedical = calculateIncomeTax(
      grossAnnualIncome,
      currentTaxYear,
      age,
      0, // No medical aid contributions
      raContributions,
      donations
    );
    setMedicalTaxSavings(taxWithoutMedical - taxWithDeductions);

  }, [grossAnnualIncome, age, medicalAidContributions, raContributions, donations]);

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-ZA', { style: 'currency', currency: 'ZAR' });
  };

  const nettMonthlyIncome = (grossAnnualIncome - calculatedTax) / 12;

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">South African Tax Calculator</h2>
      
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <Label htmlFor="grossMonthlyIncome">Gross Monthly Income</Label>
        <Input
          type="number"
          id="grossMonthlyIncome"
          placeholder="e.g., 20833.33"
          value={grossMonthlyIncome}
          onChange={(e) => setGrossMonthlyIncome(parseFloat(e.target.value) || 0)}
        />
        <p className="text-sm text-muted-foreground mt-1">Gross Annual Income: {formatCurrency(grossAnnualIncome)}</p>
        <p className="text-sm text-muted-foreground mt-1">Nett Monthly Income: {formatCurrency(nettMonthlyIncome)}</p>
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

      <div className="grid w-full max-w-sm items-center gap-1.5">
        <DeductibleTooltip content="Includes contributions to registered medical schemes. May qualify for Medical Schemes Tax Credit (MTC) and Additional Medical Expenses Tax Credit (AMTC).">
          <Label htmlFor="medicalAidContributions">Medical Aid Contributions</Label>
        </DeductibleTooltip>
        <Input
          type="number"
          id="medicalAidContributions"
          placeholder="e.g., 1000"
          value={medicalAidContributions}
          onChange={(e) => setMedicalAidContributions(parseFloat(e.target.value) || 0)}
        />
        {medicalTaxSavings > 0 && (
          <p className="text-sm text-green-600">Tax Savings: {formatCurrency(medicalTaxSavings)}</p>
        )}
      </div>

      <div className="grid w-full max-w-sm items-center gap-1.5">
        <DeductibleTooltip content="Contributions to approved Retirement Annuity Funds are tax-deductible up to 27.5% of taxable income or R350,000, whichever is lower.">
          <Label htmlFor="raContributions">Retirement Annuity Contributions</Label>
        </DeductibleTooltip>
        <Input
          type="number"
          id="raContributions"
          placeholder="e.g., 2000"
          value={raContributions}
          onChange={(e) => setRaContributions(parseFloat(e.target.value) || 0)}
        />
        {raTaxSavings > 0 && (
          <p className="text-sm text-green-600">Tax Savings: {formatCurrency(raTaxSavings)}</p>
        )}
      </div>

      <div className="grid w-full max-w-sm items-center gap-1.5">
        <DeductibleTooltip content="Donations to approved Section 18A Public Benefit Organisations are tax-deductible up to 10% of taxable income. Requires a Section 18A certificate.">
          <Label htmlFor="donations">Donations to Approved Organisations</Label>
        </DeductibleTooltip>
        <Input
          type="number"
          id="donations"
          placeholder="e.g., 500"
          value={donations}
          onChange={(e) => setDonations(parseFloat(e.target.value) || 0)}
        />
        {donationsTaxSavings > 0 && (
          <p className="text-sm text-green-600">Tax Savings: {formatCurrency(donationsTaxSavings)}</p>
        )}
      </div>

      <div className="mt-4">
        <h3 className="text-xl font-semibold">Estimated Tax: {formatCurrency(calculatedTax)}</h3>
      </div>
    </div>
  );
};
