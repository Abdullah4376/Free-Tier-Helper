import React from "react";
import { Link, useLocation } from "wouter";
import { 
  Dumbbell, 
  LayoutDashboard, 
  GraduationCap, 
  MessageSquareHeart, 
  FolderOpen, 
  Swords, 
  LineChart 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarProvider } from "@/components/ui/sidebar";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/learn", label: "Learn", icon: GraduationCap },
  { href: "/sparring", label: "Sparring", icon: Swords },
  { href: "/portfolio", label: "Portfolio", icon: FolderOpen },
  { href: "/feedback", label: "AI Feedback", icon: MessageSquareHeart },
  { href: "/analytics", label: "Analytics", icon: LineChart },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <Sidebar className="border-r">
          <SidebarHeader className="p-4 border-b">
            <Link href="/" className="flex items-center gap-2 px-2 hover:opacity-80 transition-opacity">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
                <Dumbbell className="h-5 w-5" />
              </div>
              <span className="font-bold text-xl tracking-tight font-mono">CopyStreak</span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="p-4">
            <SidebarMenu>
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href || (location.startsWith(item.href) && item.href !== "/");
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={cn(
                        "transition-all font-medium",
                        isActive ? "bg-primary/10 text-primary hover:bg-primary/15" : "hover:bg-accent"
                      )}
                    >
                      <Link href={item.href} className="flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        
        <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
