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

interface Results {
  totalSavingsAtRetirement: number;
  requiredSavings: number;
}

export function RetirementPlannerCalculator() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(65);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [growthRate, setGrowthRate] = useState(7);
  const [desiredIncome, setDesiredIncome] = useState(3000);
  const [lifeExpectancy, setLifeExpectancy] = useState(85);
  const [results, setResults] = useState<Results | null>(null);

  const calculate = () => {
    const yearsToRetirement = retirementAge - currentAge;
    const monthlyRate = growthRate / 100 / 12;
    const monthsToRetirement = yearsToRetirement * 12;

    // 1. Calculate savings at retirement
    const fvOfCurrentSavings = currentSavings * Math.pow(1 + monthlyRate, monthsToRetirement);
    const fvOfContributions = monthlyContribution * ((Math.pow(1 + monthlyRate, monthsToRetirement) - 1) / monthlyRate);
    const totalSavingsAtRetirement = fvOfCurrentSavings + fvOfContributions;

    // 2. Calculate required savings at retirement (using 4% rule)
    const requiredSavings = (desiredIncome * 12) / 0.04;


    setResults({
      totalSavingsAtRetirement: Math.round(totalSavingsAtRetirement),
      requiredSavings: Math.round(requiredSavings),
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Retirement Planner Calculator</CardTitle>
        <CardDescription>
          Plan your retirement and see if you are on track.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="currentAge">Current Age</Label>
          <Input
            id="currentAge"
            type="number"
            value={currentAge}
            onChange={(e) => setCurrentAge(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="retirementAge">Retirement Age</Label>
          <Input
            id="retirementAge"
            type="number"
            value={retirementAge}
            onChange={(e) => setRetirementAge(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="currentSavings">Current Savings</Label>
          <Input
            id="currentSavings"
            type="number"
            value={currentSavings}
            onChange={(e) => setCurrentSavings(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="monthlyContribution">Monthly Contribution</Label>
          <Input
            id="monthlyContribution"
            type="number"
            value={monthlyContribution}
            onChange={(e) => setMonthlyContribution(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="growthRate">Annual Growth Rate (%)</Label>
          <Input
            id="growthRate"
            type="number"
            value={growthRate}
            onChange={(e) => setGrowthRate(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="desiredIncome">Desired Monthly Income</Label>
          <Input
            id="desiredIncome"
            type="number"
            value={desiredIncome}
            onChange={(e) => setDesiredIncome(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="lifeExpectancy">Life Expectancy</Label>
          <Input
            id="lifeExpectancy"
            type="number"
            value={lifeExpectancy}
            onChange={(e) => setLifeExpectancy(Number(e.target.value))}
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={calculate}>Calculate</Button>
      </CardFooter>
      {results && (
        <CardContent>
          <h3 className="text-xl font-bold mb-4">Results</h3>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between">
              <span>Projected Savings at Retirement:</span>
              <span className="font-bold">
                ${results.totalSavingsAtRetirement.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Required Savings for Retirement:</span>
              <span className="font-bold">
                ${results.requiredSavings.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-lg font-bold">
              <span>
                {results.totalSavingsAtRetirement >= results.requiredSavings
                  ? "You are on track for retirement!"
                  : "You are not on track for retirement."}
              </span>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}