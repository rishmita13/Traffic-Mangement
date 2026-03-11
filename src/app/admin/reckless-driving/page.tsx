
"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShieldAlert, MapPin, Camera, AlertTriangle, TrafficCone, FileText, Search, Zap } from 'lucide-react';
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  ZAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const heatmapData = [
  { x: 10, y: 30, z: 200, name: 'Main & 5th' },
  { x: 45, y: 80, z: 100, name: 'Tunnel Exit' },
  { x: 70, y: 20, z: 150, name: 'North Bridge' },
  { x: 30, y: 60, z: 300, name: 'Central Hub' },
];

export default function SafetyEnforcementPage() {
  const violations = [
    { type: 'Wrong Side Driving', plate: 'NY-BA-291', loc: 'West Tunnel', time: '14:22', severity: 'High' },
    { type: 'Illegal U-Turn', plate: 'CA-XZ-981', loc: '7th Avenue', time: '14:18', severity: 'Medium' },
    { type: 'Abrupt Lane Change', plate: 'TX-MM-112', loc: 'Bridge Road', time: '14:15', severity: 'Low' },
  ];

  const infraIssues = [
    { type: 'Pothole', loc: '5th Cross Junction', status: 'Reported', priority: 'High' },
    { type: 'Damaged Signal', loc: 'Market St', status: 'Reviewing', priority: 'Medium' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <ShieldAlert className="h-8 w-8 text-primary" />
            Safety & Infrastructure AI
          </h1>
          <p className="text-muted-foreground">Detection of reckless driving and road condition monitoring</p>
        </div>
        <Button className="bg-primary text-white gap-2">
          <FileText className="h-4 w-4" /> Export Safety Audit
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-400" />
                Live Reckless Alerts
              </CardTitle>
              <CardDescription>Automated ANPR and movement pattern analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {violations.map((v, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-2 group hover:border-red-400/50 transition-all">
                  <div className="flex justify-between items-center">
                    <Badge variant="outline" className={cn(
                      "text-[10px] border-white/10",
                      v.severity === 'High' ? 'text-red-400' : 'text-yellow-400'
                    )}>
                      {v.severity} Severity
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">{v.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <div>
                      <h4 className="font-bold text-sm">{v.type}</h4>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {v.loc}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-accent font-bold text-sm">{v.plate}</p>
                      <Button variant="ghost" size="sm" className="h-6 p-0 text-[10px] text-primary">View Evidence</Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                <TrafficCone className="h-5 w-5 text-yellow-400" />
                Infrastructure Gaps
              </CardTitle>
              <CardDescription>Detection of potholes and road digging</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {infraIssues.map((issue, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded bg-yellow-400/10 text-yellow-400">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{issue.type}</p>
                      <p className="text-[10px] text-muted-foreground">{issue.loc}</p>
                    </div>
                  </div>
                  <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">AI Detected</Badge>
                </div>
              ))}
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl space-y-2">
                <p className="text-xs text-muted-foreground">Citizen/Auth reporting module: 5 active cases prioritized by severity.</p>
                <Button size="sm" className="w-full text-[10px] h-7 bg-primary text-white">Report Road Issue</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-card border-white/5 h-fit">
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                <Search className="h-5 w-5 text-accent" />
                Violation Heatmap
              </CardTitle>
              <CardDescription>Identifying high-risk accident-prone zones</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                  <XAxis type="number" dataKey="x" hide />
                  <YAxis type="number" dataKey="y" hide />
                  <ZAxis type="number" dataKey="z" range={[50, 400]} />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{ backgroundColor: '#1F1D27', border: '1px solid #ffffff10' }}
                  />
                  <Scatter name="Risk Areas" data={heatmapData} fill="hsl(var(--primary))" />
                </ScatterChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-2">
                <p className="text-[10px] text-muted-foreground italic text-center">Bubble size represents frequency of reckless driving incidents detected by AI.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border border-primary/20">
            <CardHeader>
              <CardTitle className="text-sm font-headline text-primary flex items-center gap-2">
                <ShieldAlert className="h-4 w-4" /> Enforcement Insight
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground leading-relaxed">
                92% of detected reckless driving occurrences have been automatically logged with evidence. Violation heatmap shows high-risk buildup on the South expressway exit.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
