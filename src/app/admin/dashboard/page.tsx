
"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CCTVGrid } from '@/components/dashboard/CCTVGrid';
import { 
  Activity, 
  Siren, 
  Zap, 
  ShieldAlert, 
  CloudRain, 
  Map as MapIcon, 
  BrainCircuit,
  Navigation,
  CheckCircle2,
  Building2
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const trafficData = [
  { name: '06:00', volume: 400 },
  { name: '08:00', volume: 1200 },
  { name: '10:00', volume: 800 },
  { name: '12:00', volume: 950 },
  { name: '14:00', volume: 850 },
  { name: '16:00', volume: 1400 },
  { name: '18:00', volume: 1600 },
  { name: '20:00', volume: 900 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black font-headline tracking-tighter text-white">Veloce Command</h1>
          <p className="text-muted-foreground text-lg">Central Intelligence Hub for Urban Mobility</p>
        </div>
        <div className="flex gap-4">
          <Badge variant="outline" className="px-4 py-2 border-primary/20 bg-primary/10 flex items-center gap-2">
            <BrainCircuit className="h-4 w-4 text-primary" />
            <span>AI Models: <strong>Synchronized</strong></span>
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
        {/* Window 1: Traffic Management and Control */}
        <Card className="bg-card/30 border-white/5 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col">
          <CardHeader className="bg-primary/5 border-b border-white/5">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                  <Activity className="h-6 w-6 text-primary" />
                  Traffic Management & Control
                </CardTitle>
                <CardDescription>RL Signal Optimization & Safety Enforcement</CardDescription>
              </div>
              <Badge className="bg-primary text-white">Active</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6 overflow-y-auto">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Navigation className="h-4 w-4" /> Live AI Monitoring
              </h3>
              <CCTVGrid />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Zap className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase">Dynamic Signals</span>
                </div>
                <p className="text-2xl font-black">94%</p>
                <p className="text-[10px] text-muted-foreground">Efficiency Index</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                <div className="flex items-center gap-2 text-accent">
                  <CloudRain className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase">Weather Mode</span>
                </div>
                <p className="text-lg font-bold">Rain Mode: Active</p>
                <p className="text-[10px] text-muted-foreground">LSTM Predictive Buffer +45s</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-red-400/5 border border-red-400/20 space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold uppercase flex items-center gap-2 text-red-400">
                  <ShieldAlert className="h-4 w-4" /> Reckless Detection
                </h4>
                <Link href="/admin/reckless-driving">
                  <Button variant="ghost" size="sm" className="h-6 text-[10px] p-0 text-red-400">View All</Button>
                </Link>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Wrong Side Driving</span>
                  <span className="text-white font-bold">2 Cases</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Encroachment Alerts</span>
                  <span className="text-white font-bold">14 Reported</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <MapIcon className="h-4 w-4" /> Digital Twin Optimization
              </h3>
              <div className="h-[150px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trafficData}>
                    <defs>
                      <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="name" stroke="#ffffff20" fontSize={10} hide />
                    <YAxis stroke="#ffffff20" fontSize={10} hide />
                    <Tooltip contentStyle={{ backgroundColor: '#1F1D27', border: '1px solid #ffffff10' }} />
                    <Area type="monotone" dataKey="volume" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorVolume)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Window 2: Green Corridor */}
        <Card className="bg-card/30 border-white/5 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col">
          <CardHeader className="bg-accent/5 border-b border-white/5">
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                  <Siren className="h-6 w-6 text-accent" />
                  Green Corridor
                </CardTitle>
                <CardDescription>Emergency Path Clearance & Enforcement</CardDescription>
              </div>
              <Badge className="bg-accent text-accent-foreground">Priority Mode</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6 overflow-y-auto">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Activity className="h-4 w-4" /> Active Emergency Routes
              </h3>
              <div className="p-5 rounded-xl bg-accent/10 border border-accent/20 space-y-4 animate-pulse-cyan">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-full bg-accent/20 text-accent">
                      <Siren className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Ambulance GC-901</p>
                      <p className="text-xs opacity-70">En Route: Suburb North &rarr; Tech Hub</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-accent text-accent">In Transit</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs mb-1 font-bold">
                    <span>Path Clearance</span>
                    <span>70%</span>
                  </div>
                  <div className="w-full h-2 bg-accent/20 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[70%] transition-all duration-1000" />
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-[10px] leading-relaxed">
                  <span className="text-accent font-bold">Directional Siren:</span> Activated at Signal 04. Instructions broadcasted to nearby vehicles.
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <ShieldAlert className="h-4 w-4" /> Enforcement Hub
              </h3>
              <div className="space-y-3">
                {[
                  { plate: 'NY-AB-1234', loc: 'North Bridge', status: 'Fine Issued', time: '14:22' },
                  { plate: 'CA-XZ-9871', loc: 'Central St', status: 'Reviewing', time: '14:15' },
                ].map((v, i) => (
                  <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-primary/10 text-primary font-mono font-bold text-xs">{v.plate}</div>
                      <div>
                        <p className="text-xs font-bold">{v.loc}</p>
                        <p className="text-[10px] text-muted-foreground">{v.time}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[10px] border-white/10">{v.status}</Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-primary/5 border border-primary/20 space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <CheckCircle2 className="h-4 w-4" />
                AI Analysis Summary
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed italic">
                "92% of emergency vehicles experienced zero-stop travel today. Automated clearance has reduced response times by an average of 14.5 seconds."
              </p>
              <Link href="/admin/green-corridor" className="block">
                <Button className="w-full bg-primary text-white text-xs h-8">Full Incident Audit</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Signal Sync', val: 'Active', icon: Activity, color: 'text-primary' },
          { label: 'Avg. Delay', val: '14s', icon: Zap, color: 'text-accent' },
          { label: 'Safety Index', val: '94.2', icon: ShieldAlert, color: 'text-green-400' },
          { label: 'Node Status', val: 'Optimized', icon: Building2, color: 'text-primary' },
        ].map((stat, i) => (
          <Card key={i} className="bg-white/5 border-white/5">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-bold">{stat.label}</p>
                <p className="text-lg font-black text-white">{stat.val}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
