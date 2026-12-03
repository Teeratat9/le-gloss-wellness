'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { asset } from '@/lib/config';
import type { FacebookPost } from '@/lib/facebook';

interface GalleryImage {
  src: string;
  alt: string;
  url?: string;
}

// Le Gloss clinic atmosphere — real interior photos
const galleryImages: GalleryImage[] = [
  { src: asset('/reception-1.jpg'), alt: 'เคาน์เตอร์ต้อนรับ Le Gloss Wellness Clinic' },
  { src: asset('/reception-2.jpg'), alt: 'โซนต้อนรับหินอ่อนและทองของคลินิก' },
  { src: asset('/room-ultraformer.jpg'), alt: 'ห้องทรีตเมนต์ Ultraformer' },
  { src: asset('/room-sculptra.jpg'), alt: 'ห้องหัตถการ Sculptra' },
  { src: asset('/lounge-1.jpg'), alt: 'โซนพักผ่อนเก้าอี้ปรับเอน' },
  { src: asset('/corridor-rooms.jpg'), alt: 'ทางเดินสู่ห้องเลเซอร์และทรีตเมนต์' },
  { src: asset('/room-consult.jpg'), alt: 'ห้องปรึกษาแพทย์' },
  { src: asset('/corridor-lounge.jpg'), alt: 'มุมพักผ่อน VIP ของคลินิก' },
  { src: asset('/storefront-glass.jpg'), alt: 'หน้าร้าน Le Gloss Wellness Clinic' },
];

// "ผลงานที่ผ่านมา" from Facebook post photos, like The Gloss Clinic; the clinic
// interior photos are the fallback when the feed is unavailable.
export default function GalleryCarousel({ posts = [] }: { posts?: FacebookPost[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const postImages: GalleryImage[] = posts
    .filter((p) => p.full_picture)
    .map((p, i) => ({
      src: p.full_picture!,
      alt: `ผลงาน Le Gloss Wellness Clinic ${i + 1}`,
      url: p.permalink_url?.startsWith('http') ? p.permalink_url : `https://www.facebook.com${p.permalink_url}`,
    }));
  const showWorks = postImages.length > 0;
  const images = showWorks ? postImages : galleryImages;
  const totalItems = images.length;

  // Step by one measured card + gap, and stop once the last card is in view.
  // (Stepping by 100% of the track ignored the gap and the 2–3 cards per view
  // on tablet/desktop, so most slides scrolled past the end into blank space.)
  const trackRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState({ step: 0, visible: 1 });
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() => {
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      // getBoundingClientRect keeps sub-pixel widths; offsetWidth rounds and
      // the error accumulates across slides.
      const step = card.getBoundingClientRect().width + gap;
      const trackWidth = track.getBoundingClientRect().width;
      setLayout({ step, visible: Math.max(1, Math.round((trackWidth + gap) / step)) });
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);
  const positions = Math.max(1, totalItems - layout.visible + 1);
  const index = currentIndex % positions;

  // Auto-slide every 4 seconds
  useEffect(() => {
    if (positions <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % positions);
    }, 4000);
    return () => clearInterval(interval);
  }, [positions]);

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % positions);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + positions) % positions);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="gallery" className="py-[4rem] md:py-[6rem] bg-[var(--warm-white)] overflow-hidden relative" style={{ padding: '4rem 0' }}>
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: '90vw',
          maxWidth: '1200px',
          height: '90vw',
          maxHeight: '900px',
          background: 'radial-gradient(ellipse, rgba(192,139,62,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="text-center mb-8 md:mb-12 reveal" style={{ padding: '0 4%' }}>
        <div
          className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
          style={{ fontFamily: 'var(--font-logo)' }}
        >
          {showWorks ? 'Our Works' : 'Our Clinic'}
        </div>
        <h2
          className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal text-[var(--black)] leading-tight mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {showWorks ? (
            <>ผลงานที่ <em className="not-italic text-[var(--gold)] font-medium">ผ่านมา</em></>
          ) : (
            <>บรรยากาศภายใน <em className="not-italic text-[var(--gold)] font-medium">คลินิก</em></>
          )}
        </h2>
        <p className="text-[0.92rem] font-light text-[var(--brown-light)]">
          {showWorks
            ? 'คอลเลกชันผลลัพธ์จริงจากลูกค้าของเรา'
            : 'พื้นที่ดูแลความงามที่ออกแบบมาเพื่อความผ่อนคลายและเป็นส่วนตัว'}
        </p>
      </div>

      {/* Carousel — Responsive horizontal strip */}
      <div className="relative max-w-[1400px] mx-auto" style={{ padding: '0 2%' }}>
        {/* Nav Buttons */}
        <button
          onClick={goPrev}
          className="absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[var(--warm-white)] border border-[var(--border-light)] flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-[var(--gold)] hover:border-[var(--gold)] hover:text-white shadow-md"
          style={{ left: '0.5%' }}
          aria-label="Previous"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={goNext}
          className="absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-[var(--warm-white)] border border-[var(--border-light)] flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-[var(--gold)] hover:border-[var(--gold)] hover:text-white shadow-md"
          style={{ right: '0.5%' }}
          aria-label="Next"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Responsive card-based carousel */}
        <div className="overflow-hidden" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div
            ref={trackRef}
            className="flex gap-4 md:gap-6 transition-transform duration-500 ease-out"
            style={{
              transform: `translateX(-${index * layout.step}px)`,
            }}
          >
            {images.map((img, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-full md:w-[45%] lg:w-[30%]"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden group relative">
                  {img.url ? (
                    <a href={img.url} target="_blank" rel="noopener noreferrer" className="block w-full h-full">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </a>
                  ) : (
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6 md:mt-8">
          {Array.from({ length: positions }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full border-none cursor-pointer transition-all duration-400 ${
                i === index ? 'bg-[var(--gold)] w-7 rounded-[5px]' : 'bg-[var(--border-light)]'
              }`}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
