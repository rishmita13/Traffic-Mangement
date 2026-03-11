
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building2, MapPin, AlertTriangle, Sparkles, RefreshCw, Eye, CheckCircle2 } from 'lucide-react';
import { recommendInfrastructure, type InfrastructureRecommendationOutput } from '@/ai/flows/infrastructure-recommendation-generation';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function InfrastructureGapPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<InfrastructureRecommendationOutput | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const cctvFeeds = PlaceHolderImages.filter(img => img.id.startsWith('cctv')).map(img => img.imageUrl);
      const res = await recommendInfrastructure({
        cctvFeedDataUris: [cctvFeeds[0] || 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=='],
        trafficDensityData: "High traffic on 4-lane roads with frequent pedestrian conflict.",
        roadInfrastructureDescription: "Existing 4-lane road missing signals at 5th and 7th Cross.",
        pedestrianActivityDescription: "Abrupt crossing behavior detected every 10 minutes."
      });
      setReport(res);
      toast({ title: "Analysis Complete", description: "AI has identified infrastructure gaps." });
    } catch (err) {
      toast({ variant: 'destructive', title: "Error", description: "Failed to run gap analysis." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Building2 className="h-8 w-8 text-primary" />
            Infrastructure Gap AI
          </h1>
          <p className="text-muted-foreground">AI detection of missing signals and dangerous crossing zones</p>
        </div>
        <Button 
          onClick={handleGenerate} 
          disabled={loading}
          className="bg-primary text-white gap-2"
        >
          {loading ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          Run Gap Analysis
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Detection Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <p className="text-xs text-muted-foreground uppercase">Unmanaged 4-Lane Crossings</p>
                <p className="text-3xl font-bold">12</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <p className="text-xs text-muted-foreground uppercase">Pedestrian-Road Conflicts</p>
                <p className="text-3xl font-bold">High</p>
              </div>
              <p className="text-[10px] text-muted-foreground italic">AI monitors CCTV for abrupt crossing behavior that disrupts flow.</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-accent/20 border-dashed">
            <CardHeader>
              <CardTitle className="text-sm font-headline uppercase tracking-widest text-accent">Mapping Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>API-Agnostic Layer: Active (MapMyIndia)</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline">AI Recommendations</CardTitle>
              <CardDescription>Data-driven suggestions for safety improvements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!report && !loading && (
                <div className="h-64 flex flex-col items-center justify-center text-muted-foreground border border-dashed border-white/10 rounded-xl">
                  <Eye className="h-12 w-12 opacity-10 mb-2" />
                  <p>Click "Run Gap Analysis" to scan city data.</p>
                </div>
              )}

              {loading && (
                <div className="h-64 flex flex-col items-center justify-center animate-pulse">
                  <RefreshCw className="h-12 w-12 animate-spin text-primary mb-2" />
                  <p className="font-headline text-primary">AI Analyzing CCTV Feeds...</p>
                </div>
              )}

              {report && (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                  {report.recommendations.map((rec, i) => (rec && (
                    <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 flex gap-4">
                      <div className="p-2 h-fit rounded-lg bg-primary/20">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold">{rec.location}</h4>
                          <Badge className={rec.severityRating === 'high' ? 'bg-red-500' : 'bg-orange-500'}>
                            {rec.severityRating.toUpperCase()} Priority
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{rec.justification}</p>
                        <Badge variant="outline" className="border-primary/50 text-primary">
                          {rec.type.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                  )))}
                  <div className="p-6 bg-primary/10 border border-primary/20 rounded-xl">
                    <h5 className="font-bold text-primary mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4" /> Summary Insight
                    </h5>
                    <p className="text-sm italic text-muted-foreground">{report.summary}</p>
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
