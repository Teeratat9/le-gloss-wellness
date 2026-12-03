'use client';

import { useState, useRef, useEffect } from 'react';
import { FacebookVideo } from '@/lib/facebook';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroVideoProps {
  videos: FacebookVideo[];
}

export default function HeroVideo({ videos }: HeroVideoProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto slide every 5 seconds
  useEffect(() => {
    if (!videos || videos.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev === videos.length - 1 ? 0 : prev + 1;
        if (scrollRef.current) {
          scrollRef.current.scrollTo({
            left: next * scrollRef.current.offsetWidth,
            behavior: 'smooth',
          });
        }
        return next;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [videos]);

  // Try to autoplay all visible videos on mount
  useEffect(() => {
    const videosEl = document.querySelectorAll('.hero-video-element');
    videosEl.forEach((v) => {
      try { (v as HTMLVideoElement).play().catch(() => {}); } catch {}
    });
  }, [currentIndex]);

  if (!videos || videos.length === 0) {
    return (
      <div
        className="w-full max-w-[480px] aspect-[3/4] rounded-[20px_20px_0_0] flex flex-col items-center justify-center gap-4 relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, rgba(196,139,62,0.08), rgba(196,139,62,0.15))',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 30%, rgba(212,168,84,.12), transparent 70%)',
          }}
        />
        <div className="w-20 h-20 rounded-full border-2 border-[var(--gold)] flex items-center justify-center opacity-50 relative z-10">
          ✦
        </div>
        <span className="text-[0.8rem] text-[var(--gold)] tracking-wider opacity-60 relative z-10">
          [ วิดีโอจาก Facebook ]
        </span>
      </div>
    );
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -1 : 1;
      const newIndex = Math.max(0, Math.min(videos.length - 1, currentIndex + scrollAmount));
      setCurrentIndex(newIndex);
      scrollRef.current.scrollTo({
        left: newIndex * scrollRef.current.offsetWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative z-10 flex flex-col items-center md:items-end justify-center w-full max-w-[320px] md:max-w-[480px] mx-auto lg:mx-0 animate-fade-up" style={{ animationDelay: '0.2s' }}>
      {/* Navigation arrows */}
      {videos.length > 1 && (
        <>
          <button
            onClick={() => scroll('left')}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg backdrop-blur-sm transition-opacity duration-300 disabled:opacity-30 hover:bg-white"
            style={{ marginLeft: '-20px' }}
          >
            <ChevronLeft className="w-5 h-5 text-[var(--gold-dark)]" />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={currentIndex === videos.length - 1}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg backdrop-blur-sm transition-opacity duration-300 disabled:opacity-30 hover:bg-white"
            style={{ marginRight: '-20px' }}
          >
            <ChevronRight className="w-5 h-5 text-[var(--gold-dark)]" />
          </button>
        </>
      )}

      {/* Video carousel */}
      <div
        ref={scrollRef}
        className="w-full flex gap-4 overflow-hidden rounded-[20px_20px_0_0] snap-x snap-mandatory"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {videos.map((video, index) => (
          <a
            key={video.id}
            href={video.permalink_url?.startsWith('http') ? video.permalink_url : `https://www.facebook.com${video.permalink_url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[320px] md:max-w-[480px] flex-shrink-0 rounded-[20px_20px_0_0] overflow-hidden relative group snap-center"
            style={{ aspectRatio: '3/4' }}
          >
            {/* Video */}
            <video
              className="hero-video-element w-full h-full object-cover pointer-events-none"
              src={video.source}
              poster={video.picture}
              autoPlay={index === 0}
              muted
              loop={index === 0}
              playsInline
              controlsList="nodownload"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg backdrop-blur-sm">
                <Play className="w-7 h-7 text-[var(--gold)] ml-1" fill="currentColor" />
              </div>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white text-[0.75rem] line-clamp-2 font-light">
                {video.description ? Array.from(video.description).slice(0, 80).join('') : 'ดูวิดีโอล่าสุดจาก Le Gloss Wellness Clinic'}
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Dots indicator */}
      {videos.length > 1 && (
        <div className="flex gap-2 mt-4 justify-center">
          {videos.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                scrollRef.current?.scrollTo({
                  left: index * (scrollRef.current.offsetWidth || 0),
                  behavior: 'smooth',
                });
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-[var(--gold)] w-4' : 'bg-[var(--gold)]/30'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
