"use client"

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Video, AlertCircle } from 'lucide-react';

export function CCTVGrid() {
  const cctvImages = PlaceHolderImages.filter(img => img.id.startsWith('cctv-feed'));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {cctvImages.map((feed, i) => (
        <Card key={i} className="bg-card border-white/5 overflow-hidden group">
          <div className="relative aspect-video">
            <Image 
              src={feed.imageUrl} 
              alt={feed.description} 
              fill 
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
              data-ai-hint={feed.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
            <div className="absolute top-2 left-2 flex gap-2">
              <Badge className="bg-red-500/80 hover:bg-red-500 animate-pulse flex items-center gap-1">
                <Video className="h-3 w-3" /> LIVE
              </Badge>
              <Badge variant="secondary" className="bg-black/40 backdrop-blur-sm">Intersection {i+1}</Badge>
            </div>
            {i === 0 && (
              <div className="absolute top-2 right-2">
                <Badge className="bg-accent text-accent-foreground flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> High Density
                </Badge>
              </div>
            )}
            <div className="absolute bottom-2 left-2 text-[10px] font-mono text-white/70">
              CAM_ID_0{i+1} | 2024-05-20 | 14:45:02
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
