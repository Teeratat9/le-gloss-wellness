"use client";

const slogans = [
  "Your ultimate Beauty Destination",
  "ดูแลความงามอย่างมีระดับ",
  "Beauty is not in the face; beauty is a light in the heart",
  "ดูแลโดยทีมแพทย์ผู้ชำนาญการ",
  "ผิวสวย กระจ่างใส เสริมความมั่นใจ",
  "ย่านอารีย์ · เปิดทุกวัน 10.00–21.00 น.",
];

export default function SloganTicker() {
  // Double the items for seamless loop
  const items = [...slogans, ...slogans];

  return (
    <div className="slogan-ticker-wrapper overflow-hidden bg-[var(--gold-dark)] relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, var(--gold-dark), transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, var(--gold-dark), transparent)' }} />

      <div className="slogan-ticker-track flex items-center whitespace-nowrap py-2">
        {items.map((slogan, i) => (
          <span key={i} className="slogan-ticker-item flex items-center">
            <span
              className="text-[0.72rem] md:text-[0.78rem] font-light text-white/90 tracking-wide px-6"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {slogan}
            </span>
            <span className="text-[0.5rem] text-[var(--gold-bright)] opacity-60">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
