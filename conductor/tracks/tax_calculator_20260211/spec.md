# Tax Calculator Specification

## 1. Introduction

This document outlines the specifications for the South African Tax Calculator feature within the FinWeb application. The primary goal is to provide users with a tool to estimate their tax liability, understand the impact of various financial decisions, and visualize potential tax savings.

## 2. Features

### 2.1 Core Tax Calculation
- Calculate estimated income tax based on user-provided income and deductions, adhering to current South African tax laws (e.g., SARS tax tables, deductions, rebates).
- Support for different income types (e.g., salary, freelance income).

### 2.2 Deductibles Management
- Allow users to input various tax-deductible expenses (e.g., medical aid contributions, retirement annuity contributions, donations).
- Provide a clear input field for each deductible type.
- **Tooltip Examples:** Implement tooltips or info icons next to each deductible input field, offering examples of what qualifies as a deductible under South African tax law.

### 2.3 Tax-Advantaged Accounts Impact
- **Retirement Annuities (RA):**
    - Allow users to input RA contributions.
    - Demonstrate how RA contributions (up to 27.5% of taxable income or R350,000, whichever is lower) reduce taxable income and thus tax liability.
    - Visualize the tax saving directly resulting from RA contributions.
- **Tax-Free Savings Accounts (TFSA):**
    - Explain the tax benefits of TFSAs (no tax on interest, dividends, or capital gains).
    - While TFSA contributions are not tax-deductible, the calculator should illustrate the long-term tax-free growth benefit in relevant sections (e.g., alongside investment scenarios).

### 2.4 Investment Impact Analysis
- **Year-End Lump Sum Investments:**
    - Allow users to input a hypothetical lump sum investment made at the end of the tax year.
    - Calculate and display the potential tax reduction if this lump sum is directed towards tax-deductible instruments (e.g., additional RA contributions, specific approved investments).
- **Visual Notes & Guidance:**
    - Implement prominent visual notes or alerts to highlight potential tax savings.
    - Examples: "By investing an additional R[Amount] into your RA before year-end, you could save R[Tax Saved Amount] in taxes." or "Your TFSA contributions, up to the annual limit, offer R0 tax on growth."

## 3. User Interface (UI) / User Experience (UX)

- **Input Fields:** Clear and intuitive input fields for all financial figures.
- **Results Display:** Clearly display calculated tax liability, deductions applied, and tax savings.
- **Visualizations:** Use charts or graphs where appropriate to illustrate the impact of investments and deductions on tax.
- **Responsive Design:** Ensure the calculator is fully responsive and accessible on various devices.

## 4. Data Requirements

- South African tax tables (income tax brackets, rebates) for the relevant tax year.
- Rules and limits for RAs and TFSAs (contribution limits, deduction limits).
- Examples for tax deductibles.

## 5. Technical Considerations

- Integration with existing React/TypeScript/Vite frontend.
- Utilize ShadCN UI, Radix UI, and Tailwind CSS for consistent styling.
- State management for user inputs and calculated results.
- Robust validation of all user inputs.

## 6. Future Enhancements (Out of Scope for initial track)

- Integration with SARS eFiling for pre-population or submission.
- Scenario planning for different financial goals.
- Support for other South African specific tax laws (e.g., capital gains tax, provisional tax).
