import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { PlusCircle, ArrowUpCircle, ArrowDownCircle, Download } from "lucide-react";
import { cn } from "@/lib/utils";

const transactions = [
  { id: "TX-001", type: "Income", category: "Booking", amount: "₱6,000", date: "2026-06-10", status: "Completed" },
  { id: "TX-002", type: "Expense", category: "Supplies", amount: "₱1,200", date: "2026-06-11", status: "Completed" },
  { id: "TX-003", type: "Income", category: "Food Order", amount: "₱2,500", date: "2026-06-11", status: "Completed" },
  { id: "TX-004", type: "Expense", category: "Utility", amount: "₱3,000", date: "2026-06-12", status: "Pending" },
  { id: "TX-005", type: "Income", category: "Booking Deposit", amount: "₱4,000", date: "2026-06-12", status: "Completed" },
];

export default function FinancesPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Financial Tracker</h1>
          <p className="text-muted-foreground text-sm">Monitor your business income and expenses.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> Export Report
          </Button>
          <Button className="gap-2">
            <PlusCircle className="h-4 w-4" /> Add Transaction
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-md bg-green-50/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-green-700 uppercase">Total Income</CardTitle>
            <ArrowUpCircle className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700">₱12,500.00</div>
            <p className="text-xs text-green-600 mt-1 font-medium">+15.2% vs last week</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-red-50/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-red-700 uppercase">Total Expenses</CardTitle>
            <ArrowDownCircle className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-700">₱4,200.00</div>
            <p className="text-xs text-red-600 mt-1 font-medium">+2.4% vs last week</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-primary/10">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-primary uppercase">Net Profit</CardTitle>
            <PlusCircle className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">₱8,300.00</div>
            <p className="text-xs text-primary mt-1 font-medium">+20.1% vs last week</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-center">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="font-mono text-xs">{tx.id}</TableCell>
                  <TableCell>{tx.date}</TableCell>
                  <TableCell>{tx.category}</TableCell>
                  <TableCell>
                    <span className={cn(
                      "px-2 py-1 rounded-md text-xs font-bold",
                      tx.type === "Income" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    )}>
                      {tx.type}
                    </span>
                  </TableCell>
                  <TableCell className="text-right font-bold">{tx.amount}</TableCell>
                  <TableCell className="text-center">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      tx.status === "Completed" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
                    )}>
                      {tx.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
