"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { PiggyBank, LayoutDashboard, CandlestickChart, Bell, User, LogOut, Sun, ShoppingCart } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/investments", label: "Investments", icon: CandlestickChart },
  { href: "/expenses", label: "Expenses", icon: ShoppingCart },
  { href: "/notifications", label: "Notifications", icon: Bell },
];

export function Sidebar() {
  const pathname = usePathname();
  const smallAvatar = PlaceHolderImages.find(p => p.id === 'student-avatar-small');

  return (
    <aside className="w-full flex-col border-r bg-sidebar hidden md:flex">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-sidebar-foreground">
          <PiggyBank className="h-6 w-6 text-primary" />
          <span className="font-headline">StudentFinance AI</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-2 p-4">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <Button
              variant={pathname.startsWith(item.href) ? "secondary" : "ghost"}
              className="w-full justify-start data-[variant=secondary]:bg-sidebar-accent data-[variant=secondary]:text-sidebar-accent-foreground"
            >
              <item.icon className="mr-2 h-4 w-4" />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>
      <div className="mt-auto p-4 space-y-4 border-t border-sidebar-border">
         <div className="flex items-center gap-3">
             <Avatar className="h-10 w-10">
                <AvatarImage src={smallAvatar?.imageUrl} alt={smallAvatar?.description} data-ai-hint={smallAvatar?.imageHint} />
                <AvatarFallback>SK</AvatarFallback>
            </Avatar>
            <div>
                <p className="text-sm font-medium text-sidebar-foreground">Student Kumar</p>
                <p className="text-xs text-muted-foreground">student.k@example.com</p>
            </div>
         </div>
         <div className="grid grid-cols-2 gap-2">
            <Button variant="ghost" className="justify-start w-full text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                <Sun className="mr-2 h-4 w-4"/> Light
            </Button>
             <Button variant="ghost" className="justify-start w-full text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" asChild>
                <Link href="/profile">
                    <User className="mr-2 h-4 w-4"/> Profile
                </Link>
            </Button>
         </div>
         <Button variant="ghost" className="justify-start w-full text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" asChild>
            <Link href="/">
                <LogOut className="mr-2 h-4 w-4"/> Logout
            </Link>
        </Button>
      </div>
    </aside>
  );
}
