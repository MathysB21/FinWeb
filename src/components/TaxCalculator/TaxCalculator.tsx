import React from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DeductibleTooltip } from "./DeductibleTooltip";

export interface TaxBracket {
  min: number;
  max: number | null;
  rate: number; // percentage as a decimal, e.g., 0.18 for 18%
  baseTax: number; // base tax for this bracket
}

export interface TaxRebate {
  primary: number;
  secondary: number;
  tertiary: number;
}

export interface MedicalTaxCredit {
  taxpayer: number;
  firstDependent: number;
  additionalDependent: number;
}

export interface TaxThreshold {
  below65: number;
  age65to75: number;
  age75AndAbove: number;
}

export interface TaxYearData {
  year: string;
  brackets: TaxBracket[];
  rebates: TaxRebate;
  medicalCredits: MedicalTaxCredit;
  thresholds: TaxThreshold;
  // Add other relevant tax-related data here
}

export const taxYear2024_2025: TaxYearData = {
  year: "2024/2025",
  brackets: [
    { min: 1, max: 237100, rate: 0.18, baseTax: 0 },
    { min: 237101, max: 370500, rate: 0.26, baseTax: 42678 },
    { min: 370501, max: 512800, rate: 0.31, baseTax: 77362 },
    { min: 512801, max: 673000, rate: 0.36, baseTax: 121475 },
    { min: 673001, max: 857900, rate: 0.39, baseTax: 179147 },
    { min: 857901, max: 1817000, rate: 0.41, baseTax: 251258 },
    { min: 1817001, max: null, rate: 0.45, baseTax: 644489 },
  ],
  rebates: {
    primary: 17235,
    secondary: 9444, // for age 65 and above
    tertiary: 3145, // for age 75 and above
  },
  medicalCredits: {
    taxpayer: 364,
    firstDependent: 364,
    additionalDependent: 246,
  },
  thresholds: {
    below65: 95750,
    age65to75: 148217,
    age75AndAbove: 165689,
  },
};

export const taxTables = {
  "2024/2025": taxYear2024_2025,
  // Add future tax years here
};


export function calculateIncomeTax(
  grossIncome: number,
  taxYear: number,
  age: number,
  medicalAidContributions: number = 0, // Annual contribution
  raContributions: number = 0, // Annual contribution
  donations: number = 0 // Annual contribution
): number {
  const yearKey = taxYear.toString() + "/" + (taxYear + 1).toString();
  const taxData = taxTables[yearKey];

  if (!taxData) {
    throw new Error(`Tax data for year ${yearKey} not found.`);
  }

  const { brackets, rebates, medicalCredits, thresholds } = taxData;

  // 1. Determine Taxable Income after deductions (RA and Donations)
  let currentTaxableIncome = grossIncome;

  // RA Contributions Deduction (Limited to lesser of 27.5% of taxable income or R350,000)
  const raDeductionLimit = Math.min(grossIncome * 0.275, 350000); // 27.5% of remuneration, max R350k
  const actualRaDeduction = Math.min(raContributions, raDeductionLimit);
  currentTaxableIncome -= actualRaDeduction;


  // Donations Deduction (Limited to 10% of taxable income after RA)
  const donationsDeductionLimit = currentTaxableIncome * 0.10;
  const actualDonationsDeduction = Math.min(donations, donationsDeductionLimit);
  currentTaxableIncome -= actualDonationsDeduction;


  // Ensure taxable income doesn't go below zero
  currentTaxableIncome = Math.max(0, currentTaxableIncome);


  // Determine applicable threshold based on age
  let applicableThreshold = thresholds.below65;
  if (age >= 75) {
    applicableThreshold = thresholds.age75AndAbove;
  } else if (age >= 65) {
    applicableThreshold = thresholds.age65to75;
  }


  // If taxable income is below the applicable threshold, no tax is payable
  if (currentTaxableIncome <= applicableThreshold) {
    return 0;
  }

  // 2. Calculate Tax before rebates using the tax brackets
  let taxBeforeRebates = 0;
  let applicableBracket: { baseTax: number; min: number; rate: number; } | undefined;

  for (const bracket of brackets) {
    if (currentTaxableIncome >= bracket.min && (bracket.max === null || currentTaxableIncome <= bracket.max)) {
      applicableBracket = bracket;
      break;
    }
  }

  if (applicableBracket) {
    // The min of the first bracket is 1, so (min - 1) is 0 for the first bracket
    taxBeforeRebates = applicableBracket.baseTax + (currentTaxableIncome - (applicableBracket.min - 1)) * applicableBracket.rate;
  } else {
    // Should ideally not be reached if brackets cover all income ranges
    taxBeforeRebates = 0;
  }

  // 3. Apply Standard Rebates
  let totalStandardRebates = rebates.primary;
  if (age >= 65) {
    totalStandardRebates += rebates.secondary;
  }
  if (age >= 75) {
    totalStandardRebates += rebates.tertiary;
  }

  // 4. Apply Medical Schemes Tax Credit (MTC)
  let medicalTaxCredit = 0;
  if (medicalAidContributions > 0) { // Assume any contribution means MTC applies for taxpayer
    medicalTaxCredit = medicalCredits.taxpayer * 12; // Annual MTC
  }
  
  // Final Tax Calculation
  const totalTax = taxBeforeRebates - totalStandardRebates - medicalTaxCredit;

  // Ensure tax is not negative
  return Math.max(0, totalTax);
}

