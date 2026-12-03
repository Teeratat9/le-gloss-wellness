'use client';

import { useState } from 'react';
import { FacebookKnowledgePost, KnowledgeCategory } from '@/lib/facebook';

interface KnowledgeSectionProps {
  facebookPosts?: FacebookKnowledgePost[];
}

type FilterTab = 'all' | KnowledgeCategory;

interface KnowledgeItem {
  id: string;
  category: KnowledgeCategory;
  caption: string;
  image?: string;
  createdTime: string;
  permalink: string;
}

const TAB_LABELS: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'wellness', label: 'Wellness' },
  { key: 'face', label: 'ปรับรูปหน้า' },
  { key: 'skinbooster', label: 'Skin Booster' },
  { key: 'machine', label: 'เครื่องมือ' },
];

const CATEGORY_LABELS: Record<KnowledgeCategory, string> = {
  wellness: 'Wellness',
  face: 'ปรับรูปหน้า',
  skinbooster: 'Skin Booster',
  machine: 'เครื่องมือ',
};

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
}

function extractCaption(text: string): string {
  return text.replace(/#[^\s#]+/g, '').trim();
}

export default function KnowledgeSection({ facebookPosts = [] }: KnowledgeSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [showAll, setShowAll] = useState(false);

  const items: KnowledgeItem[] = facebookPosts
    .map((p) => ({
      id: p.id,
      category: p.category,
      caption: p.message,
      image: p.full_picture,
      createdTime: p.created_time,
      permalink: p.permalink_url?.startsWith('http') ? p.permalink_url : `https://www.facebook.com${p.permalink_url}`,
    }))
    .sort((a, b) => new Date(b.createdTime).getTime() - new Date(a.createdTime).getTime());

  if (items.length === 0) return null;
  // Only show category tabs that have posts.
  const tabs = TAB_LABELS.filter((tab) => tab.key === 'all' || items.some((i) => i.category === tab.key));

  const filtered = activeTab === 'all' ? items : items.filter((i) => i.category === activeTab);
  const PAGE_SIZE = 9;
  const displayed = showAll ? filtered : filtered.slice(0, PAGE_SIZE);

  return (
    <section
      id="knowledge"
      className="py-[4rem] md:py-[6rem] bg-[var(--cream)]"
      style={{ padding: '4rem 4%' }}
    >
      {/* Section Header */}
      <div className="max-w-[1100px] mx-auto text-center mb-10 reveal">
        <div
          className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
          style={{ fontFamily: 'var(--font-logo)' }}
        >
          KNOWLEDGE
        </div>
        <h2
          className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal text-[var(--black)] leading-tight mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          เกร็ด<em className="not-italic text-[var(--gold)] font-medium">ความรู้</em>
        </h2>
        <p className="text-[0.92rem] font-light text-[var(--brown-light)]">
          ความรู้ความงามและสุขภาพจากทีมแพทย์ Le Gloss Wellness Clinic
        </p>
      </div>

      {/* Tab Filter */}
      <div className="max-w-[1100px] mx-auto flex flex-wrap gap-2 justify-center mb-10">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); setShowAll(false); }}
            className="text-[0.8rem] font-medium px-5 py-2 rounded-lg border-2 transition-all duration-200 cursor-pointer"
            style={
              activeTab === tab.key
                ? { background: 'var(--gold)', borderColor: 'var(--gold)', color: '#fff' }
                : { background: 'transparent', borderColor: 'var(--gold)', color: 'var(--gold-dark)' }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      {displayed.length > 0 ? (
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {displayed.map((item) => (
            <a
              key={item.id}
              href={item.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[var(--warm-white)] rounded-2xl border border-[var(--border-light)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[rgba(192,139,62,0.2)] overflow-hidden group reveal"
            >
              {item.image && (
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={CATEGORY_LABELS[item.category]}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="p-5 md:p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[0.65rem] px-2 py-0.5 rounded-lg bg-[rgba(192,139,62,0.1)] text-[var(--gold-dark)] font-medium">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <span className="text-[0.65rem] text-[var(--gray-warm)] font-light">
                    {formatDate(item.createdTime)}
                  </span>
                </div>

                <p className="text-[0.82rem] md:text-[0.85rem] font-light text-[var(--brown-text)] leading-relaxed line-clamp-4">
                  {extractCaption(item.caption)}
                </p>

                <div className="mt-3 text-[0.75rem] text-[var(--gold)] font-medium">
                  อ่านต่อ →
                </div>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="max-w-[700px] mx-auto text-center bg-[var(--warm-white)] border border-[var(--border-light)] rounded-xl p-8 text-[0.9rem] text-[var(--brown-light)]">
          ยังไม่พบบทความในหมวดนี้
        </div>
      )}

      {/* Show More */}
      {filtered.length > PAGE_SIZE && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-[var(--gold-dark)] border-2 border-[var(--gold)] bg-transparent px-8 py-3 rounded-lg transition-all duration-300 hover:bg-[var(--gold)] hover:text-white cursor-pointer"
          >
            {showAll ? 'แสดงน้อยลง' : `ดูเพิ่มเติม (${filtered.length - PAGE_SIZE} บทความ)`}
          </button>
        </div>
      )}
    </section>
  );
}
