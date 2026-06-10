import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const IMAGES = [
  {
    id: 7,
    src: '/images/f1-racer.jpg',
    title: 'Viet Anh Nguyen F1 Poster',
    subtitle: 'Mercedes AMG Petronas - 2026'
  },
  {
    id: 1,
    src: '/images/club-stage.jpg',
    title: 'Kaizen Club Show',
    subtitle: 'Can Tho, Vietnam - 2026'
  },
  {
    id: 2,
    src: '/images/hero-portrait.jpg',
    title: 'Noise Off Studio',
    subtitle: 'Promotional Shot - 2026'
  },
  {
    id: 3,
    src: '/images/performance-close.jpg',
    title: 'Mainstage Set',
    subtitle: 'Underground Electronic - 2026'
  },
  {
    id: 4,
    src: '/images/balenciaga-blue.jpg',
    title: 'Balenciaga Campaign',
    subtitle: 'Fashion Editorial - 2026'
  },
  {
    id: 6,
    src: '/images/kaizen-club.jpg',
    title: 'Kaizen Club Performance',
    subtitle: 'Can Tho, Vietnam - 2026'
  },
  {
    id: 8,
    src: '/images/friends-booth-1.jpg',
    title: 'Friends Night Club Set',
    subtitle: 'Buon Ma Thuot, Vietnam - 2026'
  },
  {
    id: 9,
    src: '/images/friends-stage.jpg',
    title: 'Friends Night Club Stage',
    subtitle: 'Buon Ma Thuot, Vietnam - 2026'
  },
  {
    id: 10,
    src: '/images/friends-booth-2.jpg',
    title: 'Friends Club DJ Booth',
    subtitle: 'Buon Ma Thuot, Vietnam - 2026'
  },
  {
    id: 11,
    src: '/images/penthouse-portrait.jpg',
    title: 'Penthouse Club Set',
    subtitle: 'Artist Portrait - 2026'
  }
];

function GalleryItem({ img, idx, openLightbox }) {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={itemRef}
      onClick={() => openLightbox(idx)}
      className={`break-inside-avoid relative overflow-hidden border border-white/5 cursor-pointer group bg-[#121212]/30 mb-6 block rounded-xl shadow-lg transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-[0.98]'
      }`}
    >
      {/* Image (Full color, natural height) */}
      <img
        src={img.src}
        alt={img.title}
        className="w-full h-auto object-contain block scale-100 group-hover:scale-[1.02] transition-all duration-500"
        loading="lazy"
      />

      {/* Glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
        <span className="text-neon-cyan font-mono text-[9px] font-bold tracking-widest uppercase pb-1">
          {img.subtitle}
        </span>
        <h4 className="font-display font-bold text-base text-white leading-tight uppercase">
          {img.title}
        </h4>
      </div>

      {/* Hover Indicator */}
      <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 hover:scale-110 transition-all duration-300 p-2 bg-black/60 border border-white/10 text-white rounded-lg">
        <Maximize2 size={12} />
      </div>

      {/* Glow Accent Borders */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-orange/40 to-transparent translate-x-full group-hover:-translate-x-full transition-transform duration-1000" />
    </div>
  );
}

export default function Gallery() {
  const [activePhotoIdx, setActivePhotoIdx] = useState(null);

  const openLightbox = (idx) => {
    setActivePhotoIdx(idx);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActivePhotoIdx(null);
    document.body.style.overflow = 'unset';
  };

  const nextPhoto = (e) => {
    e.stopPropagation();
    setActivePhotoIdx((prev) => (prev + 1) % IMAGES.length);
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    setActivePhotoIdx((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);
  };

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-32 w-full overflow-hidden bg-[#080808]"
    >
      {/* Background glow */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        {/* Section Header */}
        <div className="space-y-3 mb-16 text-center">
          <span className="text-xs font-semibold tracking-[0.35em] text-neon-orange uppercase">
            VISUAL JOURNEY
          </span>
          <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
            MEDIA GALLERY
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-neon-orange to-neon-cyan mx-auto" />
        </div>

        {/* Gallery Grid (True Masonry layout to display full frames) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {IMAGES.map((img, idx) => (
            <GalleryItem
              key={img.id}
              img={img}
              idx={idx}
              openLightbox={openLightbox}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhotoIdx !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex items-center justify-center p-6 transition-all duration-300"
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2 border border-white/10 hover:border-white/20 transition-all z-[110]"
            aria-label="Close Gallery"
          >
            <X size={20} />
          </button>

          {/* Left Arrow */}
          <button
            onClick={prevPhoto}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-3 border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all z-[110]"
            aria-label="Previous Photo"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[85vh] flex flex-col justify-center items-center select-none px-4"
          >
            <img
              src={IMAGES[activePhotoIdx].src}
              alt={IMAGES[activePhotoIdx].title}
              className="max-w-full max-h-[75vh] object-contain border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            />
            
            {/* Details */}
            <div className="text-center mt-4 space-y-1">
              <h4 className="font-display font-bold text-lg text-white uppercase tracking-wider">
                {IMAGES[activePhotoIdx].title}
              </h4>
              <p className="text-[10px] tracking-widest text-neon-cyan uppercase font-mono">
                {IMAGES[activePhotoIdx].subtitle}
              </p>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextPhoto}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-3 border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all z-[110]"
            aria-label="Next Photo"
          >
            <ChevronRight size={24} />
          </button>

          {/* Photo Count indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] text-gray-500 uppercase tracking-widest">
            {activePhotoIdx + 1} / {IMAGES.length}
          </div>
        </div>
      )}
    </section>
  );
}
