"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Map, Play, RefreshCw, AlertTriangle, Route, Info } from 'lucide-react';
import { digitalTwinSimulationAnalysisReport, type DigitalTwinSimulationAnalysisReportOutput } from '@/ai/flows/digital-twin-simulation-analysis-report';
import { useToast } from '@/hooks/use-toast';

export default function DigitalTwinPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<DigitalTwinSimulationAnalysisReportOutput | null>(null);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await digitalTwinSimulationAnalysisReport({
        closedRoads: ['Main Street (Blocks 2-5)', 'Oak Avenue Intersection'],
        simulationReason: 'Annual City Marathon Event',
        currentTrafficData: 'Moderate flow, peak morning volumes expected.',
        currentWeatherConditions: 'Clear sky, high visibility.',
        affectedAreas: ['Downtown Hub', 'South Suburban Crossing']
      });
      setReport(res);
      toast({ title: "Simulation Complete", description: "AI has predicted traffic impacts." });
    } catch (err) {
      toast({ variant: 'destructive', title: "Simulation Failed", description: "Could not analyze closure." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Map className="h-8 w-8 text-primary" />
          Digital Twin Simulation
        </h1>
        <p className="text-muted-foreground">Predict impacts of road closures and simulate urban events</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline">Simulation Parameters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Event Reason</Label>
                <Input placeholder="e.g. Marathon, Protest, Construction" className="bg-secondary/50" />
              </div>
              <div className="space-y-2">
                <Label>Roads to Close</Label>
                <div className="p-3 bg-white/5 border border-white/10 rounded-lg text-sm flex justify-between items-center">
                  <span>Main St & 5th Ave</span>
                  <Badge className="bg-primary/20 text-primary border-primary/30">Selected</Badge>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Duration (Hours)</Label>
                <Input type="number" defaultValue={4} className="bg-secondary/50" />
              </div>
              <Button 
                onClick={handleSimulate} 
                className="w-full bg-primary hover:bg-primary/90 text-white gap-2"
                disabled={loading}
              >
                {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                Run AI Simulation
              </Button>
            </CardContent>
          </Card>

          {report && (
            <Card className="bg-card border-primary/20 border">
              <CardHeader>
                <CardTitle className="text-sm font-headline uppercase tracking-widest text-primary">Severity Rating</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-6xl font-black text-primary font-headline">{report.severityRating}/5</div>
                <p className="text-muted-foreground mt-2">Congestion severity index</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card border-white/5 h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Simulation Insights</CardTitle>
                <CardDescription>AI predictions and alternative routing</CardDescription>
              </div>
              {report && (
                <Badge className="bg-accent text-accent-foreground">Generated Now</Badge>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              {!report && !loading && (
                <div className="h-[400px] flex flex-col items-center justify-center text-muted-foreground bg-white/5 rounded-xl border border-white/5 border-dashed">
                  <RefreshCw className="h-12 w-12 opacity-10 mb-4" />
                  <p>Configure parameters and run simulation to see results.</p>
                </div>
              )}

              {loading && (
                <div className="h-[400px] flex flex-col items-center justify-center text-primary animate-pulse">
                  <RefreshCw className="h-16 w-16 animate-spin mb-4" />
                  <p className="font-headline">Generating Digital Twin Report...</p>
                </div>
              )}

              {report && (
                <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-4">
                  <div className="p-6 rounded-xl bg-white/5 border border-white/5 space-y-2">
                    <h4 className="font-bold flex items-center gap-2 text-red-400">
                      <AlertTriangle className="h-4 w-4" /> Predicted Congestion Impact
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {report.predictedCongestionImpact}
                    </p>
                  </div>

                  <div className="p-6 rounded-xl bg-accent/5 border border-accent/20 space-y-2">
                    <h4 className="font-bold flex items-center gap-2 text-accent">
                      <Route className="h-4 w-4" /> Alternative Routing Strategy
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {report.alternativeRoutingStrategy}
                    </p>
                  </div>

                  <div className="p-6 rounded-xl bg-primary/5 border border-primary/20 space-y-2">
                    <h4 className="font-bold flex items-center gap-2 text-primary">
                      <Info className="h-4 w-4" /> Analysis Rationale
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground italic">
                      {report.rationale}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
