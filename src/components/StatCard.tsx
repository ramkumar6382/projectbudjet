import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant?: "default" | "income" | "expense";
}

export function StatCard({ title, value, icon: Icon, variant = "default" }: StatCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className={cn(
              "text-2xl font-bold mt-1",
              variant === "income" && "text-success",
              variant === "expense" && "text-destructive",
            )}>
              ₹{value.toLocaleString("en-IN")}
            </p>
          </div>
          <div className={cn(
            "h-12 w-12 rounded-xl flex items-center justify-center",
            variant === "income" && "bg-success/10",
            variant === "expense" && "bg-destructive/10",
            variant === "default" && "bg-primary/10",
          )}>
            <Icon className={cn(
              "h-6 w-6",
              variant === "income" && "text-success",
              variant === "expense" && "text-destructive",
              variant === "default" && "text-primary",
            )} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
