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
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface Result {
  year: number;
  remainingBalance: number;
  interestPaid: number;
  principalPaid: number;
}

export function LoanPaybackCalculator() {
  const [loanAmount, setLoanAmount] = useState(200000);
  const [interestRate, setInterestRate] = useState(3.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [results, setResults] = useState<Result[] | null>(null);

  const calculate = () => {
    const monthlyInterestRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    const monthlyPayment =
      (loanAmount * monthlyInterestRate) /
      (1 - Math.pow(1 + monthlyInterestRate, -numberOfPayments));

    let remainingBalance = loanAmount;
    const yearlyData = [];
    let yearlyInterestPaid = 0;
    let yearlyPrincipalPaid = 0;

    for (let i = 1; i <= numberOfPayments; i++) {
      const interestPaid = remainingBalance * monthlyInterestRate;
      const principalPaid = monthlyPayment - interestPaid;
      yearlyInterestPaid += interestPaid;
      yearlyPrincipalPaid += principalPaid;
      remainingBalance -= principalPaid;

      if (i % 12 === 0 || i === numberOfPayments) {
        yearlyData.push({
          year: Math.ceil(i / 12),
          remainingBalance: Math.round(remainingBalance),
          interestPaid: Math.round(yearlyInterestPaid),
          principalPaid: Math.round(yearlyPrincipalPaid),
        });
        yearlyInterestPaid = 0;
        yearlyPrincipalPaid = 0;
      }
    }
    setResults(yearlyData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Loan Payback Calculator</CardTitle>
        <CardDescription>
          Calculate your loan amortization schedule.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="loanAmount">Loan Amount</Label>
          <Input
            id="loanAmount"
            type="number"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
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
        <div>
          <Label htmlFor="loanTerm">Loan Term (years)</Label>
          <Input
            id="loanTerm"
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
          />
          <Slider
            value={[loanTerm]}
            onValueChange={(value) => setLoanTerm(value[0])}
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
            <BarChart data={results}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="remainingBalance"
                fill="#8884d8"
                name="Remaining Balance"
              />
              <Bar
                dataKey="principalPaid"
                stackId="a"
                fill="#82ca9d"
                name="Principal Paid"
              />
              <Bar
                dataKey="interestPaid"
                stackId="a"
                fill="#ffc658"
                name="Interest Paid"
              />
            </BarChart>
          </ResponsiveContainer>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Year</TableHead>
                <TableHead>Principal Paid</TableHead>
                <TableHead>Interest Paid</TableHead>
                <TableHead>Remaining Balance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((result) => (
                <TableRow key={result.year}>
                  <TableCell>{result.year}</TableCell>
                  <TableCell>{result.principalPaid}</TableCell>
                  <TableCell>{result.interestPaid}</TableCell>
                  <TableCell>{result.remainingBalance}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      )}
    </Card>
  );
}