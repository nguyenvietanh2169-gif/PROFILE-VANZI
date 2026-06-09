import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, RotateCcw, Shuffle, Music } from 'lucide-react';
import { SpotifyIcon } from './icons';

const TRACKS = [
  {
    id: 1,
    title: 'ĐI CÙNG EM',
    duration: '0:00',
    src: '/audio/di-cung-em.mp3',
    cover: '/images/performance-close.jpg'
  },
  {
    id: 2,
    title: 'ƯỚC GÌ',
    duration: '0:00',
    src: '/audio/uoc-gi.mp3',
    cover: '/images/about-winking.jpg'
  },
  {
    id: 3,
    title: 'VŨ ĐIỆU HOANG DÃ',
    duration: '0:00',
    src: '/audio/vu-dieu-hoang-da.mp3',
    cover: '/images/video-thumbnail.jpg'
  },
  {
    id: 4,
    title: 'YÊU ĐỜI',
    duration: '0:00',
    src: '/audio/yeu-doi-mtv.mp3',
    cover: '/images/club-stage.jpg'
  },
  {
    id: 5,
    title: 'LOVE STORY',
    duration: '0:00',
    src: '/audio/love-story.mp3',
    cover: '/images/profile-scarf.jpg'
  },
  {
    id: 6,
    title: '50 NĂM VỀ SAU',
    duration: '0:00',
    src: '/audio/50-nam-ve-sau.mp3',
    cover: '/images/balenciaga-blue.jpg'
  },
  {
    id: 7,
    title: 'ĐỪNG HỎI EM ỔN KHÔNG',
    duration: '0:00',
    src: '/audio/dung-hoi-em-on-khong.mp3',
    cover: '/images/profile-scarf.jpg'
  },
  {
    id: 8,
    title: 'RUN TO YOU',
    duration: '0:00',
    src: '/audio/run-to-you.mp3',
    cover: '/images/hero-portrait.jpg'
  },
  {
    id: 9,
    title: 'À THÌ RA LÀ VANZII',
    duration: '0:00',
    src: '/audio/a-thi-ra-la-vanzii.mp3',
    cover: '/images/club-stage.jpg'
  },
  {
    id: 10,
    title: 'WHAT IS MAKE YOU BEAUTIFUL',
    duration: '0:00',
    src: '/audio/what-makes-you-beautiful.mp3',
    cover: '/images/balenciaga-blue.jpg'
  },
  {
    id: 11,
    title: 'APT BLACKPINK',
    duration: '0:00',
    src: '/audio/apt-blackpink.mp3',
    cover: '/images/performance-close.jpg'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);

  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const currentTrack = TRACKS[currentTrackIndex];

  // Initialize and handle Audio settings
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.src;
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(err => {
          console.log("Playback error: ", err);
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Handle Play/Pause
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.log("Playback failed: ", err);
      });
    }
  };

  // Time Updates
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleTrackEnd = () => {
    if (isLooping) {
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      handleNext();
    }
  };

  const handleScrub = (e) => {
    if (!audioRef.current) return;
    const clickPosition = e.nativeEvent.offsetX;
    const progressWidth = e.currentTarget.offsetWidth;
    const newTime = (clickPosition / progressWidth) * duration;
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '00:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Skip handlers
  const handleNext = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * TRACKS.length);
      setCurrentTrackIndex(randomIndex);
    } else {
      setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    }
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const selectTrack = (index) => {
    if (index === currentTrackIndex) {
      togglePlay();
    } else {
      setCurrentTrackIndex(index);
      setIsPlaying(true);
    }
  };

  // Canvas Visualizer Loop (Optimized for mini player)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.offsetWidth || 80;
      } else {
        canvas.width = 80;
      }
      canvas.height = 32;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let bars = [];
    const barCount = 18;
    for (let i = 0; i < barCount; i++) {
      bars.push({
        x: 0,
        targetHeight: 2,
        currentHeight: 2,
        speed: 0.1 + Math.random() * 0.15
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const barWidth = (width / barCount) - 2;
      
      for (let i = 0; i < barCount; i++) {
        const bar = bars[i];
        
        if (isPlaying) {
          const timeFactor = Date.now() * 0.003;
          const sineFactor = Math.sin(i * 0.2 + timeFactor) * 10;
          const noiseFactor = Math.random() * 8;
          const multiplier = volume * 0.8;
          bar.targetHeight = Math.max(3, Math.abs(sineFactor + noiseFactor) * multiplier + 3);
        } else {
          bar.targetHeight = 2;
        }

        bar.currentHeight += (bar.targetHeight - bar.currentHeight) * bar.speed;
        
        const drawHeight = Math.min(bar.currentHeight, height - 4);
        const barX = i * (barWidth + 2);
        const barY = height / 2 - drawHeight / 2;
        
        const gradient = ctx.createLinearGradient(0, barY, 0, barY + drawHeight);
        gradient.addColorStop(0, '#00f0ff');
        gradient.addColorStop(1, '#ff5500');

        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(barX, barY, barWidth, drawHeight, 1);
          ctx.fill();
        } else {
          ctx.fillRect(barX, barY, barWidth, drawHeight);
        }
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationRef.current);
    };
  }, [isPlaying, volume]);

  return (
    <section
      id="music"
      className="relative py-24 md:py-32 w-full overflow-hidden bg-gradient-to-b from-[#13111f] via-[#09080e] to-[#080808]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        
        {/* Section Header */}
        <div className="space-y-3 mb-12 text-center">
          <span className="text-xs font-semibold tracking-[0.35em] text-neon-orange uppercase">
            TRACKLIST
          </span>
          <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
            SOUNDS OF VANZI
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-neon-orange to-neon-cyan mx-auto" />
        </div>

        {/* Spotify Logo Header */}
        <div className="flex flex-col items-center justify-center mb-10 md:mb-14">
          <div className="flex items-center gap-2.5 text-white/30 hover:text-white/50 transition-colors duration-300">
            <SpotifyIcon size={24} className="fill-current" />
            <span className="font-display font-black text-lg tracking-widest uppercase">Spotify</span>
          </div>
        </div>

        {/* 3D Coverflow Album Art Slider */}
        <div className="relative h-[340px] md:h-[400px] w-full flex items-center justify-center overflow-hidden mb-12">
          <div className="relative w-full max-w-4xl flex items-center justify-center h-full">
            {TRACKS.map((track, index) => {
              const isActive = index === currentTrackIndex;
              const diff = index - currentTrackIndex;
              const absDiff = Math.abs(diff);
              
              if (absDiff > 3) return null;

              // 3D Coverflow styling math
              const scale = 1 - absDiff * 0.12;
              const translateX = diff * 125 - Math.sign(diff) * (absDiff * 25);
              const rotateY = diff * -18;
              const zIndex = 20 - absDiff;
              const opacity = 1 - absDiff * 0.35;

              return (
                <div
                  key={track.id}
                  onClick={() => selectTrack(index)}
                  className="absolute transition-all duration-500 ease-out cursor-pointer"
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                    zIndex: zIndex,
                    opacity: opacity,
                    perspective: '1000px',
                  }}
                >
                  {/* Card Body */}
                  <div className={`w-[210px] md:w-[250px] bg-white/5 border backdrop-blur-md p-4 flex flex-col items-center justify-center shadow-[0_25px_50px_rgba(0,0,0,0.65)] hover:border-white/20 transition-all duration-300 ${
                    isActive ? 'border-white/20 scale-[1.03]' : 'border-white/5'
                  }`}
                    style={{ borderRadius: '1.5rem' }}
                  >
                    {/* Cover Art Image */}
                    <div className="w-full aspect-square overflow-hidden mb-4 bg-black/40" style={{ borderRadius: '1rem' }}>
                      <img
                        src={track.cover}
                        alt={track.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>

                    {/* Text Info */}
                    <div className="w-full text-center space-y-1 px-1">
                      <h4 className={`text-xs md:text-sm font-black tracking-wider truncate uppercase transition-colors ${
                        isActive ? 'text-white' : 'text-gray-400'
                      }`}>
                        {track.title}
                      </h4>
                      <p className="text-[9px] text-white/30 font-mono tracking-widest uppercase">
                        DJ VANZI
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center mb-16 px-6">
          <p className="text-2xs md:text-xs text-white/40 tracking-[0.2em] font-semibold uppercase">
            SELECT A TRACK TO EXPERIENCE THE SOUNDS OF VANZI
          </p>
        </div>

        {/* Glassmorphic Floating Control Bar */}
        <div className="max-w-3xl mx-auto px-4 w-full">
          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-full py-4 px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]">
            
            {/* Hidden Audio element */}
            <audio
              ref={audioRef}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleTrackEnd}
            />

            {/* Left: Playback controls */}
            <div className="flex items-center gap-6 justify-center">
              <button
                onClick={handlePrev}
                className="text-white/50 hover:text-white hover:scale-105 active:scale-95 transition-all duration-200"
                aria-label="Previous Track"
              >
                <SkipBack size={18} className="fill-current" />
              </button>
              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-black hover:scale-105 active:scale-95 transition-all duration-200 shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <Pause size={16} className="fill-black" />
                ) : (
                  <Play size={16} className="fill-black ml-0.5" />
                )}
              </button>
              <button
                onClick={handleNext}
                className="text-white/50 hover:text-white hover:scale-105 active:scale-95 transition-all duration-200"
                aria-label="Next Track"
              >
                <SkipForward size={18} className="fill-current" />
              </button>
            </div>

            {/* Center: Mini Player */}
            <div className="flex-1 max-w-sm w-full bg-black/30 border border-white/5 p-2 rounded-2xl flex items-center gap-3 relative overflow-hidden h-[52px]">
              {/* Artwork Thumbnail */}
              <div className="w-9 h-9 flex-shrink-0 overflow-hidden bg-white/5 rounded-lg border border-white/10">
                <img src={currentTrack.cover} alt={currentTrack.title} className="w-full h-full object-cover" />
              </div>

              {/* Text Info */}
              <div className="flex-1 min-w-0 pr-2">
                <h5 className="text-[11px] font-black text-white truncate uppercase tracking-wider leading-none mb-1.5">
                  {currentTrack.title}
                </h5>
                <p className="text-[9px] text-white/40 font-mono tracking-widest uppercase leading-none">
                  DJ VANZI
                </p>
              </div>

              {/* Waveform Visualizer Canvas on the right */}
              <div className="w-20 h-8 flex-shrink-0 flex items-center justify-end relative pr-2">
                <canvas ref={canvasRef} className="w-full h-full cursor-default" />
              </div>

              {/* Progress bar at the absolute bottom of the mini player */}
              <div 
                onClick={handleScrub}
                className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 cursor-pointer hover:h-1.5 transition-all duration-150"
              >
                <div
                  className="h-full bg-gradient-to-r from-neon-cyan to-neon-orange relative"
                  style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Right: Shuffle, Repeat, Volume */}
            <div className="flex items-center gap-4 justify-center text-white/50">
              <button
                onClick={() => setIsShuffle(!isShuffle)}
                className={`hover:text-white transition-colors duration-200 ${isShuffle ? 'text-neon-cyan' : ''}`}
                title="Shuffle"
              >
                <Shuffle size={15} />
              </button>
              
              <button
                onClick={() => setIsLooping(!isLooping)}
                className={`hover:text-white transition-colors duration-200 ${isLooping ? 'text-neon-orange' : ''}`}
                title="Repeat"
              >
                <RotateCcw size={15} />
              </button>

              {/* Volume Button & Hidden Slider */}
              <div className="flex items-center gap-2 relative group">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="hover:text-white transition-colors duration-200"
                  aria-label="Mute"
                >
                  {isMuted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
                
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    setVolume(parseFloat(e.target.value));
                    setIsMuted(false);
                  }}
                  className="w-16 h-1 bg-white/10 accent-white hover:accent-neon-cyan transition-all rounded-lg cursor-pointer hidden md:block"
                  style={{
                    background: `linear-gradient(to right, #ffffff ${
                      (isMuted ? 0 : volume) * 100
                    }%, rgba(255,255,255,0.1) ${(isMuted ? 0 : volume) * 100}%)`
                  }}
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
