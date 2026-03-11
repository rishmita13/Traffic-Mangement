"use client"

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CarFront, 
  MapPin, 
  AlertTriangle, 
  CloudRain, 
  Navigation, 
  Siren, 
  Camera,
  MessageSquareWarning,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { weatherImpactedTrafficAdvisory, type WeatherImpactedTrafficAdvisoryOutput } from '@/ai/flows/weather-impacted-traffic-advisory-flow';

export default function DriverDashboard() {
  const { toast } = useToast();
  const [advisory, setAdvisory] = useState<WeatherImpactedTrafficAdvisoryOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAdvisory() {
      try {
        const res = await weatherImpactedTrafficAdvisory({
          driverRouteOrigin: 'Suburb North',
          driverRouteDestination: 'Tech Hub Central',
          currentWeather: 'Light Drizzle',
          predictedWeather: 'Heavy rain in 30 minutes',
          trafficConditions: 'Congestion building on Expressway'
        });
        setAdvisory(res);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadAdvisory();
  }, []);

  const emergencyAlerts = [
    { type: 'Ambulance', distance: '500m behind', action: 'Move to Left Lane', time: 'Just Now' }
  ];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 space-y-6 pb-24">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold font-headline">Welcome, Alex</h1>
          <p className="text-sm text-muted-foreground">Nearby Status: <span className="text-accent">Smooth Flowing</span></p>
        </div>
        <Link href="/login" className="text-xs text-muted-foreground hover:underline">Sign Out</Link>
      </header>

      {/* Emergency Notification Banner */}
      {emergencyAlerts.map((alert, i) => (
        <div key={i} className="bg-primary/20 border border-primary/50 rounded-xl p-4 flex items-center justify-between animate-pulse-cyan">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary rounded-full">
              <Siren className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-bold text-lg leading-none">{alert.type} Approaching</p>
              <p className="text-sm opacity-80">{alert.distance} • {alert.action}</p>
            </div>
          </div>
          <Badge className="bg-primary text-white">Emergency</Badge>
        </div>
      ))}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Weather AI Advisory */}
        <Card className="bg-card border-white/5 overflow-hidden">
          <CardHeader className="bg-secondary/30">
            <CardTitle className="font-headline flex items-center gap-2">
              <CloudRain className="h-5 w-5 text-accent" />
              AI Weather Advisory
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {loading ? (
              <div className="h-24 flex items-center justify-center">
                <div className="h-6 w-6 border-2 border-accent border-t-transparent animate-spin rounded-full" />
              </div>
            ) : advisory ? (
              <>
                <p className="text-sm leading-relaxed">{advisory.advisoryText}</p>
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-accent">Cautionary Measures</h4>
                  <ul className="text-sm space-y-1">
                    {advisory.cautionaryMeasures.map((m, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">No active weather advisories.</p>
            )}
          </CardContent>
        </Card>

        {/* Nearby Status & Actions */}
        <div className="space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Navigation className="h-5 w-5 text-primary" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <Button asChild className="h-24 flex flex-col gap-2 bg-secondary/50 hover:bg-secondary border-white/5 border text-foreground">
                <Link href="/driver/report">
                  <Camera className="h-6 w-6 text-primary" />
                  <span>Report Issue</span>
                </Link>
              </Button>
              <Button className="h-24 flex flex-col gap-2 bg-secondary/50 hover:bg-secondary border-white/5 border text-foreground">
                <MapPin className="h-6 w-6 text-accent" />
                <span>Nearby Parks</span>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline">Road Conditions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { type: 'Pothole', loc: 'Bridge Road', status: 'Reported', color: 'bg-orange-400' },
                { type: 'Construction', loc: 'West Tunnel', status: 'In Progress', color: 'bg-yellow-400' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className={cn("h-2 w-2 rounded-full", item.color)} />
                    <div>
                      <p className="text-sm font-medium">{item.type}</p>
                      <p className="text-xs text-muted-foreground">{item.loc}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px]">{item.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Persistent Bottom Nav for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-white/10 p-4 flex justify-around md:hidden z-50">
        <Button variant="ghost" className="flex flex-col h-auto gap-1 text-primary">
          <Navigation className="h-5 w-5" />
          <span className="text-[10px]">Navigate</span>
        </Button>
        <Button variant="ghost" className="flex flex-col h-auto gap-1">
          <AlertTriangle className="h-5 w-5" />
          <span className="text-[10px]">Alerts</span>
        </Button>
        <Button asChild variant="ghost" className="flex flex-col h-auto gap-1">
          <Link href="/driver/report">
            <Camera className="h-5 w-5" />
            <span className="text-[10px]">Report</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}

import { cn } from '@/lib/utils';
