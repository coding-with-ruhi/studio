
"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, AlertTriangle, CheckCircle, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

const notifications = [
    {
        type: "tip",
        title: "Budget Set Successfully!",
        message: "Your ₹5,000 pocket money has been split: ₹1,500 for investments and ₹3,500 for expenses.",
        time: "about 22 hours ago",
        icon: Lightbulb
    },
    {
        type: "alert",
        title: "Clothes Budget Alert!",
        message: "You've used 136% of your clothes budget. Only ₹-265.00 remaining.",
        time: "about 22 hours ago",
        icon: AlertTriangle
    },
    {
        type: "alert",
        title: "Food Budget Alert!",
        message: "You've used 163% of your food budget. Only ₹-775.00 remaining.",
        time: "about 22 hours ago",
        icon: AlertTriangle
    },
     {
        type: "tip",
        title: "Smart Money Tip",
        message: "Keep tracking your expenses and stay within your budget!",
        time: "about 23 hours ago",
        icon: Lightbulb
    },
];

const notificationConfig = {
    tip: {
        borderColor: "border-l-green-400",
        iconColor: "text-green-400",
        badgeVariant: "default" as "default",
        badgeText: "Tip"
    },
    alert: {
        borderColor: "border-l-red-500",
        iconColor: "text-red-500",
        badgeVariant: "destructive" as "destructive",
        badgeText: "Alert"
    }
}


export default function NotificationsPage() {
  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold font-headline flex items-center gap-2"><Bell /> Notifications</h1>
        <Badge variant="outline">{notifications.length} Unread</Badge>
      </div>
      <div className="space-y-4">
        {notifications.map((notification, index) => {
            const config = notificationConfig[notification.type as keyof typeof notificationConfig];
            return (
                <Card key={index} className={cn("border-l-4", config.borderColor)}>
                    <CardContent className="p-4 grid grid-cols-[auto_1fr_auto] items-start gap-4">
                        <div className="pt-1">
                            <notification.icon className={cn("h-5 w-5", config.iconColor)} />
                        </div>
                        <div className="space-y-1">
                            <p className="font-semibold">{notification.title}</p>
                            <p className="text-sm text-muted-foreground">{notification.message}</p>
                            <p className="text-xs text-muted-foreground/70">{notification.time}</p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                             <Badge variant={config.badgeVariant}>{config.badgeText}</Badge>
                             <button className="text-muted-foreground hover:text-foreground">
                                <CheckCircle className="h-4 w-4" />
                             </button>
                        </div>
                    </CardContent>
                </Card>
            )
        })}
      </div>
    </AppLayout>
  );
}
