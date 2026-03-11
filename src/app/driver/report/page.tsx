"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Camera, MapPin, CheckCircle2, ChevronLeft, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function DriverReportPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast({
        title: "Report Submitted",
        description: "Your complaint has been logged and sent to authorities.",
      });
      router.push('/driver/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col items-center">
      <div className="w-full max-w-md space-y-6">
        <header className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon">
            <Link href="/driver/dashboard">
              <ChevronLeft className="h-6 w-6" />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold font-headline">Report Road Issue</h1>
        </header>

        <form onSubmit={handleSubmit}>
          <Card className="bg-card border-white/5 overflow-hidden shadow-2xl">
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-4">
                <div className="aspect-video rounded-xl bg-secondary/50 border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-secondary/80 transition-all">
                  <div className="p-3 rounded-full bg-primary/20 text-primary">
                    <Camera className="h-8 w-8" />
                  </div>
                  <p className="text-sm font-medium">Capture or Upload Photo</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Issue Type</Label>
                  <select 
                    id="type"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option>Pothole</option>
                    <option>Damaged Signal</option>
                    <option>Road Blockage</option>
                    <option>Encroachment</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location Tagging</Label>
                  <div className="flex gap-2">
                    <Input id="location" placeholder="Current location..." className="bg-secondary/50" defaultValue="7th Cross, Central Avenue" />
                    <Button type="button" size="icon" variant="secondary" className="bg-primary/20 text-primary shrink-0">
                      <MapPin className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="desc">Description</Label>
                  <Textarea 
                    id="desc" 
                    placeholder="Provide details about the issue..." 
                    className="bg-secondary/50 min-h-[100px]"
                    required
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white gap-2" disabled={submitting}>
                {submitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent animate-spin rounded-full" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    Submit Report
                  </>
                )}
              </Button>
            </CardFooter>
          </Card>
        </form>

        <div className="p-4 bg-accent/5 border border-accent/20 rounded-xl flex items-start gap-4">
          <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            AI will automatically prioritize your report based on traffic density and severity. You will be notified when authorities take action.
          </p>
        </div>
      </div>
    </div>
  );
}
