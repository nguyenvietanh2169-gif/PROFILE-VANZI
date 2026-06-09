import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import VideoSection from './components/VideoSection';
import MusicPlayer from './components/MusicPlayer';
import TourDates from './components/TourDates';
import Gallery from './components/Gallery';

export default function App() {
  
  // Custom Cursor Glow Tracker (Optimized with CSS variables to bypass React re-renders)
  useEffect(() => {
    const updateMousePos = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    window.addEventListener('mousemove', updateMousePos);
    return () => window.removeEventListener('mousemove', updateMousePos);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080808] text-white selection:bg-neon-orange/20 selection:text-neon-cyan">
      
      {/* GPU-Accelerated Cursor Glow (Ambient backdrop interaction) */}
      <div 
        className="hidden lg:block fixed pointer-events-none rounded-full w-[350px] h-[350px] z-50 transition-opacity duration-300 opacity-60"
        style={{
          left: '0px',
          top: '0px',
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.045) 0%, rgba(255, 85, 0, 0.015) 45%, transparent 70%)',
          transform: 'translate3d(calc(var(--mouse-x, -999px) - 175px), calc(var(--mouse-y, -999px) - 175px), 0)',
        }}
      />

      {/* Floating Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <VideoSection />
        <MusicPlayer />
        <Gallery />
        <TourDates />
      </main>

      {/* Site Footer */}
      <footer className="relative py-12 w-full bg-[#080808] border-t border-white/5 overflow-hidden">
        {/* Glow blur background */}
        <div className="absolute bottom-0 left-[50%] -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-neon-cyan/5 blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-lg tracking-wider text-white">
                VANZI
              </span>
              <span className="w-1 h-1 rounded-full bg-neon-orange"></span>
            </div>
            <p className="text-[10px] text-gray-500 font-mono tracking-wider">
              © {new Date().getFullYear()} VANZI. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* Quick Info & Credits */}
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
              Designed & Developed for DJ VANZI
            </p>
            <p className="text-[9px] text-gray-600 font-light">
              Tech House & Melodic Techno Artist Portal
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}
