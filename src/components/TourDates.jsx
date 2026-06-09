import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from 'gsap';

const TOUR_IMAGES = [
  { src: '/images/tour/tour_5.jpg', caption: 'TIGER MAINSTAGE SHOW' },
  { src: '/images/tour/tour_4.jpg', caption: 'HEINEKEN FESTIVAL STAGE' },
  { src: '/images/tour/tour_1.jpg', caption: 'TIGER SHOW VIBES' },
  { src: '/images/tour/tour_3.jpg', caption: 'HEINEKEN DJ SET' },
  { src: '/images/tour/tour_2.jpg', caption: 'LIVE AT KAIZEN CLUB' },
  { src: '/images/tour/tour_8.jpg', caption: 'UNDERGROUND CLUB ENERGY' },
  { src: '/images/tour/tour_9.jpg', caption: 'STAGE LIGHTING RIG' },
  { src: '/images/tour/tour_6.jpg', caption: 'DJ GEAR DETAIL' },
  { src: '/images/tour/tour_7.jpg', caption: 'PEAK HOUR TECHNO' }
];

export default function TourDates() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const slideRefs = useRef([]);
  const sliderContainerRef = useRef(null);
  
  // Drag / Swipe tracking variables
  const dragStartRef = useRef(null);
  const isDraggingRef = useRef(false);

  // Reset refs list
  slideRefs.current = [];

  const addToRefs = (el) => {
    if (el && !slideRefs.current.includes(el)) {
      slideRefs.current.push(el);
    }
  };

  // Listen to window resize to dynamically update spacing offsets
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // GSAP 3D layered horizontal card animation with responsive spacing (Hardware Accelerated)
  useEffect(() => {
    if (slideRefs.current.length === 0) return;

    // Calculate spacing offsets dynamically based on screen width
    const spacing1 = windowWidth < 640 ? 60 : (windowWidth < 1024 ? 75 : 90);
    const spacing2 = windowWidth < 640 ? 115 : (windowWidth < 1024 ? 145 : 175);

    slideRefs.current.forEach((slide, idx) => {
      const diff = idx - currentIndex;
      
      // Calculate depth offset and 3D rotations
      if (diff === 0) {
        // Active Center Card
        gsap.to(slide, {
          xPercent: 0,
          scale: 1.05,
          zIndex: 20,
          opacity: 1,
          rotationY: 0,
          force3D: true,
          duration: 0.6,
          ease: 'power2.out'
        });
      } else if (diff === 1) {
        // Immediate Right Card
        gsap.to(slide, {
          xPercent: spacing1,
          scale: 0.86,
          zIndex: 15,
          opacity: 0.65,
          rotationY: -15,
          force3D: true,
          duration: 0.6,
          ease: 'power2.out'
        });
      } else if (diff === -1) {
        // Immediate Left Card
        gsap.to(slide, {
          xPercent: -spacing1,
          scale: 0.86,
          zIndex: 15,
          opacity: 0.65,
          rotationY: 15,
          force3D: true,
          duration: 0.6,
          ease: 'power2.out'
        });
      } else if (diff === 2) {
        // Outer Right Card
        gsap.to(slide, {
          xPercent: spacing2,
          scale: 0.72,
          zIndex: 10,
          opacity: 0.35,
          rotationY: -25,
          force3D: true,
          duration: 0.6,
          ease: 'power2.out'
        });
      } else if (diff === -2) {
        // Outer Left Card
        gsap.to(slide, {
          xPercent: -spacing2,
          scale: 0.72,
          zIndex: 10,
          opacity: 0.35,
          rotationY: 25,
          force3D: true,
          duration: 0.6,
          ease: 'power2.out'
        });
      } else if (diff > 2) {
        // Fully hidden right
        gsap.to(slide, {
          xPercent: spacing2 + 40,
          scale: 0.6,
          zIndex: 1,
          opacity: 0,
          rotationY: -35,
          force3D: true,
          duration: 0.5,
          ease: 'power2.out'
        });
      } else if (diff < -2) {
        // Fully hidden left
        gsap.to(slide, {
          xPercent: -(spacing2 + 40),
          scale: 0.6,
          zIndex: 1,
          opacity: 0,
          rotationY: 35,
          force3D: true,
          duration: 0.5,
          ease: 'power2.out'
        });
      }
    });
  }, [currentIndex, windowWidth]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TOUR_IMAGES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TOUR_IMAGES.length) % TOUR_IMAGES.length);
  };

  // Drag & Swipe event handlers
  const handleDragStart = (clientX) => {
    dragStartRef.current = clientX;
    isDraggingRef.current = true;
  };

  const handleDragMove = (clientX) => {
    if (!isDraggingRef.current || dragStartRef.current === null) return;
    const diff = clientX - dragStartRef.current;
    
    // Swipe threshold (70px)
    if (diff > 70) {
      handlePrev();
      isDraggingRef.current = false;
      dragStartRef.current = null;
    } else if (diff < -70) {
      handleNext();
      isDraggingRef.current = false;
      dragStartRef.current = null;
    }
  };

  const handleDragEnd = () => {
    isDraggingRef.current = false;
    dragStartRef.current = null;
  };

  return (
    <section
      id="gigs"
      className="relative py-24 md:py-32 w-full overflow-hidden bg-[#0c0c0c] border-b border-white/5"
    >
      {/* Background neon blurs */}
      <div className="absolute top-[20%] left-[-15%] w-[450px] h-[450px] rounded-full bg-neon-cyan/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-neon-orange/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-center">
        
        {/* Section Header */}
        <div className="space-y-3 mb-16 text-center">
          <span className="text-xs font-semibold tracking-[0.35em] text-neon-cyan uppercase">
            LIVE EVENTS
          </span>
          <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
            TOUR HIGHLIGHTS
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-neon-cyan to-neon-orange mx-auto" />
        </div>

        {/* Centered Dynamic GSAP 3D stacked slider (Takes full width workspace) */}
        <div className="w-full flex flex-col items-center justify-center relative select-none">
          
          {/* 3D Perspective Slider Frame */}
          <div 
            ref={sliderContainerRef}
            className="relative w-full max-w-[800px] h-[480px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible"
            style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
            // Mouse drag/swipe listeners
            onMouseDown={(e) => handleDragStart(e.clientX)}
            onMouseMove={(e) => handleDragMove(e.clientX)}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            // Touch drag/swipe listeners
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
            onTouchEnd={handleDragEnd}
          >
            {TOUR_IMAGES.map((img, idx) => {
              const isCenter = idx === currentIndex;
              
              return (
                <div
                  key={idx}
                  ref={addToRefs}
                  onClick={() => !isCenter && setCurrentIndex(idx)}
                  className={`absolute w-[220px] sm:w-[280px] aspect-[4/5] bg-[#121212] border select-none overflow-hidden shadow-2xl transition-all duration-300 ${
                    isCenter ? 'border-neon-cyan' : 'border-white/10'
                  }`}
                  style={{ 
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                    cursor: isCenter ? 'default' : 'pointer'
                  }}
                >
                  {/* Card Image */}
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover pointer-events-none"
                    draggable="false"
                  />
                  
                  {/* Subtle dark overlay for inactive cards to emphasize center focus */}
                  {!isCenter && (
                    <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-colors duration-300 z-30 pointer-events-none" />
                  )}

                  {/* Caption Details - Visible on EVERY card but highlighted on active center card */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent p-4 z-40 pointer-events-none">
                    <span className={`text-[7px] font-mono tracking-[0.25em] uppercase font-bold block pb-0.5 transition-colors ${
                      isCenter ? 'text-neon-cyan' : 'text-gray-500'
                    }`}>
                      LIVE SHOW
                    </span>
                    <h4 className={`font-display font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-colors ${
                      isCenter ? 'text-white' : 'text-gray-300'
                    }`}>
                      {img.caption}
                    </h4>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Slider Navigation Controls */}
          <div className="flex items-center gap-6 mt-6 z-40">
            <button
              onClick={handlePrev}
              className="w-10 h-10 border border-white/10 text-white/60 hover:text-neon-cyan hover:border-neon-cyan rounded-none flex items-center justify-center transition-all bg-white/[0.02] cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={16} />
            </button>
            
            {/* Slide Counter */}
            <span className="font-mono text-2xs uppercase tracking-[0.3em] text-gray-500 font-bold">
              {currentIndex + 1} / {TOUR_IMAGES.length}
            </span>

            <button
              onClick={handleNext}
              className="w-10 h-10 border border-white/10 text-white/60 hover:text-neon-cyan hover:border-neon-cyan rounded-none flex items-center justify-center transition-all bg-white/[0.02] cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="text-[9px] uppercase tracking-widest text-gray-600 mt-4 font-semibold font-mono select-none">
            SWIPE / DRAG OR CLICK TO NAVIGATE
          </div>

        </div>

      </div>
    </section>
  );
}
