import { CompoundInterestCalculator } from "./CompoundInterestCalculator";
import { LoanPaybackCalculator } from "./LoanPaybackCalculator";
import { SavingsGoalCalculator } from "./SavingsGoalCalculator";
import { RetirementPlannerCalculator } from "./RetirementPlannerCalculator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function FinancialCalculators() {
  return (
    <Tabs defaultValue="compound-interest" className="w-full">
      <TabsList>
        <TabsTrigger value="compound-interest">Compound Interest</TabsTrigger>
        <TabsTrigger value="loan-payback">Loan Payback</TabsTrigger>
        <TabsTrigger value="savings-goal">Savings Goal</TabsTrigger>
        <TabsTrigger value="retirement-planner">Retirement Planner</TabsTrigger>
      </TabsList>
      <TabsContent value="compound-interest">
        <CompoundInterestCalculator />
      </TabsContent>
      <TabsContent value="loan-payback">
        <LoanPaybackCalculator />
      </TabsContent>
      <TabsContent value="savings-goal">
        <SavingsGoalCalculator />
      </TabsContent>
      <TabsContent value="retirement-planner">
        <RetirementPlannerCalculator />
      </TabsContent>
    </Tabs>
  );
}