export const TaxCalculator: React.FC = () => {
    const [grossMonthlyIncome, setGrossMonthlyIncome] = React.useState<number>(0);
    const [age, setAge] = React.useState<number>(30); // Default age for calculation
    const [medicalAidContributions, setMedicalAidContributions] =
        React.useState<number>(0);
    const [raContributions, setRaContributions] = React.useState<number>(0);
    const [donations, setDonations] = React.useState<number>(0);
    const [calculatedTax, setCalculatedTax] = React.useState<number>(0);
    const [raTaxSavings, setRaTaxSavings] = React.useState<number>(0);
    const [donationsTaxSavings, setDonationsTaxSavings] = React.useState<number>(0);
    const [medicalTaxSavings, setMedicalTaxSavings] = React.useState<number>(0);

    const grossAnnualIncome = grossMonthlyIncome * 12;
    const currentTaxYear = 2024; // Assuming current tax year is 2024 for demonstration

    React.useEffect(() => {
        // Calculate tax with all deductibles
        const taxWithDeductions = calculateIncomeTax(
            grossAnnualIncome,
            currentTaxYear,
            age,
            medicalAidContributions,
            raContributions,
            donations,
        );
        setCalculatedTax(taxWithDeductions);

        // Calculate tax without RA contributions for savings comparison
        const taxWithoutRA = calculateIncomeTax(
            grossAnnualIncome,
            currentTaxYear,
            age,
            medicalAidContributions,
            0, // No RA contributions
            donations,
        );
        const raSavings = taxWithoutRA - taxWithDeductions;
        setRaTaxSavings(raSavings);

        // Calculate tax without Donations for savings comparison
        const taxWithoutDonations = calculateIncomeTax(
            grossAnnualIncome,
            currentTaxYear,
            age,
            medicalAidContributions,
            raContributions,
            0, // No donations
        );
        const donationsSavings = taxWithoutDonations - taxWithDeductions;
        setDonationsTaxSavings(donationsSavings);

        // Calculate tax without Medical Aid Contributions for savings comparison (MTC)
        const taxWithoutMedical = calculateIncomeTax(
            grossAnnualIncome,
            currentTaxYear,
            age,
            0, // No medical aid contributions
            raContributions,
            donations,
        );
        const medicalSavings = taxWithoutMedical - taxWithDeductions;
        setMedicalTaxSavings(medicalSavings);
    }, [
        grossAnnualIncome,
        age,
        medicalAidContributions,
        raContributions,
        donations,
    ]);

    const formatCurrency = (amount: number) => {
        return amount.toLocaleString("en-ZA", {
            style: "currency",
            currency: "ZAR",
        });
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
                    onChange={(e) =>
                        setGrossMonthlyIncome(parseFloat(e.target.value) || 0)
                    }
                />
                <p className="text-sm text-muted-foreground mt-1">
                    Gross Annual Income: {formatCurrency(grossAnnualIncome)}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                    Nett Monthly Income: {formatCurrency(nettMonthlyIncome)}
                </p>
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
                    <Label htmlFor="medicalAidContributions">
                        Medical Aid Contributions
                    </Label>
                </DeductibleTooltip>
                <Input
                    type="number"
                    id="medicalAidContributions"
                    placeholder="e.g., 1000"
                    value={medicalAidContributions}
                    onChange={(e) =>
                        setMedicalAidContributions(
                            parseFloat(e.target.value) || 0,
                        )
                    }
                />
                {medicalTaxSavings > 0 && (
                    <p className="text-sm text-green-600">
                        Tax Savings: {formatCurrency(medicalTaxSavings)}
                    </p>
                )}
            </div>

            <div className="grid w-full max-w-sm items-center gap-1.5">
                <DeductibleTooltip content="Contributions to approved Retirement Annuity Funds are tax-deductible up to 27.5% of taxable income or R350,000, whichever is lower.">
                    <Label htmlFor="raContributions">
                        Retirement Annuity Contributions
                    </Label>
                </DeductibleTooltip>
                <Input
                    type="number"
                    id="raContributions"
                    placeholder="e.g., 2000"
                    value={raContributions}
                    onChange={(e) =>
                        setRaContributions(parseFloat(e.target.value) || 0)
                    }
                />
                {raTaxSavings > 0 && (
                    <p className="text-sm text-green-600">
                        Tax Savings: {formatCurrency(raTaxSavings)}
                    </p>
                )}
            </div>

            <div className="grid w-full max-w-sm items-center gap-1.5">
                <DeductibleTooltip content="Donations to approved Section 18A Public Benefit Organisations are tax-deductible up to 10% of taxable income. Requires a Section 18A certificate.">
                    <Label htmlFor="donations">
                        Donations to Approved Organisations
                    </Label>
                </DeductibleTooltip>
                <Input
                    type="number"
                    id="donations"
                    placeholder="e.g., 500"
                    value={donations}
                    onChange={(e) =>
                        setDonations(parseFloat(e.target.value) || 0)
                    }
                />
                {donationsTaxSavings > 0 && (
                    <p className="text-sm text-green-600">
                        Tax Savings: {formatCurrency(donationsTaxSavings)}
                    </p>
                )}
            </div>

            <div className="mt-4">
                <h3 className="text-xl font-semibold">
                    Estimated Tax: {formatCurrency(calculatedTax)}
                </h3>
            </div>
        </div>
    );
};
