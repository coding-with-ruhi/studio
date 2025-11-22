"use client";

import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export default function ProfilePage() {
    const largeAvatar = PlaceHolderImages.find(p => p.id === 'student-avatar-large');

  return (
    <AppLayout>
      <h1 className="text-2xl font-bold font-headline">Your Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>Update your personal information and preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                    <AvatarImage src={largeAvatar?.imageUrl} alt={largeAvatar?.description} data-ai-hint={largeAvatar?.imageHint} />
                    <AvatarFallback>SK</AvatarFallback>
                </Avatar>
                <Button variant="outline">Change Photo</Button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Student Kumar" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" defaultValue="student.k@example.com" disabled />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="password">New Password</Label>
                <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <div className="flex gap-2">
              <Button>Update Profile</Button>
               <Button variant="destructive" asChild>
                  <Link href="/">Logout</Link>
              </Button>
            </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
