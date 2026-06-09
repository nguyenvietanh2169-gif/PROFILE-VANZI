import React from 'react';
import { ChevronDown, Music, Grid } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center pt-24 overflow-hidden bg-[#080808]"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Scanline/CRT Overlay Effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] z-10" />

      {/* Glow Effects */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-neon-orange/5 blur-[140px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
        
        {/* Left Side: Large Artistic Typography & Description */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8 select-none order-2 lg:order-1">
          <div className="space-y-2">
            <span className="text-xs md:text-sm font-semibold tracking-[0.3em] text-neon-orange uppercase animate-fade-in block">
              ELECTRONIC MUSIC PRODUCER & DJ
            </span>
            <div className="relative">
              {/* Massive Bold Heading */}
              <h1 className="font-display font-black text-7xl sm:text-8xl md:text-9xl tracking-tighter text-white leading-none uppercase">
                VANZI
              </h1>
              {/* Sub-heading layered underneath */}
              <div className="absolute -top-6 -left-2 text-8xl sm:text-9xl font-black text-outline opacity-25 select-none pointer-events-none">
                VANZI
              </div>
            </div>
            <p className="text-lg md:text-xl font-light text-gray-300 tracking-wide pt-4 max-w-xl font-sans">
              Khám phá toàn bộ quang phổ của âm nhạc điện tử | Rực rỡ, giàu cảm xúc và không ngừng biến đổi.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#gallery"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-neon-cyan text-black hover:bg-white font-semibold uppercase tracking-widest text-xs transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.15)] hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] group"
            >
              <Grid size={14} className="group-hover:scale-110 transition-transform duration-300" />
              View Gallery
            </a>
            <a
              href="#music"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-transparent text-white border border-white/20 hover:border-neon-orange hover:text-neon-orange font-semibold uppercase tracking-widest text-xs transition-all duration-300 group"
            >
              <Music size={14} className="group-hover:scale-110 transition-transform duration-300" />
              Listen Tracks
            </a>
          </div>

        </div>

        {/* Right Side: Hero Portrait Poster style */}
        <div className="lg:col-span-5 relative order-1 lg:order-2 flex justify-center">
          <div className="relative w-full max-w-[420px] overflow-hidden border border-white/10 group select-none shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-white">
            
            {/* Image (Full color, uncropped, displaying the original embedded text) */}
            <img
              src="/images/hero-portrait.jpg"
              alt="DJ VANZI Portrait"
              className="w-full h-auto object-contain scale-100 group-hover:scale-[1.02] transition-all duration-700 ease-out"
            />
            
            {/* Corner Decorative Borders */}
            <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-white/40 pointer-events-none group-hover:border-neon-cyan group-hover:scale-110 transition-all duration-300" />
            <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-white/40 pointer-events-none group-hover:border-neon-cyan group-hover:scale-110 transition-all duration-300" />
            <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-white/40 pointer-events-none group-hover:border-neon-orange group-hover:scale-110 transition-all duration-300" />
            <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-white/40 pointer-events-none group-hover:border-neon-orange group-hover:scale-110 transition-all duration-300" />
          </div>
        </div>
      </div>

      {/* Smooth scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-gray-500 hover:text-neon-cyan transition-colors cursor-pointer select-none">
        <span className="text-[9px] uppercase tracking-[0.25em] font-semibold">Explore</span>
        <ChevronDown size={14} className="animate-bounce" />
      </div>
    </section>
  );
}
