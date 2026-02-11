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
