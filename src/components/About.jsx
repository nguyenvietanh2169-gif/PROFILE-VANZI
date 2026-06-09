import React, { useState } from 'react';
import { Volume2, Zap, Radio, CheckCircle } from 'lucide-react';

export default function About() {
  const [activeGenre, setActiveGenre] = useState(0);

  const genres = [
    {
      title: 'Melodic Techno',
      bpm: '122 - 126 BPM',
      desc: 'Ethereal synth structures, hypnotic arpeggios, and melancholic melodies built over driving basslines.',
      details: ['Tale of Us Inspired', 'Afterlife Style Leads', 'Atmospheric Textures'],
      color: 'border-neon-cyan/30 text-neon-cyan bg-neon-cyan/5',
      glow: 'shadow-[0_0_15px_rgba(0,240,255,0.15)] border-neon-cyan'
    },
    {
      title: 'Tech House',
      bpm: '124 - 128 BPM',
      desc: 'Energetic percussion coupled with minimalist synth hooks and driving grooves designed to keep the dancefloor moving.',
      details: ['Solid Grooves Vibe', 'Rolling Basslines', 'High Energy Rhythms'],
      color: 'border-neon-orange/30 text-neon-orange bg-neon-orange/5',
      glow: 'shadow-[0_0_15px_rgba(255,85,0,0.15)] border-neon-orange'
    },
    {
      title: 'Progressive House',
      bpm: '120 - 124 BPM',
      desc: 'Hypnotic, long-form build-ups, layered emotional melodies, and cinematic chord sequences that tell a sonic story.',
      details: ['Pryda-esque Chords', 'Evolving Journeys', 'Cinematic Soundscapes'],
      color: 'border-white/20 text-white bg-white/5',
      glow: 'shadow-[0_0_15px_rgba(255,255,255,0.15)] border-white'
    },
    {
      title: 'Hard Dance',
      bpm: '150 - 160 BPM',
      desc: 'Fast-paced, high-intensity rhythms characterized by heavy reverse bass, screeching synths, and euphoric melodies.',
      details: ['Hardstyle Influences', 'Heavy Reverse Bass', 'High-Energy Drops'],
      color: 'border-neon-orange/30 text-neon-orange bg-neon-orange/5',
      glow: 'shadow-[0_0_15px_rgba(255,85,0,0.15)] border-neon-orange'
    },
    {
      title: 'House',
      bpm: '120 - 125 BPM',
      desc: 'The classic four-on-the-floor beat coupled with soulful vocals, warm chords, and groovy basslines that form the foundation of dance music.',
      details: ['Groovy Basslines', 'Classic Soul Vocals', 'Four-on-the-Floor'],
      color: 'border-neon-cyan/30 text-neon-cyan bg-neon-cyan/5',
      glow: 'shadow-[0_0_15px_rgba(0,240,255,0.15)] border-neon-cyan'
    },
    {
      title: 'Psy Trance',
      bpm: '138 - 145 BPM',
      desc: 'Hypnotic rolling basslines combined with psychedelic soundscapes, rapid arpeggiated synth leads, and spiritual themes.',
      details: ['Trippy Soundscapes', 'Rolling Bass Rhythms', 'Mind-Bending FX'],
      color: 'border-white/20 text-white bg-white/5',
      glow: 'shadow-[0_0_15px_rgba(255,255,255,0.15)] border-white'
    },
    {
      title: 'Drum & Bass',
      bpm: '170 - 175 BPM',
      desc: 'Fast syncopated breakbeats integrated with heavy sub-basslines, atmospheric pads, and intense rhythmic structures.',
      details: ['Fast Breakbeats', 'Heavy Sub-Bass', 'Rhythmic Energy'],
      color: 'border-neon-orange/30 text-neon-orange bg-neon-orange/5',
      glow: 'shadow-[0_0_15px_rgba(255,85,0,0.15)] border-neon-orange'
    },
    {
      title: 'Hiphop',
      bpm: '85 - 100 BPM',
      desc: 'Urban street beats blending boom-bap rhythms or modern trap 808s with melodic samples and atmospheric textures.',
      details: ['Boom-Bap & Trap Beats', 'Melodic Sampling', '808 Basslines'],
      color: 'border-neon-cyan/30 text-neon-cyan bg-neon-cyan/5',
      glow: 'shadow-[0_0_15px_rgba(0,240,255,0.15)] border-neon-cyan'
    }
  ];

  return (
    <section
      id="bio"
      className="relative py-24 md:py-32 w-full overflow-hidden bg-[#0c0c0c] border-y border-white/5"
    >
      {/* Background glow */}
      <div className="absolute top-[50%] right-[-10%] w-[350px] h-[350px] rounded-full bg-neon-orange/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[5%] w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Side: Editorial Image Frame */}
        <div className="lg:col-span-5 flex justify-center w-full">
          <div className="relative w-full max-w-[380px] border border-white/10 group shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
            {/* Background glowing frame */}
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-orange to-neon-cyan rounded-none blur opacity-20 group-hover:opacity-40 transition duration-1000" />
            
            {/* Main Image Container */}
            <div className="relative w-full bg-[#121212] overflow-hidden">
              <img
                src="/images/about-winking.jpg"
                alt="DJ VANZI Editorial Portrait"
                className="w-full h-auto object-contain scale-100 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              {/* Image Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c]/80 via-transparent to-transparent z-10" />
              
              {/* Photo Overlay Caption */}
              <div className="absolute bottom-4 left-4 z-20">
                <p className="text-[10px] text-gray-400 font-semibold tracking-[0.35em] uppercase">
                  STUDIO SESSION / 2026
                </p>
              </div>
            </div>
            
            {/* Decorative Corner Tabs */}
            <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-neon-cyan pointer-events-none" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-neon-orange pointer-events-none" />
          </div>
        </div>

        {/* Right Side: Biography & Music Genres */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
          
          {/* Header */}
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-[0.35em] text-neon-cyan uppercase">
              THE ARTIST
            </span>
            <h2 className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-white">
              ABOUT VANZI
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-neon-cyan to-neon-orange" />
          </div>

          {/* Bio Text */}
          <div className="space-y-4 text-gray-400 text-sm md:text-base font-light leading-relaxed font-sans">
            <p>
              Khởi đầu hành trình âm nhạc chuyên nghiệp từ năm 2016, DJ VANZI đã nhanh chóng khẳng định dấu ấn cá nhân qua hàng loạt set diễn bùng nổ tại vô số club lớn nhỏ. Bằng kinh nghiệm thực chiến dày dặn trên các sân khấu sôi động, anh không chỉ làm chủ bàn mixer mà còn là người dẫn dắt cảm xúc, kết nối khán giả vào những hành trình âm thanh đầy lôi cuốn.
            </p>
            <p>
              Âm nhạc của VANZI là một thế giới đa sắc màu, không bị bó buộc trong bất kỳ giới hạn nào. Ở đó, người nghe có thể tìm thấy những giai điệu tươi sáng, ngập tràn năng lượng tích cực thúc đẩy đám đông, những khoảng lặng nhẹ nhàng, bay bổng đầy cảm xúc, hay cả những gam màu tối huyền bí, "ngầu" và gai góc đậm chất Techno. Sự biến hóa linh hoạt này giúp VANZI luôn mang tới những trải nghiệm âm nhạc độc bản và khó quên.
            </p>

            {/* Personal Info Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-0.5 font-mono">Tên thật / Real Name</span>
                <span className="text-white font-medium text-sm md:text-base">Nguyễn Việt Anh</span>
              </div>
              <div>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-0.5 font-mono">Ngày sinh / Date of Birth</span>
                <span className="text-white font-medium text-sm md:text-base">24/04/1998</span>
              </div>
            </div>
          </div>

          {/* Interactive Genres System */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.25em] text-white uppercase">
              SIGNATURE SOUNDS
            </h3>
            
            {/* Genre Selectors */}
            <div className="flex flex-wrap gap-2 md:gap-3">
              {genres.map((g, idx) => (
                <button
                  key={g.title}
                  onClick={() => setActiveGenre(idx)}
                  className={`px-4 py-2 border text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                    activeGenre === idx
                      ? g.glow + ' text-white bg-white/5'
                      : 'border-white/5 text-gray-500 hover:text-gray-300 hover:border-white/10'
                  }`}
                >
                  {g.title}
                </button>
              ))}
            </div>

            {/* Genre Detailed Panel */}
            <div className="p-6 bg-[#121212] border border-white/5 relative min-h-[160px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                  <span className="font-display font-bold text-sm text-white uppercase">
                    {genres[activeGenre].title}
                  </span>
                  <span className="text-[10px] tracking-widest text-neon-orange font-semibold uppercase font-mono">
                    {genres[activeGenre].bpm}
                  </span>
                </div>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  {genres[activeGenre].desc}
                </p>
              </div>

              {/* Bullet Points */}
              <div className="flex flex-wrap gap-x-6 gap-y-1 pt-4">
                {genres[activeGenre].details.map((detail, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                    <CheckCircle size={8} className="text-neon-cyan" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
