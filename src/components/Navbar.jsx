import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { InstagramIcon, SoundcloudIcon, YoutubeIcon } from './icons';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Bio', href: '#bio' },
    { name: 'Video', href: '#video-reel' },
    { name: 'Music', href: '#music' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Gigs', href: '#gigs' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-4 bg-[#080808]/85 backdrop-blur-md border-b border-white/5'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-2">
          <span className="font-display font-black text-2xl tracking-wider text-white group-hover:text-neon-cyan transition-colors duration-300">
            VANZI
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-neon-orange group-hover:animate-ping"></span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium tracking-widest uppercase text-gray-400 hover:text-white transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-neon-cyan hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Icons & Call to Action */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-neon-cyan hover:scale-110 transition-all duration-300"
            aria-label="Instagram"
          >
            <InstagramIcon size={18} />
          </a>
          <a
            href="https://soundcloud.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-neon-cyan hover:scale-110 transition-all duration-300"
            aria-label="SoundCloud"
          >
            <SoundcloudIcon size={18} />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-neon-cyan hover:scale-110 transition-all duration-300"
            aria-label="YouTube"
          >
            <YoutubeIcon size={18} />
          </a>

        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white hover:text-neon-cyan transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-[72px] left-0 w-full h-[calc(100vh-72px)] bg-[#080808]/95 backdrop-blur-lg border-t border-white/5 z-40 transition-transform duration-500 md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 pb-20">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-xl font-display font-semibold tracking-widest uppercase text-gray-300 hover:text-neon-cyan transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}

          {/* Socials inside Mobile Menu */}
          <div className="flex items-center gap-6 mt-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-cyan p-2 border border-white/10 hover:border-neon-cyan transition-all duration-300"
              aria-label="Instagram"
            >
              <InstagramIcon size={20} />
            </a>
            <a
              href="https://soundcloud.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-cyan p-2 border border-white/10 hover:border-neon-cyan transition-all duration-300"
              aria-label="SoundCloud"
            >
              <SoundcloudIcon size={20} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-neon-cyan p-2 border border-white/10 hover:border-neon-cyan transition-all duration-300"
              aria-label="YouTube"
            >
              <YoutubeIcon size={20} />
            </a>
          </div>


        </div>
      </div>
    </nav>
  );
}
