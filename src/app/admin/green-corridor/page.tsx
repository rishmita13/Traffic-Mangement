"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Siren, Car, MapPin, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { summarizeGreenCorridorIncident } from '@/ai/flows/green-corridor-incident-summaries';
import { useToast } from '@/hooks/use-toast';

export default function GreenCorridorPage() {
  const { toast } = useToast();
  const [summarizing, setSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const activeIncidents = [
    { id: 'GC-901', vehicle: 'Ambulance', plate: 'EM-4021', loc: 'North Bridge', status: 'In Progress', clearance: '70%' },
    { id: 'GC-902', vehicle: 'Fire Truck', plate: 'FT-9912', loc: 'Central St', status: 'Cleared', clearance: '100%' },
  ];

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const result = await summarizeGreenCorridorIncident({
        incidentId: 'GC-902',
        emergencyVehicleType: 'Fire Truck',
        routeEntered: true,
        clearanceStatus: 'Fully Cleared',
        clearanceDurationSeconds: 45,
        violations: [
          {
            vehicleNumberPlate: 'NY-AB-1234',
            imageEvidenceUri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==',
            violationLocation: 'Central St Intersection',
            violationTimestamp: new Date().toISOString()
          }
        ]
      });
      setSummary(result);
      toast({ title: "Incident Summary Generated", description: "AI analysis complete." });
    } catch (err) {
      toast({ variant: 'destructive', title: "Error", description: "Failed to generate summary." });
    } finally {
      setSummarizing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
          <Siren className="h-8 w-8 text-primary" />
          AI Green Corridor
        </h1>
        <p className="text-muted-foreground">Emergency vehicle path clearance and violation enforcement</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-white/5">
          <CardHeader>
            <CardTitle className="font-headline">Active Emergency Routes</CardTitle>
            <CardDescription>Live detection via CCTV and Driver App</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeIncidents.map((inc, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <Siren className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold">{inc.vehicle} ({inc.plate})</h4>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {inc.loc}
                      </p>
                    </div>
                  </div>
                  <Badge className={inc.status === 'Cleared' ? 'bg-green-500' : 'bg-primary'}>{inc.status}</Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Clearance Status</span>
                    <span>{inc.clearance}</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent transition-all duration-1000" 
                      style={{ width: inc.clearance }} 
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 border-white/10">Track Path</Button>
                  <Button size="sm" className="flex-1 bg-primary text-white" onClick={handleSummarize}>AI Summary</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-white/5 h-full">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              AI Incident Report
            </CardTitle>
            <CardDescription>Automated summary for enforcement authorities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 min-h-[300px] flex flex-col justify-center">
            {summarizing ? (
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <p>Analyzing CCTV data and violations...</p>
              </div>
            ) : summary ? (
              <div className="prose prose-invert text-sm max-w-none bg-white/5 p-6 rounded-xl border border-primary/20 leading-relaxed">
                {summary}
              </div>
            ) : (
              <div className="text-center text-muted-foreground flex flex-col items-center gap-4">
                <CheckCircle2 className="h-12 w-12 opacity-10" />
                <p>Select an incident to generate an AI-powered summary report.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-white/5">
        <CardHeader>
          <CardTitle className="font-headline">Recent Violations</CardTitle>
          <CardDescription>ANPR captured vehicles failing to clear lanes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase border-b border-white/5">
                <tr>
                  <th className="px-6 py-3">Vehicle Plate</th>
                  <th className="px-6 py-3">Location</th>
                  <th className="px-6 py-3">Timestamp</th>
                  <th className="px-6 py-3">Evidence</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { plate: 'NY-AB-1234', loc: 'North Bridge Junction', time: '14:22:10', status: 'Fine Issued' },
                  { plate: 'CA-XZ-9871', loc: 'Downtown Tunnel', time: '14:15:45', status: 'Pending Review' },
                ].map((v, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-accent">{v.plate}</td>
                    <td className="px-6 py-4">{v.loc}</td>
                    <td className="px-6 py-4">{v.time}</td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary underline p-0">View Image</Button>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="border-white/10">{v.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
