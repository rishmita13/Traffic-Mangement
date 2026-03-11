
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Siren, 
  Zap, 
  Building2, 
  Video, 
  ShieldAlert, 
  Map as MapIcon, 
  CloudRain,
  Footprints,
  Activity,
  LogOut,
  Settings
} from 'lucide-react';

const menuItems = [
  { name: 'Unified Command', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Live Monitoring', href: '/admin/monitoring', icon: Video },
  { name: 'Smart Zones', href: '/admin/smart-zones', icon: Zap },
  { name: 'Infrastructure Gaps', href: '/admin/infrastructure', icon: Building2 },
  { name: 'Weather Adaptive', href: '/admin/weather', icon: CloudRain },
  { name: 'Encroachment Detection', href: '/admin/encroachment', icon: Footprints },
  { name: 'Intelligent Signals', href: '/admin/signals', icon: Activity },
  { name: 'Safety & Reckless', href: '/admin/reckless-driving', icon: ShieldAlert },
  { name: 'Digital Twin Sim', href: '/admin/simulation', icon: MapIcon },
  { name: 'Green Corridor', href: '/admin/green-corridor', icon: Siren },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-full bg-card border-r border-white/5 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-2 border-b border-white/5">
        <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
          <Activity className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold font-headline tracking-tighter">Veloce</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-thin">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                isActive 
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className={cn("h-4 w-4", isActive ? "text-white" : "group-hover:text-primary")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5 space-y-1">
        <button className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary transition-all">
          <Settings className="h-4 w-4" />
          Settings
        </button>
        <Link href="/" className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-red-400 hover:bg-red-400/10 transition-all">
          <LogOut className="h-4 w-4" />
          Logout
        </Link>
      </div>
    </div>
  );
}
