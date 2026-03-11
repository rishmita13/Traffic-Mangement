'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Activity, 
  Siren, 
  Zap, 
  Footprints, 
  ShieldCheck, 
  Camera, 
  Map as MapIcon, 
  ArrowRight,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-traffic');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Side Traffic Lights */}
      <div className="traffic-light-side-styled left hidden lg:flex">
        <div className="signal-styled red" />
        <div className="signal-styled yellow" />
        <div className="signal-styled green" />
      </div>
      <div className="traffic-light-side-styled right hidden lg:flex">
        <div className="signal-styled red" />
        <div className="signal-styled yellow" />
        <div className="signal-styled green" />
      </div>

      <header className="mobility-header px-4 lg:px-6 h-16 flex items-center">
        <Link className="mobility-logo" href="/">
          <div className="logo-box">
            <div className="traffic-light-icon">
              <div className="traffic-dot" />
              <div className="traffic-dot" />
              <div className="traffic-dot" />
            </div>
          </div>
          <span className="text-white uppercase tracking-tighter">Veloce</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 nav-links">
          <Link href="#features">Features</Link>
          <Link href="/login?role=admin">Admin Portal</Link>
          <Link href="/login?role=driver" className="driver-access-btn-styled">
            Driver Access
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="hero-section-styled">
          <div className="intersection-grid-overlay" />
          <div className="container px-4 md:px-6 relative z-10 mx-auto">
            <div className="flex flex-col items-center space-y-6 text-center">
              <div className="space-y-4">
                <div className="inline-block px-4 py-1 rounded-full border border-primary/50 text-primary bg-primary/10 text-xs font-bold uppercase tracking-widest animate-pulse">
                  Next-Gen Urban Mobility
                </div>
                <h1 className="hero-title-styled">
                  Intelligent Traffic <br />
                  <span>Synchronized by AI</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-slate-400 md:text-xl leading-relaxed">
                  Veloce leverages reinforcement learning and computer vision to eliminate congestion, prioritize emergency vehicles, and build safer urban zones.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Link 
                  href="/login?role=admin" 
                  className="px-8 py-3 rounded-xl bg-primary text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:scale-105 transition-transform"
                >
                  Explore Control Center
                </Link>
                <button className="px-8 py-3 rounded-xl border-2 border-primary text-white font-bold hover:bg-primary/10 transition-colors">
                  Watch Simulation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Stats */}
        <section className="stats-grid-styled">
          {[
            { label: 'Congestion Reduction', val: '28%' },
            { label: 'Emergency Response', val: '-15s' },
            { label: 'Safety Compliance', val: '99.4%' },
            { label: 'Fuel Savings', val: '4.2k' },
          ].map((stat, i) => (
            <div key={i} className="stat-card-styled">
              <div className="stat-light-styled" />
              <span className="stat-value-styled">{stat.val}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </section>

        <div className="road-divider-styled" />

        {/* Features Grid */}
        <section id="features" className="w-full py-12 md:py-24">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-4xl font-black tracking-tighter sm:text-5xl text-white">AI-Powered Solutions</h2>
              <p className="text-slate-400 text-lg max-w-[800px] mx-auto">
                Comprehensive modules designed to handle every urban traffic challenge with precision.
              </p>
            </div>
            
            <div className="solutions-grid-styled">
              {[
                { 
                  title: 'Green Corridor System', 
                  icon: Siren, 
                  desc: 'Automated path clearance for emergency vehicles with directional sirens and ANPR-based enforcement.'
                },
                { 
                  title: 'AI Smart Signals', 
                  icon: Zap, 
                  desc: 'Dynamic signal switching using RL models that respond to real-time lane queue lengths and density.'
                },
                { 
                  title: 'Pedestrian Priority', 
                  icon: Footprints, 
                  desc: 'Smart zones protecting schools and office hubs with automated crowd-regulated crossing signals.'
                },
                { 
                  title: 'Safety Enforcement', 
                  icon: ShieldCheck, 
                  desc: 'Detection of reckless behavior including wrong-side driving and abrupt lane changes via CV.'
                },
                { 
                  title: 'Infrastructure Gap AI', 
                  icon: Camera, 
                  desc: 'Automated identification of missing signals and dangerous road conditions from existing CCTV feeds.'
                },
                { 
                  title: 'Digital Twin Simulation', 
                  icon: MapIcon, 
                  desc: 'Simulate events like protests or marathons to predict congestion and reroute traffic intelligently.'
                }
              ].map((f, i) => (
                <div key={i} className="solution-card-styled group">
                  <div className="solution-icon-styled">
                    <f.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {f.desc}
                  </p>
                  <Link href="/login?role=admin" className="learn-more">
                    Learn More
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="road-divider-styled" />

        {/* Technical Specs */}
        <section className="py-24 bg-slate-900/50 backdrop-blur-sm relative">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="scale-content">
                <h2 className="text-4xl font-black text-white mb-8">Built for Scale</h2>
                <div className="space-y-6">
                  {[
                    { title: 'RL/LSTM Hybrid Engine', desc: 'Combines historical density modeling with real-time signal optimization.' },
                    { title: 'Edge Inference', desc: 'CCTV data processed at low latency (< 45ms) for immediate signal switching.' },
                    { title: 'API-Agnostic Layer', desc: 'Seamlessly switches between OSM, MapMyIndia, and Google Maps APIs.' }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:border-primary/50 transition-colors">
                      <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-white">{item.title}</h4>
                        <p className="text-slate-400 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-square md:aspect-video rounded-3xl overflow-hidden border-2 border-primary/20 shadow-[0_0_50px_rgba(139,92,246,0.2)]">
                {heroImage && (
                  <Image src={heroImage.imageUrl} alt="System Architecture" fill className="object-cover opacity-50" />
                )}
                <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                  <Cpu className="h-32 w-32 text-white/50 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mobility-footer">
        <div className="container px-4 md:px-6 mx-auto py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <Link className="mobility-logo" href="/">
                <div className="logo-box">
                  <div className="traffic-light-icon">
                    <div className="traffic-dot" />
                    <div className="traffic-dot" />
                    <div className="traffic-dot" />
                  </div>
                </div>
                <span className="text-white uppercase font-bold tracking-widest">Veloce</span>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed">
                Pioneering smarter urban mobility through real-time artificial intelligence and computer vision.
              </p>
            </div>
            <div className="footer-section">
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Quick Links</h4>
              <nav className="flex flex-col gap-3">
                <Link className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2" href="#features">
                  <ArrowRight className="h-3 w-3" /> Features
                </Link>
                <Link className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2" href="/login?role=admin">
                  <ArrowRight className="h-3 w-3" /> Admin Portal
                </Link>
                <Link className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2" href="/login?role=driver">
                  <ArrowRight className="h-3 w-3" /> Driver Access
                </Link>
              </nav>
            </div>
            <div className="footer-section">
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Contact</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <p>Support: support@veloce.ai</p>
                <p>Sales: sales@veloce.ai</p>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center">
            <p className="text-xs text-slate-500">© 2024 Veloce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
