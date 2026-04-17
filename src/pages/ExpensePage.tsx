import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TransactionList } from "@/components/TransactionList";
import { Plus } from "lucide-react";
import { EXPENSE_CATEGORIES, type Expense } from "@/hooks/useTransactions";

interface ExpensePageProps {
  expenses: Expense[];
  onAdd: (amount: number, description: string, category: string) => void;
  onDelete: (id: string) => void;
  totalExpenses: number;
}

export default function ExpensePage({ expenses, onAdd, onDelete, totalExpenses }: ExpensePageProps) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [filter, setFilter] = useState("All");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!num || num <= 0 || !description.trim() || !category) return;
    onAdd(num, description.trim(), category);
    setAmount("");
    setDescription("");
    setCategory("");
  };

  const filtered = filter === "All" ? expenses : expenses.filter(e => e.category === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Expenses</h1>
        <p className="text-muted-foreground">Total: <span className="text-destructive font-semibold">₹{totalExpenses.toLocaleString("en-IN")}</span></p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Expense</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Label htmlFor="exp-amount" className="sr-only">Amount</Label>
              <Input id="exp-amount" type="number" placeholder="Amount (₹)" min="1" step="any" value={amount} onChange={e => setAmount(e.target.value)} required />
            </div>
            <div className="flex-[2]">
              <Label htmlFor="exp-desc" className="sr-only">Description</Label>
              <Input id="exp-desc" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} required />
            </div>
            <div className="flex-1">
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {EXPENSE_CATEGORIES.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit">
              <Plus className="h-4 w-4 mr-1" /> Add
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm text-muted-foreground">Filter:</span>
        {["All", ...EXPENSE_CATEGORIES].map(c => (
          <Button
            key={c}
            variant={filter === c ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(c)}
          >
            {c}
          </Button>
        ))}
      </div>

      <TransactionList items={filtered} onDelete={onDelete} type="expense" />
    </div>
  );
}
