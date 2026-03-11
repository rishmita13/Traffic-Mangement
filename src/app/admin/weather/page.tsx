
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { CloudRain, Activity, Zap, Droplets, AlertTriangle } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '@/lib/utils';

const predictionData = [
  { time: '14:45', predicted: 80, actual: 82 },
  { time: '14:50', predicted: 85, actual: 88 },
  { time: '14:55', predicted: 120, actual: 0 },
  { time: '15:00', predicted: 140, actual: 0 },
  { time: '15:05', predicted: 110, actual: 0 },
];

export default function WeatherAdaptivePage() {
  const [rainMode, setRainMode] = useState(true);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <CloudRain className="h-8 w-8 text-primary" />
            Weather-Adaptive Control
          </h1>
          <p className="text-muted-foreground">LSTM-based predictive stabilization for adverse conditions</p>
        </div>
        <div className="flex items-center gap-3 p-2 bg-primary/10 border border-primary/20 rounded-xl px-4">
          <div className="space-y-0.5">
            <p className="text-[10px] uppercase font-bold text-primary">Rain Mode</p>
            <p className="text-xs text-muted-foreground">Auto-adjust signals</p>
          </div>
          <Switch checked={rainMode} onCheckedChange={setRainMode} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Condition', val: 'Heavy Rain', icon: CloudRain, color: 'text-primary' },
          { label: 'Visibility', val: 'Low (400m)', icon: Activity, color: 'text-yellow-400' },
          { label: 'Signal Buffer', val: '+45s', icon: Zap, color: 'text-accent' },
          { label: 'LSTM Status', val: 'Syncing', icon: Droplets, color: 'text-green-400' },
        ].map((stat, i) => (
          <Card key={i} className="bg-card border-white/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-xl font-bold">{stat.val}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline">LSTM Traffic Density Forecast</CardTitle>
              <CardDescription>Predictive density modeling (Next 20 Minutes)</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={predictionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="time" stroke="#ffffff20" fontSize={10} />
                  <YAxis stroke="#ffffff20" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#1F1D27', border: '1px solid #ffffff10' }} />
                  <Line type="monotone" dataKey="predicted" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ fill: 'hsl(var(--primary))' }} />
                  <Line type="monotone" dataKey="actual" stroke="hsl(var(--accent))" strokeDasharray="5 5" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase">
                  <div className="h-1 w-4 bg-primary" /> LSTM Predicted
                </div>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground uppercase">
                  <div className="h-1 w-4 bg-accent border-dashed border-t" /> Real-time Actual
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Pothole Risk Heatmap</CardTitle>
              <CardDescription>Waterlogged areas affecting flow</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { loc: 'Intersection 5th Ave', risk: 'Severe', color: 'text-red-400' },
                { loc: 'Expressway Tunnel', risk: 'Moderate', color: 'text-yellow-400' },
              ].map((risk, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                  <div>
                    <p className="text-sm font-bold">{risk.loc}</p>
                    <p className="text-xs text-muted-foreground">Slow switching mode: ACTIVE</p>
                  </div>
                  <Badge variant="outline" className={cn("border-white/10", risk.color)}>{risk.risk}</Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full text-xs border-white/10 mt-2">View Full Heatmap</Button>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border border-primary/20">
            <CardHeader>
              <CardTitle className="text-sm font-headline text-primary flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" /> Stability Advisory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">
                LSTM detects potential congestion buildup on Sector-B in 12 mins. Coordinated signal control has been initiated to redistribute traffic pressure to Ring Road.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
