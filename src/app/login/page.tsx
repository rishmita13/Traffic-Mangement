"use client"

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Activity, ShieldCheck, CarFront } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function LoginPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  const role = searchParams.get('role') || 'driver';
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const isAdmin = role === 'admin';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Auth & Location Permission
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Login Successful",
        description: `Welcome back, ${formData.fullName || 'User'}. Location access granted.`,
      });
      router.push(isAdmin ? '/admin/dashboard' : '/driver/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-primary/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-accent/10 blur-[120px] rounded-full" />

      <Card className="w-full max-w-md bg-card/80 backdrop-blur-xl border-white/10 shadow-2xl relative z-10">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
            {isAdmin ? <ShieldCheck className="h-6 w-6 text-primary" /> : <CarFront className="h-6 w-6 text-primary" />}
          </div>
          <div>
            <CardTitle className="text-2xl font-headline">{isAdmin ? 'Admin Portal' : 'Driver Portal'}</CardTitle>
            <CardDescription>Enter your credentials to access Veloce</CardDescription>
          </div>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input 
                id="fullName" 
                placeholder="John Doe" 
                required 
                className="bg-secondary/50"
                value={formData.fullName}
                onChange={e => setFormData({...formData, fullName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input 
                id="phone" 
                type="tel" 
                placeholder="+1 (555) 000-0000" 
                required 
                className="bg-secondary/50"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password / OTP</Label>
              <Input 
                id="password" 
                type="password" 
                required 
                className="bg-secondary/50"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <input type="checkbox" id="location" required className="rounded border-white/20 bg-secondary/50" defaultChecked />
              <label htmlFor="location">Grant persistent location access for traffic data</label>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white" disabled={loading}>
              {loading ? 'Authenticating...' : 'Login Now'}
            </Button>
            <div className="text-sm text-center">
              {isAdmin ? (
                <Link href="/login?role=driver" className="text-accent hover:underline">Login as Driver instead</Link>
              ) : (
                <Link href="/login?role=admin" className="text-primary hover:underline">Login as Administrator instead</Link>
              )}
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
