import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { TransactionList } from "@/components/TransactionList";
import { Plus } from "lucide-react";
import type { Income } from "@/hooks/useTransactions";

interface IncomePageProps {
  incomes: Income[];
  onAdd: (amount: number, description: string) => void;
  onDelete: (id: string) => void;
  totalIncome: number;
}

export default function IncomePage({ incomes, onAdd, onDelete, totalIncome }: IncomePageProps) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!num || num <= 0 || !description.trim()) return;
    onAdd(num, description.trim());
    setAmount("");
    setDescription("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Income</h1>
        <p className="text-muted-foreground">Total: <span className="text-success font-semibold">₹{totalIncome.toLocaleString("en-IN")}</span></p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Income</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 space-y-1">
              <Label htmlFor="inc-amount" className="sr-only">Amount</Label>
              <Input id="inc-amount" type="number" placeholder="Amount (₹)" min="1" step="any" value={amount} onChange={e => setAmount(e.target.value)} required />
            </div>
            <div className="flex-[2] space-y-1">
              <Label htmlFor="inc-desc" className="sr-only">Description</Label>
              <Input id="inc-desc" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
            </div>
            <Button type="submit">
              <Plus className="h-4 w-4 mr-1" /> Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <TransactionList items={incomes} onDelete={onDelete} type="income" />
    </div>
  );
}
