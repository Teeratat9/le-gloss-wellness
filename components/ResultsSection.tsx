import type { FacebookPost } from '@/lib/facebook';

// Before & After grid built from #รีวิวจากลูกค้าจริง posts (same as The Gloss Clinic).
export default function ResultsSection({ posts }: { posts: FacebookPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section id="results" className="bg-[var(--warm-white)]" style={{ padding: 'clamp(2rem, 6vw, 4rem) 4%' }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center max-w-[600px] mx-auto mb-8 reveal">
          <div
            className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
            style={{ fontFamily: 'var(--font-logo)' }}
          >
            Before & After
          </div>
          <h2
            className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal text-[var(--black)] leading-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            ผลลัพธ์ที่ <em className="not-italic text-[var(--gold)] font-medium">เห็นได้จริง</em>
          </h2>
        </div>

        <div className="max-h-[600px] md:max-h-[720px] overflow-y-auto rounded-xl" style={{ scrollbarGutter: 'stable' }}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {posts.map((post, i) => (
              <a
                key={post.id}
                href={post.permalink_url?.startsWith('http') ? post.permalink_url : `https://www.facebook.com${post.permalink_url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block aspect-square overflow-hidden rounded-xl reveal group"
              >
                <img
                  src={post.full_picture}
                  alt={`รีวิวลูกค้าจริง ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
