import type { FacebookPost } from '@/lib/facebook';

function postUrl(post: FacebookPost): string {
  return post.permalink_url?.startsWith('http')
    ? post.permalink_url
    : `https://www.facebook.com${post.permalink_url}`;
}

export default function LatestPosts({ posts, pageUrl }: { posts: FacebookPost[]; pageUrl: string }) {
  if (posts.length === 0) return null;

  return (
    <section id="latest" className="bg-[var(--cream)]" style={{ padding: 'clamp(2.5rem, 8vw, 6rem) 4%' }}>
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center max-w-[600px] mx-auto mb-12 reveal">
          <div
            className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
            style={{ fontFamily: 'var(--font-logo)' }}
          >
            Latest Updates
          </div>
          <h2
            className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal text-[var(--black)] leading-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            อัปเดต <em className="not-italic text-[var(--gold)] font-medium">ล่าสุด</em>
          </h2>
          <p className="text-[0.92rem] font-light text-[var(--brown-light)]">
            โปรโมชั่น ข่าวสาร และความรู้ล่าสุดจากเพจ Le Gloss Wellness Clinic
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 mb-10">
          {posts.map((post) => (
            <a
              key={post.id}
              href={postUrl(post)}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-[var(--warm-white)] rounded-2xl overflow-hidden border border-[var(--border-light)] reveal transition-all duration-300 hover:border-[var(--gold)] hover:-translate-y-0.5"
            >
              <div className="aspect-square overflow-hidden bg-[var(--cream-dark)]">
                <img
                  src={post.full_picture}
                  alt={post.message?.slice(0, 80) || 'โพสต์จากเพจ Le Gloss'}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-3 md:p-5">
                <div className="text-[0.72rem] font-medium text-[var(--gold-dark)] mb-1.5">
                  {new Date(post.created_time).toLocaleDateString('th-TH', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'Asia/Bangkok',
                  })}
                </div>
                {post.message && (
                  <p className="text-[0.82rem] md:text-[0.88rem] font-light text-[var(--brown-text)] leading-relaxed line-clamp-3">
                    {post.message}
                  </p>
                )}
              </div>
            </a>
          ))}
        </div>

        <div className="text-center reveal">
          <a
            href={pageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-[0.86rem] text-[var(--brown-text)] border border-[var(--border-light)] bg-[var(--warm-white)] transition-all duration-300 hover:border-[var(--gold)] hover:-translate-y-0.5"
          >
            ดูโพสต์ทั้งหมดบน Facebook →
          </a>
        </div>
      </div>
    </section>
  );
}
