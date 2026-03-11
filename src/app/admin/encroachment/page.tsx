
"use client"

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Footprints, MapPin, Camera, UserX, AlertCircle, FileText, BarChart3 } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function EncroachmentPage() {
  const violations = [
    { type: 'Street Vendor', loc: 'Main Sidewalk', time: '14:22', img: PlaceHolderImages[4]?.imageUrl },
    { type: 'Parked Vehicle', loc: 'Cycle Lane Blockage', time: '14:15', img: PlaceHolderImages[3]?.imageUrl },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold font-headline flex items-center gap-2">
            <Footprints className="h-8 w-8 text-primary" />
            Smart Mobility & Encroachment
          </h1>
          <p className="text-muted-foreground">AI detection of footpath blockage and pedestrian-road conflict</p>
        </div>
        <Badge className="bg-accent text-accent-foreground px-4 py-2">
          <Activity className="h-4 w-4 mr-2" />
          Mobility Planning: Active
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-white/5">
          <CardHeader>
            <CardTitle className="font-headline">Live Encroachment Feed</CardTitle>
            <CardDescription>CV detection of vendors and illegal parking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {violations.map((v, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 group hover:border-primary/50 transition-all">
                <div className="relative w-32 aspect-square rounded-lg overflow-hidden shrink-0">
                  {v.img && <Image src={v.img} alt="Evidence" fill className="object-cover" />}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between">
                    <h4 className="font-bold flex items-center gap-2">
                      <UserX className="h-4 w-4 text-red-400" /> {v.type}
                    </h4>
                    <span className="text-[10px] text-muted-foreground">{v.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {v.loc}
                  </p>
                  <div className="p-2 rounded bg-red-400/5 border border-red-400/20 text-[10px] text-red-400">
                    Pedestrians forced onto road detected. High Risk.
                  </div>
                  <div className="flex gap-2 pt-1">
                    <Button size="sm" variant="outline" className="text-[10px] h-7 border-white/10">Capture Plate</Button>
                    <Button size="sm" className="text-[10px] h-7 bg-primary text-white">Issue Notice</Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-accent" />
                Mobility Planning Analysis
              </CardTitle>
              <CardDescription>AI-based cycling & pedestrian usage patterns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 text-center">
                  <p className="text-[10px] uppercase font-bold text-accent">Cycle Usage</p>
                  <p className="text-2xl font-bold">+45%</p>
                </div>
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
                  <p className="text-[10px] uppercase font-bold text-primary">Pedestrian Flow</p>
                  <p className="text-2xl font-bold">High</p>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" /> Infrastructure Recommendation
                </h5>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  High pedestrian density and cycle usage on Sector-A road suggests a requirement for a **Dedicated Cycle Lane** and **2m Wider Footpaths**.
                </p>
                <Button className="w-full text-xs bg-accent text-accent-foreground">Generate City Plan Report</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/5">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Enforcement Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span>Footpath Clearance</span>
                  <span className="text-accent">85%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[85%]" />
                </div>
                <p className="text-[10px] text-muted-foreground">Reports forwarded to municipal authorities: 14 today.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { Activity } from 'lucide-react';
