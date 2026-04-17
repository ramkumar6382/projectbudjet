import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Transaction {
  id: string;
  amount: number;
  description: string;
  category?: string;
  date: string;
}

interface TransactionListProps {
  items: Transaction[];
  onDelete: (id: string) => void;
  type: "income" | "expense";
}

export function TransactionList({ items, onDelete, type }: TransactionListProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No {type} transactions yet. Add one above!
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between p-4 rounded-lg border bg-card hover:shadow-sm transition-shadow"
        >
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate">{item.description}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
              <span>{new Date(item.date).toLocaleDateString("en-IN")}</span>
              {item.category && (
                <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  {item.category}
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3 ml-4">
            <span className={`font-semibold ${type === "income" ? "text-success" : "text-destructive"}`}>
              {type === "income" ? "+" : "-"}₹{item.amount.toLocaleString("en-IN")}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(item.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
