"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Footprints, Building2, School, Activity, MapPin, Zap, UserCheck } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const zoneData = [
  { name: '08:00', students: 450, vehicles: 120 },
  { name: '09:00', students: 120, vehicles: 350 },
  { name: '12:00', students: 300, vehicles: 200 },
  { name: '15:00', students: 550, vehicles: 150 },
  { name: '18:00', students: 50, vehicles: 450 },
];

export default function SmartZonesPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Zap className="h-8 w-8 text-primary" />
            Smart Zone Priority
          </h1>
          <p className="text-muted-foreground">Pedestrian vs. Vehicle adaptive density control</p>
        </div>
        <Badge variant="outline" className="px-4 py-2 border-primary/20 bg-primary/5 animate-pulse">
          <Activity className="h-4 w-4 mr-2 text-primary" />
          Predictive Peak Mode: Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-card border-white/5">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <School className="h-5 w-5 text-accent" />
              School Zone: Lincoln Academy
            </CardTitle>
            <CardDescription>Pedestrian Priority Mode active until 15:45</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent/20 rounded-full">
                  <Footprints className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Pedestrian Density</p>
                  <p className="text-xl font-bold">High (350+ detected)</p>
                </div>
              </div>
              <Badge className="bg-accent text-accent-foreground">Crossing Active</Badge>
            </div>

            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={zoneData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff50" fontSize={10} />
                  <YAxis stroke="#ffffff50" fontSize={10} />
                  <Tooltip 
                    cursor={{fill: '#ffffff10'}}
                    contentStyle={{ backgroundColor: '#1F1D27', border: '1px solid #ffffff10' }}
                  />
                  <Bar dataKey="students" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="vehicles" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-2">
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <div className="h-2 w-2 bg-accent rounded-full" /> Pedestrians
                </div>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <div className="h-2 w-2 bg-primary rounded-full" /> Vehicles
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Automatic Enforcement</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 bg-red-400/10 border border-red-400/20 rounded-lg text-xs">
                  <p className="text-red-400 font-bold">Illegal Parking</p>
                  <p>2 vehicles detected</p>
                </div>
                <div className="p-3 bg-orange-400/10 border border-orange-400/20 rounded-lg text-xs">
                  <p className="text-orange-400 font-bold">Lane Blockage</p>
                  <p>Cleared at 14:10</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-white/5">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              Corporate Hub: North Tech Park
            </CardTitle>
            <CardDescription>Vehicle Priority Mode active during shift transitions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/20 rounded-full">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Congestion Index</p>
                  <p className="text-xl font-bold">Level 4 - Moderate</p>
                </div>
              </div>
              <Badge variant="outline" className="border-primary/50 text-primary">Smart Sync Enabled</Badge>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Green Ext.', val: '+45s', icon: Zap },
                { label: 'Sync Score', val: '92%', icon: UserCheck },
                { label: 'Clearance', val: '12m', icon: Clock },
              ].map((s, i) => (
                <div key={i} className="text-center p-3 rounded-lg bg-white/5">
                  <s.icon className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                  <p className="text-[10px] text-muted-foreground uppercase">{s.label}</p>
                  <p className="font-bold text-sm">{s.val}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium">Predicted Clearance</h4>
              <div className="relative h-12 flex items-center">
                <div className="absolute inset-0 bg-primary/10 rounded-lg border border-primary/20" />
                <div className="relative flex-1 px-4 flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">Current Delay: 8 mins</span>
                  <span className="text-xs text-accent font-bold">Est. Normal: 15:20 (12m)</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-white/5">
        <CardHeader>
          <CardTitle className="font-headline">Live Congestion Heatmap</CardTitle>
          <CardDescription>Visualizing traffic bottlenecks in designated smart zones</CardDescription>
        </CardHeader>
        <CardContent className="h-[400px]">
          <div className="map-container relative">
            {/* Simulation of a heatmap on a dark map */}
            <div className="absolute inset-0 bg-[#0f0e13]" />
            <div className="absolute top-1/4 left-1/3 w-24 h-24 bg-red-500/30 blur-3xl animate-pulse" />
            <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-orange-500/20 blur-3xl" />
            <div className="absolute bottom-1/3 left-1/4 w-16 h-16 bg-accent/20 blur-3xl" />
            
            {/* Map UI overlays */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <Button size="icon" variant="secondary" className="bg-black/40 backdrop-blur-md">
                <MapPin className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="absolute bottom-4 left-4 p-4 glass-panel rounded-lg space-y-2 max-w-xs">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Legend</p>
              <div className="flex gap-2 items-center text-[10px]">
                <div className="h-2 w-8 bg-gradient-to-r from-green-500 via-orange-500 to-red-500 rounded" />
                <span>Low &rarr; Severe</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { Clock } from 'lucide-react';
