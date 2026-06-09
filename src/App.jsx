import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import VideoSection from './components/VideoSection';
import MusicPlayer from './components/MusicPlayer';
import TourDates from './components/TourDates';
import Gallery from './components/Gallery';
import { Mail, Phone } from 'lucide-react';
import { FacebookIcon } from './components/icons';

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
      <footer className="relative py-16 w-full bg-[#080808] border-t border-white/5 overflow-hidden">
        {/* Glow blur background */}
        <div className="absolute bottom-0 left-[50%] -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col gap-10">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pb-8 border-b border-white/5">
            {/* Column 1: Logo & Tagline */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-xl tracking-wider text-white">
                  VANZI
                </span>
                <span className="w-1 h-1 rounded-full bg-neon-orange"></span>
              </div>
              <p className="text-xs text-gray-400 font-light leading-relaxed max-w-[280px]">
                Khám phá toàn bộ quang phổ của âm nhạc điện tử | Rực rỡ, giàu cảm xúc và không ngừng biến đổi.
              </p>
            </div>

            {/* Column 2: Contact Info */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold font-mono">
                Contact / Liên hệ
              </span>
              <div className="flex flex-col gap-2.5 text-xs text-gray-400">
                <a href="mailto:nguyenvietanh2169@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors duration-300">
                  <Mail size={14} className="text-neon-cyan" />
                  <span>nguyenvietanh2169@gmail.com</span>
                </a>
                <a href="tel:+84329123321" className="flex items-center gap-2 hover:text-white transition-colors duration-300">
                  <Phone size={14} className="text-neon-orange" />
                  <span>+84 329 123 321</span>
                </a>
              </div>
            </div>

            {/* Column 3: Social Links */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold font-mono">
                Socials / Mạng xã hội
              </span>
              <div className="flex flex-col gap-2.5 text-xs text-gray-400">
                <a 
                  href="https://www.facebook.com/viet.anh.nguyen.291622/?locale=vi_VN" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 hover:text-white transition-colors duration-300"
                >
                  <FacebookIcon size={14} className="text-neon-cyan" />
                  <span>Facebook (Cá nhân)</span>
                </a>
                <a 
                  href="https://www.facebook.com/xDJ.VANZ?locale=vi_VN" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 hover:text-white transition-colors duration-300"
                >
                  <FacebookIcon size={14} className="text-neon-orange" />
                  <span>Facebook (Artist Page)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-gray-600 font-mono tracking-wider">
              © {new Date().getFullYear()} VANZI. ALL RIGHTS RESERVED.
            </p>
            <div className="flex flex-col items-center md:items-end gap-1">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                Designed & Developed for DJ VANZI
              </p>
              <p className="text-[9px] text-gray-600 font-light">
                Tech House & Melodic Techno Artist Portal
              </p>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}
