
"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Activity, Zap, Timer, AlertCircle, Play, Settings2, BarChart } from 'lucide-react';
import { 
  BarChart as RechartsBar, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const signalData = [
  { lane: 'North', queue: 45, green: 30 },
  { lane: 'South', queue: 12, green: 10 },
  { lane: 'East', queue: 85, green: 60 },
  { lane: 'West', queue: 30, green: 25 },
];

export default function IntelligentSignalsPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Zap className="h-8 w-8 text-primary" />
            Intelligent Dynamic Signals
          </h1>
          <p className="text-muted-foreground">Real-time dynamic switching based on queue length and density</p>
        </div>
        <Badge variant="outline" className="border-primary/20 bg-primary/5 px-4 py-2 animate-pulse">
          <Activity className="h-4 w-4 mr-2 text-primary" />
          Dynamic Mode: ACTIVE
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Lane Queue Analysis</CardTitle>
                <CardDescription>Real-time vehicle count per lane</CardDescription>
              </div>
              <Button size="sm" variant="outline" className="border-white/10 gap-2">
                <Settings2 className="h-4 w-4" /> Calibration
              </Button>
            </CardHeader>
            <CardContent className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsBar data={signalData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" horizontal={true} vertical={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="lane" type="category" stroke="#ffffff20" fontSize={12} width={60} />
                  <Tooltip 
                    cursor={{fill: '#ffffff05'}}
                    contentStyle={{ backgroundColor: '#1F1D27', border: '1px solid #ffffff10' }}
                  />
                  <Bar dataKey="queue" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} barSize={30} />
                </RechartsBar>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase">
                  <div className="h-3 w-3 bg-primary rounded-sm" /> Waiting Vehicles
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline">Early Switching Optimization</CardTitle>
              <CardDescription>Preventing unnecessary waiting at empty intersections</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-accent/20 rounded-lg">
                    <Timer className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-accent">Optimization Active</p>
                    <p className="text-xs text-muted-foreground">South Lane empty. Green signal switched to East Lane 25s early.</p>
                  </div>
                </div>
                <Badge className="bg-accent text-accent-foreground">Saved 25s</Badge>
              </div>
              <p className="text-[10px] text-muted-foreground italic">AI continuous monitoring ensures green signals are extended for busy lanes and shortened when cleared.</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-400" />
                Mismanagement Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-red-400/5 border border-red-400/10 rounded-lg space-y-1">
                <p className="text-xs font-bold text-red-400">Manual Override Detected</p>
                <p className="text-[10px] text-muted-foreground">Intersection 12 (Central Square) is causing inefficient flow. AI suggests resetting to Dynamic Mode.</p>
                <Button variant="ghost" className="h-6 text-[10px] p-0 text-red-400 hover:text-red-300">Reset Signal</Button>
              </div>
              <div className="p-3 bg-white/5 border border-white/5 rounded-lg space-y-1 opacity-50">
                <p className="text-xs font-bold">Peak Management</p>
                <p className="text-[10px] text-muted-foreground">Coordinated cycle across 4 nodes syncing for 18:00 rush.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border border-primary/20">
            <CardHeader>
              <CardTitle className="text-sm font-headline text-primary flex items-center gap-2">
                <BarChart className="h-4 w-4" /> Efficiency Score
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center py-6">
              <div className="text-5xl font-black text-primary font-headline">94%</div>
              <p className="text-xs text-muted-foreground mt-2">Reduction in unnecessary wait time</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
