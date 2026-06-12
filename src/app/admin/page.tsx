import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CalendarCheck, TrendingUp, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { name: "Total Bookings", value: "124", icon: CalendarCheck, change: "+12% from last month" },
  { name: "Total Revenue", value: "₱142,500", icon: Wallet, change: "+8% from last month" },
  { name: "Active Guests", value: "482", icon: Users, change: "+15% from last month" },
  { name: "Growth Rate", value: "24.5%", icon: TrendingUp, change: "+4% from last month" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="border-none shadow-md overflow-hidden group hover:shadow-lg transition-all">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {stat.name}
              </CardTitle>
              <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <stat.icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-green-600 mt-1 font-medium">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-md border-none">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { user: "Maria Santos", action: "requested a booking for June 20", time: "2 hours ago" },
                { user: "System", action: "received payment for Booking #4521", time: "5 hours ago" },
                { user: "Jose Rizal", action: "cancelled booking for June 15", time: "1 day ago" },
                { user: "Admin", action: "updated menu prices", time: "2 days ago" },
              ].map((activity, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="bg-muted h-2 w-2 rounded-full mt-2 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-sm">
                      <span className="font-bold">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-md border-none">
          <CardHeader>
            <CardTitle>Upcoming Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { name: "Wedding Reception", date: "June 12, 2026", guests: "80", status: "Confirmed" },
                { name: "Birthday Party", date: "June 15, 2026", guests: "30", status: "Pending" },
                { name: "Corporate Lunch", date: "June 18, 2026", guests: "25", status: "Confirmed" },
              ].map((booking, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                  <div className="space-y-1">
                    <p className="font-semibold text-sm">{booking.name}</p>
                    <p className="text-xs text-muted-foreground">{booking.date} • {booking.guests} Guests</p>
                  </div>
                  <div className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase",
                    booking.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                  )}>
                    {booking.status}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
