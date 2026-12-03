import type { FacebookPost } from '@/lib/facebook';

// Review cards from #รีวิวจากลูกค้าจริง posts, styled like The Gloss Clinic's
// reviews. Shows an absolute date: the site is static, so "x days ago" would
// freeze at build time.

function reviewText(message = ''): string {
  const text = message
    .replace(/#[^\s#]+/g, '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n');
  const chars = Array.from(text);
  return chars.length > 300 ? chars.slice(0, 297).join('') + '...' : text;
}

export default function FacebookReviewCards({ posts }: { posts: FacebookPost[] }) {
  if (posts.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-6">
      {posts.map((post) => (
        <a
          key={post.id}
          href={post.permalink_url?.startsWith('http') ? post.permalink_url : `https://www.facebook.com${post.permalink_url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-[var(--warm-white)] rounded-2xl border border-[var(--border-light)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[rgba(192,139,62,0.2)] relative reveal overflow-hidden group"
        >
          {post.full_picture && (
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={post.full_picture}
                alt="รีวิวจากลูกค้าจริง"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          )}
          <div className="p-5 md:p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[0.65rem] px-2 py-0.5 rounded-lg bg-[rgba(192,139,62,0.1)] text-[var(--gold-dark)] font-medium">
                สาขาอารีย์
              </span>
              <span className="text-[0.6rem] font-semibold px-2 py-0.5 rounded-lg bg-[rgba(59,89,152,0.1)] text-[#3b5998]">
                Facebook
              </span>
            </div>
            <div className="text-[var(--gold)] text-[0.75rem] tracking-wider mb-2">★★★★★</div>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-[0.75rem] flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, var(--gold), var(--gold-dark))' }}
              >
                ✦
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[0.85rem] font-medium text-[var(--black)]">ลูกค้า Le Gloss Wellness Clinic</div>
                <div className="text-[0.65rem] text-[var(--gray-warm)]">
                  {new Date(post.created_time).toLocaleDateString('th-TH', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    timeZone: 'Asia/Bangkok',
                  })}
                </div>
              </div>
            </div>
            <p className="text-[0.82rem] md:text-[0.85rem] font-light text-[var(--brown-text)] leading-relaxed line-clamp-4 whitespace-pre-line">
              {reviewText(post.message)}
            </p>
            <div className="mt-3 text-[0.75rem] text-[var(--gold)] font-medium">อ่านต่อบน Facebook →</div>
          </div>
        </a>
      ))}
    </div>
  );
}
