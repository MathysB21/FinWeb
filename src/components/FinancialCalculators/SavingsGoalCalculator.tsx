import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function SavingsGoalCalculator() {
  const [savingsGoal, setSavingsGoal] = useState(50000);
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split("T")[0]);
  const [initialSavings, setInitialSavings] = useState(1000);
  const [interestRate, setInterestRate] = useState(3);
  const [monthlySavings, setMonthlySavings] = useState<number | null>(null);

  const calculate = () => {
    const months =
      (new Date(targetDate).getFullYear() - new Date().getFullYear()) * 12 +
      (new Date(targetDate).getMonth() - new Date().getMonth());
    const monthlyRate = interestRate / 100 / 12;

    const futureValueOfPV = initialSavings * Math.pow(1 + monthlyRate, months);
    const fvOfSeries = savingsGoal - futureValueOfPV;
    const pmt = fvOfSeries / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate));

    setMonthlySavings(pmt);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Savings Goal Calculator</CardTitle>
        <CardDescription>
          Calculate the monthly savings required to reach your goal.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="savingsGoal">Savings Goal</Label>
          <Input
            id="savingsGoal"
            type="number"
            value={savingsGoal}
            onChange={(e) => setSavingsGoal(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="targetDate">Target Date</Label>
          <Input
            id="targetDate"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="initialSavings">Initial Savings</Label>
          <Input
            id="initialSavings"
            type="number"
            value={initialSavings}
            onChange={(e) => setInitialSavings(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="interestRate">Annual Interest Rate (%)</Label>
          <Input
            id="interestRate"
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={calculate}>Calculate</Button>
      </CardFooter>
      {monthlySavings !== null && (
        <CardContent>
          <h3 className="text-xl font-bold mb-4">Results</h3>
          <p>
            You need to save{" "}
            <span className="font-bold text-2xl">
              ${monthlySavings.toFixed(2)}
            </span>{" "}
            per month to reach your goal.
          </p>
        </CardContent>
      )}
    </Card>
  );
}