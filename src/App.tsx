import { FinancialCalculators } from "@/components/FinancialCalculators";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TaxCalculator } from "@/components/TaxCalculator";

function App() {
  return (
    <TooltipProvider>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4">Financial Calculators</h1>
        {/* Temporarily rendering TaxCalculator for verification */}
        <TaxCalculator />
        {/* <FinancialCalculators /> */}
      </div>
    </TooltipProvider>
  );
}

export default App;