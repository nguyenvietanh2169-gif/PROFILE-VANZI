import React, { useState } from 'react';
import { Play, X } from 'lucide-react';

export default function VideoSection() {
  const [isOpen, setIsOpen] = useState(false);

  const openVideo = () => {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVideo = () => {
    setIsOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <section
      id="video-reel"
      className="relative py-24 md:py-32 w-full overflow-hidden bg-[#0c0c0c] border-b border-white/5"
    >
      {/* Background Glow */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center">
        
        {/* Section Header */}
        <div className="space-y-3 mb-16 text-center">
          <span className="text-xs font-semibold tracking-[0.35em] text-neon-orange uppercase">
            LIVE REEL
          </span>
          <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
            PERFORMANCE VIDEO
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-neon-orange to-neon-cyan mx-auto" />
        </div>

        {/* Cinematic Video Card (Vertical 9:16 Layout) */}
        <div className="w-full max-w-[280px] sm:max-w-[320px] relative">
          <div
            onClick={openVideo}
            className="relative w-full aspect-[9/16] overflow-hidden border border-white/10 group cursor-pointer shadow-2xl bg-[#121212]"
          >
            {/* Glowing Backdrop Frame */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-cyan to-neon-orange rounded-none blur opacity-10 group-hover:opacity-30 transition duration-1000" />
            
            {/* Thumbnail Image (Using a vertical live show picture) */}
            <img
              src="/images/video-thumbnail.jpg"
              alt="DJ VANZI Live Show Reel"
              className="relative w-full h-full object-cover scale-100 group-hover:scale-[1.02] transition-transform duration-700 ease-out brightness-[0.8] group-hover:brightness-100"
            />

            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="w-16 h-16 rounded-full bg-black/60 border border-neon-cyan text-neon-cyan flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.4)] group-hover:scale-110 group-hover:bg-neon-cyan group-hover:text-black group-hover:border-transparent transition-all duration-300">
                <Play size={22} className="fill-current ml-1" />
              </div>
            </div>

            {/* Cinematic details & tag overlay (Optimized for portrait) */}
            <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-col justify-end items-start pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity gap-1.5">
              <span className="px-2 py-0.5 text-[8px] font-mono tracking-widest uppercase bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30">
                LIVE MOMENT
              </span>
              <h3 className="font-display font-black text-xs text-white uppercase tracking-wider">
                TIGER & HEINEKEN SHOWS
              </h3>
            </div>

            {/* Ambient vignette shadow inside card */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none z-10" />

            {/* Corner Decorative details */}
            <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-white/30 pointer-events-none group-hover:border-neon-cyan transition-colors" />
            <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-white/30 pointer-events-none group-hover:border-neon-cyan transition-colors" />
            <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-white/30 pointer-events-none group-hover:border-neon-orange transition-colors" />
            <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-white/30 pointer-events-none group-hover:border-neon-orange transition-colors" />
          </div>
        </div>

      </div>

      {/* Full Screen Theater Lightbox Modal */}
      {isOpen && (
        <div
          onClick={closeVideo}
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex items-center justify-center p-4 sm:p-6 transition-all duration-300"
        >
          {/* Close button */}
          <button
            onClick={closeVideo}
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 border border-white/10 hover:border-white/20 transition-all z-[110] cursor-pointer"
            aria-label="Close Player"
          >
            <X size={20} />
          </button>

          {/* Video Container (Vertical 9:16 aspect ratio) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-[280px] sm:w-[330px] aspect-[9/16] bg-black border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.9)]"
          >
            <video
              src="/videos/performance.mp4"
              controls
              autoPlay
              className="w-full h-full object-cover focus:outline-none"
            />
          </div>
        </div>
      )}
    </section>
  );
}
