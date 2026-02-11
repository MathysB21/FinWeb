# Implementation Plan: South African Tax Calculator

## Track: Develop a comprehensive South African Tax Calculator, allowing users to input tax deductibles (with illustrative examples via tooltips) and visualize the financial impact of year-end lump-sum investments or contributions to tax-advantaged accounts (like TFSA/RA) on their overall tax liability. The calculator should provide clear visual notes demonstrating potential tax savings.

### Phase 1: Setup and Basic Tax Calculation Infrastructure

- [x] Task: Set up the project structure for the Tax Calculator component.
    - [ ] Task: Create a new directory `src/components/TaxCalculator`.
    - [ ] Task: Create `src/components/TaxCalculator/index.tsx` for the main component.
    - [ ] Task: Create `src/components/TaxCalculator/TaxCalculator.tsx` for the calculator logic and UI.
- [x] Task: Implement basic UI for income input. [91c5816]
    - [x] Task: Write tests for `TaxCalculator.tsx` to ensure income input functionality.
    - [x] Task: Implement a basic input field for gross income.
- [x] Task: Fetch and store South African tax tables. [dbab1e6]
    - [x] Task: Research and define the current South African income tax brackets and rebates.
    - [x] Task: Create a data structure (e.g., `src/data/taxTables.ts`) to store this information.
    - [x] Task: Write tests for the tax table data structure and retrieval.
- [x] Task: Implement initial tax calculation logic. [4b30ec3]
    - [x] Task: Write tests for the core tax calculation function based on income and tax tables.
    - [x] Task: Implement a function to calculate basic income tax based on gross income and tax tables.
- [x] Task: Display initial calculated tax. [b1e876d]
    - [x] Task: Write tests to ensure the calculated tax is displayed correctly in the UI.
    - [x] Task: Integrate the calculation logic into the `TaxCalculator.tsx` component and display the result.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Setup and Basic Tax Calculation Infrastructure' (Protocol in workflow.md) [checkpoint: 304f119]

### Phase 1.1: UI Enhancements for Income Input

- [x] Task: Add contextual notes to gross income input.
    - [x] Task: Add a helper text/note below the gross monthly income input to clarify its nature and introduce the calculated annual gross income.
- [x] Task: Adjust gross income input to accept monthly values. [2cbf07e]
    - [x] Task: Modify the gross income input field in TaxCalculator.tsx to take monthly input.
    - [x] Task: Implement logic to convert gross monthly income to gross annual income for calculation.
    - [x] Task: Display the calculated gross annual income in a note below the gross monthly income input.
- [x] Task: Display nett monthly income. [70e47f5] [3b77e41]
    - [x] Task: Write tests to ensure nett monthly income is calculated and displayed correctly.
    - [x] Task: Implement logic to calculate nett monthly income (Gross Income - Calculated Tax) / 12.
    - [x] Task: Display the calculated nett monthly income below the gross income input.
- [ ] Task: Integrate Tax Calculator into main application UI via a tab.
    - [ ] Task: Modify `src/App.tsx` or `src/components/FinancialCalculators/index.tsx` to include a tab navigation for the Tax Calculator.
    - [ ] Task: Ensure the Tax Calculator component is accessible via the new tab.
- [x] Task: Conductor - User Manual Verification 'Phase 1.1: UI Enhancements for Income Input' (Protocol in workflow.md) [checkpoint: 2d53afd]

### Phase 2: Deductibles Input and Impact

- [x] Task: Implement UI for common tax deductibles. [bc26878]
    - [x] Task: Write tests for deductible input fields.
    - [x] Task: Add input fields for Medical Aid Contributions.
    - [x] Task: Add input fields for Retirement Annuity (RA) Contributions.
    - [x] Task: Add input fields for Donations to approved organizations.
- [x] Task: Create tooltip component for deductible examples. [d81d499]
    - [x] Task: Write tests for the tooltip component.
    - [x] Task: Develop a reusable tooltip component.
- [x] Task: Populate tooltips with South African deductible examples. [597c878]
    - [x] Task: Research and compile examples for each deductible type.
    - [x] Task: Integrate tooltips with deductible input fields.
- [x] Task: Update tax calculation logic to include deductibles.
    - [x] Task: Write tests for tax calculation with deductibles, covering various scenarios and limits.
    - [x] Task: Modify the tax calculation function to incorporate eligible deductibles according to SA tax law. [3e57e6c]
- [x] Task: Display tax savings from deductibles. [8a2f9a3]
    - [x] Task: Write tests to verify the accurate display of tax savings.
    - [x] Task: Show a breakdown of how each deductible impacts the final tax liability.
- [ ] Task: Fix useState ReferenceError and re-enable TaxCalculator.test.tsx tests.
    - [ ] Task: Investigate and resolve the root cause of the `useState is not defined` error in the Vitest environment for `TaxCalculator.test.tsx`.
    - [ ] Task: Uncomment and ensure all tests in `src/components/TaxCalculator/TaxCalculator.test.tsx` pass.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Deductibles Input and Impact' (Protocol in workflow.md)

### Phase 3: Tax-Advantaged Accounts and Investment Impact Visualization

- [ ] Task: Implement input for TFSA contributions.
    - [ ] Task: Write tests for TFSA input field.
    - [ ] Task: Add an input field for TFSA contributions (for informational purposes, not direct tax deduction).
- [ ] Task: Implement logic to show RA contribution impact visually.
    - [ ] Task: Write tests for RA visual impact logic, covering limits (27.5% / R350k).
    - [ ] Task: Develop a section to visualize the tax savings explicitly due to RA contributions, possibly with a chart or clear textual summary.
- [ ] Task: Implement input for hypothetical year-end lump sum investment.
    - [ ] Task: Write tests for lump sum investment input.
    - [ ] Task: Add an input field for a hypothetical lump sum investment.
- [ ] Task: Develop logic to demonstrate lump sum investment tax impact.
    - [ ] Task: Write tests for lump sum impact scenarios (e.g., if invested in additional RA).
    - [ ] Task: Calculate and display the potential tax reduction if the lump sum is directed towards tax-deductible instruments.
- [ ] Task: Implement visual notes for tax saving opportunities.
    - [ ] Task: Write tests for the visual note display, ensuring correct messages based on inputs.
    - [ ] Task: Add prominent visual notes (e.g., "You could save R[Amount] in tax by contributing R[Amount] to your RA before year-end").
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Tax-Advantaged Accounts and Investment Impact Visualization' (Protocol in workflow.md)

### Phase 4: Refinement and Age-Based Considerations

- [ ] Task: Incorporate age into tax calculations.
    - [ ] Task: Write tests for age-based tax rebates and thresholds.
    - [ ] Task: Add an input field for the user's age.
    - [ ] Task: Adjust tax calculations based on age (e.g., additional rebates for older individuals in SA).
- [ ] Task: Improve UI/UX based on feedback and best practices.
    - [ ] Task: Conduct a self-review of the calculator's usability and clarity.
    - [ ] Task: Make any necessary UI adjustments for a smoother user experience.
- [ ] Task: Ensure responsive design across devices.
    - [ ] Task: Test the calculator on various screen sizes and orientations.
    - [ ] Task: Apply necessary CSS adjustments for responsiveness.
- [ ] Task: Final review of South African tax law adherence.
    - [ ] Task: Perform a thorough check against current SARS guidelines and regulations.
    - [ ] Task: Make any necessary adjustments to calculations or messaging.
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Refinement and Age-Based Considerations' (Protocol in workflow.md)
