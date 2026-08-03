"use client";

import { useState, useEffect } from "react";
import { asset } from "@/lib/config";

const photos = [
  { src: asset("/reception-2.jpg"), alt: "โซนต้อนรับ Le Gloss Wellness Clinic" },
  { src: asset("/room-sculptra.jpg"), alt: "ห้องหัตถการของ Le Gloss Wellness Clinic" },
  { src: asset("/lounge-1.jpg"), alt: "โซนพักผ่อนของ Le Gloss Wellness Clinic" },
  { src: asset("/corridor-lounge.jpg"), alt: "มุมพักผ่อน VIP ของคลินิก" },
];

export default function AboutPhotoSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % photos.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative reveal">
      {/* Slide container */}
      <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
        {photos.map((photo, i) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
            loading={i === 0 ? "eager" : "lazy"}
          />
        ))}

        {/* Badge overlay */}
        <div
          className="absolute bottom-4 right-4 z-10 bg-[var(--gold)] text-white px-5 py-4 rounded-xl text-center shadow-lg"
          style={{ boxShadow: "0 8px 30px rgba(192,139,62,.4)" }}
        >
          <div
            className="text-[1.5rem] font-semibold leading-none"
            style={{ fontFamily: "var(--font-display)" }}
          >
            ดูแลโดยทีมแพทย์
          </div>
          <div className="text-[0.68rem] font-light mt-1 tracking-wide">Medical Wellness &amp; Aesthetic</div>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex gap-2 justify-center mt-4">
        {photos.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer border-none ${
              i === current
                ? "bg-[var(--gold)] w-6"
                : "bg-[var(--border-light)] w-1.5 hover:bg-[var(--gray-warm)]"
            }`}
            aria-label={`ดูรูปที่ ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
