
"use client"

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CCTVGrid } from '@/components/dashboard/CCTVGrid';
import { 
  Video, 
  Activity, 
  AlertTriangle, 
  Car, 
  Truck, 
  Siren, 
  Eye, 
  Navigation,
  Search,
  Timer
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DetailedMonitoringPage() {
  const [anomalyDetected, setAnomalyDetected] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnomalyDetected(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const counts = [
    { label: 'Cars', val: 452, icon: Car, color: 'text-accent' },
    { label: 'Buses/Trucks', val: 24, icon: Truck, color: 'text-primary' },
    { label: 'Emergency', val: 1, icon: Siren, color: 'text-red-400' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Video className="h-8 w-8 text-primary" />
            Live AI Monitoring
          </h1>
          <p className="text-muted-foreground">Detailed vehicle detection, counting, and anomaly tracking</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="border-accent/20 text-accent bg-accent/5">
            <Eye className="h-4 w-4 mr-2" />
            Computer Vision Active
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {counts.map((c, i) => (
          <Card key={i} className="bg-card border-white/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className={cn("p-3 rounded-xl bg-white/5", c.color)}>
                  <c.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase">{c.label}</p>
                  <p className="text-2xl font-bold">{c.val}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        <Card className="bg-card border-white/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/5 text-accent">
                <Timer className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase">Flow Rate</p>
                <p className="text-2xl font-bold">85 vpm</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Detection Stream</CardTitle>
                <CardDescription>Live identification of vehicle types and lanes</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-primary gap-2">
                <Search className="h-4 w-4" /> Trace Object
              </Button>
            </CardHeader>
            <CardContent>
              <CCTVGrid />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className={cn(
            "bg-card transition-all duration-500",
            anomalyDetected ? "border-red-400/50 shadow-[0_0_20px_rgba(248,113,113,0.1)]" : "border-white/5"
          )}>
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                <AlertTriangle className={cn("h-5 w-5", anomalyDetected ? "text-red-400 animate-pulse" : "text-muted-foreground")} />
                Anomaly Detection
              </CardTitle>
              <CardDescription>Tracking abnormal standing vehicles</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {anomalyDetected ? (
                <div className="space-y-4 animate-in fade-in slide-in-from-top-4">
                  <div className="p-4 rounded-xl bg-red-400/10 border border-red-400/20 space-y-2">
                    <p className="text-sm font-bold text-red-400">Suspicious Stoppage</p>
                    <p className="text-xs text-muted-foreground">White SUV (Plate: NY-402) has been stationary for 120s in a no-standing zone.</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="destructive" className="flex-1 text-xs">Signal Emergency</Button>
                    <Button variant="outline" className="flex-1 text-xs">False Positive</Button>
                  </div>
                  <p className="text-[10px] text-muted-foreground italic">Possible accident or hit-and-run suspected. Monitoring for distress signals.</p>
                </div>
              ) : (
                <div className="h-32 flex flex-col items-center justify-center text-muted-foreground opacity-50">
                  <Activity className="h-8 w-8 mb-2" />
                  <p className="text-xs">No anomalies detected</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                <Navigation className="h-5 w-5 text-primary" />
                Flow Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-white/5 rounded-lg text-sm">
                <p className="font-bold">Intersection 04</p>
                <p className="text-xs text-muted-foreground">Actual flow exceeds predicted by 15%. Recommend signal cycle extension.</p>
              </div>
              <Button className="w-full text-xs bg-primary text-white">Apply Optimization</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
