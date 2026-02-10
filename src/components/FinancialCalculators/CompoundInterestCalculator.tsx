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
import { Slider } from "@/components/ui/slider";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface Result {
  year: number;
  futureValue: number;
  contribution: number;
}

export function CompoundInterestCalculator() {
  const [initialCapital, setInitialCapital] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [growth, setGrowth] = useState(7);
  const [contributionIncrease, setContributionIncrease] = useState(2);
  const [period, setPeriod] = useState(10);
  const [results, setResults] = useState<Result[] | null>(null);

  const calculate = () => {
    let futureValue = initialCapital;
    let currentMonthlyContribution = monthlyContribution;
    const yearlyData = [];

    for (let i = 1; i <= period; i++) {
      let yearlyContribution = 0;
      for (let j = 0; j < 12; j++) {
        futureValue += currentMonthlyContribution;
      }
      futureValue *= 1 + growth / 100;
      yearlyContribution = currentMonthlyContribution * 12;
      currentMonthlyContribution *= 1 + contributionIncrease / 100;
      yearlyData.push({
        year: i,
        futureValue: Math.round(futureValue),
        contribution: Math.round(yearlyContribution),
      });
    }
    setResults(yearlyData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Compound Interest Calculator</CardTitle>
        <CardDescription>
          Calculate the future value of your investment with compound interest.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="initialCapital">Initial Capital</Label>
          <Input
            id="initialCapital"
            type="number"
            value={initialCapital}
            onChange={(e) => setInitialCapital(Number(e.target.value))}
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
          <Label htmlFor="growth">Annual Growth Rate (%)</Label>
          <Input
            id="growth"
            type="number"
            value={growth}
            onChange={(e) => setGrowth(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="contributionIncrease">
            Annual Contribution Increase (%)
          </Label>
          <Input
            id="contributionIncrease"
            type="number"
            value={contributionIncrease}
            onChange={(e) => setContributionIncrease(Number(e.target.value))}
          />
        </div>
        <div>
          <Label htmlFor="period">Investment Period (years)</Label>
          <Input
            id="period"
            type="number"
            value={period}
            onChange={(e) => setPeriod(Number(e.target.value))}
          />
          <Slider
            value={[period]}
            onValueChange={(value) => setPeriod(value[0])}
            max={50}
            step={1}
            className="mt-2"
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={calculate}>Calculate</Button>
      </CardFooter>
      {results && (
        <CardContent>
          <h3 className="text-xl font-bold mb-4">Results</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={results}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="futureValue"
                stroke="#8884d8"
                name="Future Value"
              />
              <Line
                type="monotone"
                dataKey="contribution"
                stroke="#82ca9d"
                name="Total Contribution"
              />
            </LineChart>
          </ResponsiveContainer>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Year</TableHead>
                <TableHead>Total Contribution</TableHead>
                <TableHead>Future Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((result) => (
                <TableRow key={result.year}>
                  <TableCell>{result.year}</TableCell>
                  <TableCell>{result.contribution}</TableCell>
                  <TableCell>{result.futureValue}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      )}
    </Card>
  );
}