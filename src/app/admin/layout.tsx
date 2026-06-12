"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  CalendarCheck, 
  Wallet, 
  Settings, 
  LogOut,
  Utensils,
  ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem, 
  SidebarProvider,
  SidebarTrigger
} from "@/components/ui/sidebar";

const adminLinks = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Manage Bookings", href: "/admin/bookings", icon: CalendarCheck },
  { name: "Financial Tracker", href: "/admin/finances", icon: Wallet },
  { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/30">
        <Sidebar className="border-r">
          <SidebarHeader className="p-4 border-b">
            <Link href="/" className="flex items-center gap-2">
              <Utensils className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">Admin Panel</span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="p-4">
            <SidebarMenu>
              {adminLinks.map((link) => (
                <SidebarMenuItem key={link.name}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === link.href}
                    className={cn(
                      "w-full justify-start gap-3 py-6 px-4 rounded-xl transition-all",
                      pathname === link.href 
                        ? "bg-primary text-primary-foreground shadow-lg" 
                        : "hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <Link href={link.href}>
                      <link.icon className="h-5 w-5" />
                      <span className="font-medium">{link.name}</span>
                      {pathname === link.href && <ChevronRight className="ml-auto h-4 w-4" />}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t">
            <SidebarMenuButton className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10">
              <LogOut className="h-5 w-5" />
              <span className="font-medium">Logout</span>
            </SidebarMenuButton>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 overflow-y-auto">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-6">
            <SidebarTrigger />
            <div className="h-6 w-px bg-border" />
            <h2 className="text-lg font-semibold">
              {adminLinks.find(l => l.href === pathname)?.name || "Dashboard"}
            </h2>
          </header>
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
