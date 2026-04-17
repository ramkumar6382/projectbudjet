import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useAuth } from "@/hooks/useAuth";
import { useTransactions } from "@/hooks/useTransactions";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import IncomePage from "./pages/IncomePage";
import ExpensePage from "./pages/ExpensePage";
import NotFound from "./pages/NotFound";

const App = () => {
  const { user, login, signup, logout } = useAuth();
  const txn = useTransactions(user?.email);

  return (
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login user={user} onLogin={login} />} />
          <Route path="/signup" element={<Signup user={user} onSignup={signup} />} />
          <Route path="/dashboard" element={
            user ? (
              <AppLayout user={user} logout={logout}>
                <Dashboard totalIncome={txn.totalIncome} totalExpenses={txn.totalExpenses} balance={txn.balance} incomes={txn.incomes} expenses={txn.expenses} />
              </AppLayout>
            ) : <Navigate to="/login" replace />
          } />
          <Route path="/income" element={
            user ? (
              <AppLayout user={user} logout={logout}>
                <IncomePage incomes={txn.incomes} onAdd={txn.addIncome} onDelete={txn.deleteIncome} totalIncome={txn.totalIncome} />
              </AppLayout>
            ) : <Navigate to="/login" replace />
          } />
          <Route path="/expenses" element={
            user ? (
              <AppLayout user={user} logout={logout}>
                <ExpensePage expenses={txn.expenses} onAdd={txn.addExpense} onDelete={txn.deleteExpense} totalExpenses={txn.totalExpenses} />
              </AppLayout>
            ) : <Navigate to="/login" replace />
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  );
};

function AppLayout({ user, logout, children }: { user: { name: string }; logout: () => void; children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar userName={user.name} onLogout={logout} />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b px-4">
            <SidebarTrigger />
            <span className="ml-3 font-semibold text-lg">BudgetPro</span>
          </header>
          <main className="flex-1 p-4 md:p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

export default App;
