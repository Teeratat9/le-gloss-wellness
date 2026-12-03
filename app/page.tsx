import {
  Car,
  Clock,
  Droplet,
  HeartPulse,
  MapPin,
  Phone,
  Quote,
  Scale,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  ThumbsUp,
  UserRoundCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import GalleryCarousel from '@/components/GalleryCarousel';
import RevealWrapper from '@/components/RevealWrapper';
import AboutPhotoSlider from '@/components/AboutPhotoSlider';
import ResultsSection from '@/components/ResultsSection';
import KnowledgeSection from '@/components/KnowledgeSection';
import FacebookReviewCards from '@/components/FacebookReviewCards';
import { getFacebookPosts, getFacebookReviewPosts, getFacebookKnowledgePosts, getFacebookPageReviews, getFacebookVideos } from '@/lib/facebook';
import HeroVideo from '@/components/HeroVideo';
import { asset } from '@/lib/config';
import { FacebookIcon, InstagramIcon, LineIcon, TikTokIcon } from '@/components/BrandIcons';

// ── Clinic constants ─────────────────────────────────────────────
const TEL = '098-2299-782';
const TEL_HREF = 'tel:0982299782';
const LINE_ID = '@legloss.ari';
const LINE_URL = 'https://line.me/R/ti/p/@legloss.ari';
const FB_URL = 'https://www.facebook.com/share/19LMNoSGnq/?mibextid=wwXIfr';
const IG_URL = 'https://www.instagram.com/leglosswellnessclinic';
const TIKTOK_URL = 'https://www.tiktok.com/@leglosswellness.ari';
const MAP_LINK = 'https://maps.app.goo.gl/sv7fLekBuvVjCGwP8';
const MAP_EMBED = 'https://www.google.com/maps?q=13.7828799,100.5474959&z=17&output=embed';

// The 3 hero services
const services = [
  {
    icon: Scale,
    title: 'Gloss Slim Perfect',
    subtitle: 'วิตามินช่วยผอม เร่งการเผาผลาญ',
    desc: 'โปรแกรมดูแลรูปร่างด้วยวิตามินและสารอาหารสูตรเฉพาะ ช่วยกระตุ้นระบบเผาผลาญ ฟื้นฟูความสดชื่นให้ร่างกาย ภายใต้การดูแลของแพทย์',
    forWho: 'เหมาะกับผู้ที่ต้องการดูแลรูปร่างและกระตุ้นการเผาผลาญอย่างมีระดับ',
  },
  {
    icon: Droplet,
    title: 'Skin Booster',
    subtitle: 'ฟื้นบำรุงผิว หน้าใส ผิวดีขึ้น',
    desc: 'เติมความชุ่มชื้นและสารบำรุงเข้มข้นเข้าสู่ชั้นผิวโดยตรง ช่วยให้ผิวฉ่ำวาว กระจ่างใส ดูสุขภาพดีจากภายใน รูขุมขนแลดูกระชับ',
    forWho: 'เหมาะกับผู้ที่ผิวหมองคล้ำ ขาดน้ำ และต้องการผิวใสสุขภาพดี',
  },
  {
    icon: HeartPulse,
    title: 'รักษาเส้นเลือดขอด',
    subtitle: 'Varicose Vein Treatment',
    desc: 'ดูแลปัญหาเส้นเลือดขอดบริเวณเรียวขา โดยแพทย์ผู้ชำนาญการ คืนความมั่นใจและความเบาสบายให้ทุกย่างก้าว',
    forWho: 'เหมาะกับผู้ที่มีปัญหาเส้นเลือดขอดและต้องการเรียวขาที่มั่นใจ',
  },
];

// Why choose us
const whyUs = [
  {
    icon: UserRoundCheck,
    title: 'ดูแลโดยทีมแพทย์',
    subtitle: 'Medical Team',
    desc: 'ทุกหัตถการดูแลโดยทีมแพทย์ ตั้งแต่การประเมินปัญหา ออกแบบการดูแล จนถึงการติดตามผลอย่างใกล้ชิด',
  },
  {
    icon: ShieldCheck,
    title: 'มาตรฐานความปลอดภัย',
    subtitle: 'Safe & Standards',
    desc: 'ความสะอาดและความปลอดภัยเป็นหัวใจสำคัญในทุกขั้นตอน เลือกใช้ผลิตภัณฑ์ที่ได้มาตรฐาน',
  },
  {
    icon: Sparkles,
    title: 'เทคโนโลยีทันสมัย',
    subtitle: 'Modern Technology',
    desc: 'คัดสรรเครื่องมือและนวัตกรรมการดูแลความงามและเวลเนสที่ทันสมัย เพื่อผลลัพธ์ที่ตรงจุด',
  },
  {
    icon: Target,
    title: 'ดูแลเฉพาะบุคคล',
    subtitle: 'Individualized Care',
    desc: 'ออกแบบการดูแลให้เหมาะกับปัญหาและเป้าหมายของแต่ละคน ไม่ใช่สูตรสำเร็จแบบเดียวกันทุกคน',
  },
];

// Placeholder testimonials — replace with real reviews from the clinic's social pages
const testimonials = [
  {
    name: 'คุณเอ',
    tag: 'Skin Booster',
    text: 'ประทับใจการดูแลมากค่ะ คุณหมอและพนักงานใส่ใจทุกขั้นตอน บรรยากาศคลินิกสวยหรู ผ่อนคลายสุด ๆ',
  },
  {
    name: 'คุณบี',
    tag: 'Gloss Slim Perfect',
    text: 'บริการดีมาก อธิบายละเอียดทุกขั้นตอน รู้สึกมั่นใจเพราะดูแลโดยแพทย์ กลับมาใช้บริการอีกแน่นอนค่ะ',
  },
  {
    name: 'คุณซี',
    tag: 'รักษาเส้นเลือดขอด',
    text: 'ปรึกษาแพทย์ได้ละเอียด ดูแลเอาใจใส่ตั้งแต่เริ่มจนติดตามผล ประทับใจความเป็นมืออาชีพของที่นี่มากค่ะ',
  },
];

export default async function Home() {
  const [reviewPosts, knowledgePosts, pageReviews, videos, galleryPosts] = await Promise.all([
    getFacebookReviewPosts(60),
    getFacebookKnowledgePosts(60),
    getFacebookPageReviews(12),
    getFacebookVideos(5),
    getFacebookPosts(60),
  ]);
  const resultPosts = reviewPosts.filter((post) => post.full_picture);

  return (
    <div className="min-h-screen flex flex-col">
      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': ['HealthAndBeautyBusiness', 'MedicalBusiness'],
            '@id': 'https://leglosswellness.com/#business',
            name: 'Le Gloss Wellness Clinic',
            alternateName: 'เลอกลอส เวลเนส คลินิก',
            description:
              'Le Gloss Wellness Clinic คลินิกความงามและเวลเนสระดับพรีเมียม ย่านอารีย์ กรุงเทพฯ ดูแลโดยทีมแพทย์',
            image: 'https://leglosswellness.com/reception-1.jpg',
            telephone: '+66982299782',
            priceRange: '$$',
            areaServed: 'อารีย์ กรุงเทพมหานคร',
            hasMap: MAP_LINK,
            sameAs: [FB_URL, IG_URL, TIKTOK_URL, LINE_URL],
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
              opens: '10:00',
              closes: '21:00',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 13.7828799,
              longitude: 100.5474959,
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'บริการความงามและเวลเนส',
              itemListElement: services.map((s) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: s.title },
              })),
            },
          }),
        }}
      />
      <Navbar showResults={resultPosts.length > 0} />

      <main>
        <RevealWrapper>
          {/* Hero Section */}
          <section className="pt-[108px] pb-10 lg:pb-0 bg-[var(--cream)] relative overflow-hidden">
            {/* Background shape */}
            <div
              className="absolute top-0 right-0 w-[55%] h-full hidden lg:block"
              style={{
                clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)',
                background: 'linear-gradient(135deg, var(--cream-dark), var(--beige))',
              }}
            />

            <div
              className="max-w-[1300px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10 lg:min-h-[calc(100vh-72px)]"
              style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 4% 0' }}
            >
              {/* Text */}
              <div className="pb-8 lg:pb-[5rem] relative z-10 animate-fade-up">
                {/* Slogan Badge */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
                  style={{
                    background: 'linear-gradient(135deg, rgba(192,139,62,0.12), rgba(187,217,232,0.12))',
                    border: '1px solid rgba(150,107,46,0.2)',
                  }}
                >
                  <span className="text-[var(--gold)] text-[0.85rem]">✦</span>
                  <span
                    className="text-[0.75rem] font-medium tracking-wider text-[var(--gold-dark)]"
                    style={{ fontFamily: 'var(--font-logo)' }}
                  >
                    Wellness &amp; Aesthetic — Ari
                  </span>
                </div>

                <h1
                  className="text-[clamp(2.4rem,4.5vw,3.8rem)] font-normal text-[var(--black)] leading-tight mb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  ดูแลความงาม<br />
                  อย่าง<em className="not-italic text-[var(--gold)] font-medium">มีระดับ</em>
                </h1>
                <p
                  className="text-[clamp(0.9rem,1.5vw,1.1rem)] font-light text-[var(--gold-dark)] tracking-wide mb-6"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Your ultimate Beauty Destination
                </p>
                <p className="text-[1rem] font-light text-[var(--brown-light)] leading-relaxed max-w-[440px] mb-8">
                  คลินิกความงามและเวลเนสระดับพรีเมียม ดูแลโดยทีมแพทย์ ย่านอารีย์ กรุงเทพฯ — Gloss Slim Perfect · Skin Booster · รักษาเส้นเลือดขอด
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={LINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-[0.9rem] font-medium text-white px-8 py-3.5 rounded-lg transition-all duration-300 hover:-translate-y-0.5 shadow-md"
                    style={{ background: 'var(--cta)', boxShadow: '0 4px 15px rgba(150,107,46,.3)' }}
                  >
                    นัดปรึกษาฟรี
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center gap-2 text-[0.9rem] font-medium text-[var(--gold-dark)] border-2 border-[var(--gold)] px-7 py-3 rounded-lg transition-all duration-300 hover:bg-[var(--gold)] hover:text-white"
                  >
                    ดูบริการ →
                  </a>
                </div>
              </div>

              {/* Hero: latest Facebook videos like The Gloss; clinic photo if none */}
              {videos.length > 0 ? (
              <div className="lg:justify-self-end w-full flex justify-center lg:justify-end">
                <HeroVideo videos={videos} />
              </div>
              ) : (
              <div className="relative animate-fade-up lg:justify-self-end w-full">
                <div className="aspect-[4/5] max-h-[560px] w-full rounded-[1.5rem] overflow-hidden shadow-xl">
                  <img
                    src={asset("/reception-1.jpg")}
                    alt="โซนต้อนรับ Le Gloss Wellness Clinic"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute -bottom-4 -left-4 hidden sm:block bg-[var(--warm-white)] rounded-xl px-5 py-3 shadow-lg border border-[var(--border-light)]"
                >
                  <div className="flex items-center gap-2 text-[var(--gold-dark)]">
                    <Clock className="w-4 h-4" strokeWidth={1.8} />
                    <span className="text-[0.82rem] font-medium">เปิดทุกวัน 10.00–21.00 น.</span>
                  </div>
                </div>
              </div>
              )}
            </div>
          </section>

          {/* USP Bar */}
          <div className="bg-[var(--warm-white)] border-t border-b border-[var(--border-light)] reveal" style={{ padding: 'clamp(1.2rem, 3vw, 1.8rem) 4%' }}>
            <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: UserRoundCheck, title: 'ดูแลโดยทีมแพทย์', desc: 'ทุกหัตถการประเมินและดูแลโดยแพทย์' },
                { icon: ShieldCheck, title: 'สะอาด ปลอดภัย', desc: 'มาตรฐานความสะอาดและความปลอดภัยทุกขั้นตอน' },
                { icon: Sparkles, title: 'บรรยากาศพรีเมียม', desc: 'พื้นที่ดูแลความงามที่เป็นส่วนตัวและผ่อนคลาย' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[var(--cream)] rounded-lg flex items-center justify-center text-[var(--gold)] flex-shrink-0">
                      <Icon className="w-5 h-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[1rem] text-[var(--black)] mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>{item.title}</h4>
                      <p className="text-[0.8rem] text-[var(--brown-light)] font-light">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Gallery */}
          <GalleryCarousel posts={galleryPosts} />

          {/* About Section */}
          <section id="about" className="bg-[var(--warm-white)]" style={{ padding: 'clamp(2rem, 6vw, 4rem) 4%' }}>
            <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-center">
              {/* Clinic photos slideshow */}
              <AboutPhotoSlider />

              {/* Text */}
              <div className="reveal">
                <div
                  className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
                  style={{ fontFamily: 'var(--font-logo)' }}
                >
                  About The Clinic
                </div>
                <h2
                  className="text-[clamp(1.8rem,3vw,2.4rem)] font-medium text-[var(--black)] mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Le Gloss Wellness Clinic
                </h2>
                <p className="text-[0.95rem] font-normal text-[var(--gold-dark)] mb-6">เลอกลอส เวลเนส คลินิก — ย่านอารีย์</p>
                <p className="text-[0.92rem] font-light text-[var(--brown-light)] leading-[1.9] mb-6">
                  ที่ Le Gloss เราเชื่อว่า <em className="not-italic text-[var(--gold-dark)] font-medium">&ldquo;Beauty is not in the face; beauty is a light in the heart&rdquo;</em> — ความงามที่แท้จริงเริ่มต้นจากสุขภาพและความมั่นใจภายใน<br /><br />
                  เราดูแลความงามและเวลเนสอย่างมีระดับ โดยทีมแพทย์ ในบรรยากาศที่หรูหราและเป็นส่วนตัว ด้วยบริการหลากหลาย ทั้ง Gloss Slim Perfect, Skin Booster และการรักษาเส้นเลือดขอด เพื่อให้คุณดูดีและรู้สึกดีในแบบของคุณ
                </p>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-[var(--gold-dark)] border-2 border-[var(--gold)] bg-transparent px-7 py-3 rounded-lg transition-all duration-300 hover:bg-[var(--gold)] hover:text-white"
                >
                  ดูบริการทั้งหมด →
                </a>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="bg-[var(--cream)]" style={{ padding: 'clamp(2.5rem, 8vw, 6rem) 4%' }}>
            <div className="max-w-[1200px] mx-auto">
              {/* Header */}
              <div className="text-center max-w-[620px] mx-auto mb-14 reveal">
                <div
                  className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
                  style={{ fontFamily: 'var(--font-logo)' }}
                >
                  Our Services
                </div>
                <h2
                  className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal text-[var(--black)] leading-tight mb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  บริการเด่นของ <em className="not-italic text-[var(--gold)] font-medium">เรา</em>
                </h2>
                <p className="text-[0.92rem] font-light text-[var(--brown-light)]">
                  ดูแลความงามและสุขภาพอย่างครบวงจร โดยทีมแพทย์ผู้ชำนาญการ
                </p>
              </div>

              {/* Service Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((service, si) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={si}
                      className="bg-[var(--warm-white)] rounded-2xl border border-[var(--border-light)] transition-all duration-400 hover:-translate-y-1 hover:shadow-lg group relative overflow-hidden reveal"
                      style={{ padding: 'clamp(1.6rem, 4vw, 2.4rem) clamp(1.4rem, 3vw, 2rem)' }}
                    >
                      {/* Hover bar */}
                      <div
                        className="absolute top-0 left-0 w-1 h-0 group-hover:h-full transition-all duration-400"
                        style={{ background: 'var(--gold)' }}
                      />

                      <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 text-[var(--gold)]" style={{ background: 'linear-gradient(135deg, rgba(192,139,62,0.14), rgba(187,217,232,0.14))' }}>
                        <Icon className="w-7 h-7" strokeWidth={1.7} />
                      </div>

                      <h3 className="text-[1.3rem] font-semibold text-[var(--black)] mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                        {service.title}
                      </h3>
                      <div className="text-[0.82rem] font-medium text-[var(--gold-dark)] mb-3">
                        {service.subtitle}
                      </div>
                      <p className="text-[0.88rem] font-light text-[var(--brown-light)] leading-relaxed mb-4">
                        {service.desc}
                      </p>
                      <div className="flex items-start gap-2 text-[0.82rem] text-[var(--brown-text)] font-light border-t border-[var(--border-light)] pt-4">
                        <Target className="w-4 h-4 text-[var(--gold)] flex-shrink-0 mt-0.5" strokeWidth={1.8} />
                        <span>{service.forWho}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Disclaimer under services */}
              <p className="text-center text-[0.8rem] text-[var(--brown-light)] font-light mt-8 reveal">
                <span className="text-[var(--sky-deep)]">*</span> ผลลัพธ์ขึ้นอยู่กับแต่ละบุคคล ควรปรึกษาแพทย์ก่อนรับบริการ
              </p>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="bg-[var(--cream-dark)]" style={{ padding: 'clamp(2.5rem, 8vw, 6rem) 4%' }}>
            <div className="max-w-[1100px] mx-auto">
              <div className="text-center max-w-[600px] mx-auto mb-14 reveal">
                <div
                  className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
                  style={{ fontFamily: 'var(--font-logo)' }}
                >
                  Why Choose Us
                </div>
                <h2
                  className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal text-[var(--black)] leading-tight mb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  ทำไมต้อง <em className="not-italic text-[var(--gold)] font-medium">Le Gloss</em>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {whyUs.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="bg-[var(--warm-white)] rounded-2xl p-8 border border-[var(--border-light)] text-center reveal transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="w-16 h-16 rounded-full flex items-center justify-center text-[var(--gold)] mx-auto mb-5" style={{ background: 'linear-gradient(135deg, rgba(192,139,62,0.15), rgba(187,217,232,0.15))' }}>
                        <Icon className="w-8 h-8" strokeWidth={1.7} />
                      </div>
                      <h3 className="text-[1.15rem] font-semibold text-[var(--black)] mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                        {item.title}
                      </h3>
                      <div
                        className="text-[0.66rem] font-medium tracking-[0.2em] uppercase text-[var(--gold)] mb-4"
                        style={{ fontFamily: 'var(--font-logo)' }}
                      >
                        {item.subtitle}
                      </div>
                      <p className="text-[0.86rem] font-light text-[var(--brown-light)] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Before & After — #รีวิวจากลูกค้าจริง posts with photos */}
          <ResultsSection posts={resultPosts} />

          {/* Knowledge — #เกร็ดความรู้... posts */}
          <KnowledgeSection facebookPosts={knowledgePosts} />

          {/* Reviews / Social proof */}
          <section id="reviews" className="bg-[var(--warm-white)]" style={{ padding: 'clamp(2.5rem, 8vw, 6rem) 4%' }}>
            <div className="max-w-[1100px] mx-auto">
              <div className="text-center max-w-[600px] mx-auto mb-12 reveal">
                <div
                  className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
                  style={{ fontFamily: 'var(--font-logo)' }}
                >
                  Reviews
                </div>
                <h2
                  className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal text-[var(--black)] leading-tight mb-4"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  รีวิวความ<em className="not-italic text-[var(--gold)] font-medium">ประทับใจ</em>จากลูกค้า
                </h2>
                <p className="text-[0.92rem] font-light text-[var(--brown-light)]">
                  ประสบการณ์จริงจากลูกค้าที่เลือกดูแลตัวเองกับ Le Gloss Wellness Clinic
                </p>
              </div>

              <FacebookReviewCards posts={reviewPosts.slice(0, 9)} />

              {/* Facebook page recommendations; placeholders until the token can read them */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {pageReviews.length > 0 && pageReviews.map((r, i) => (
                  <div
                    key={i}
                    className="bg-[var(--cream)] rounded-2xl p-7 border border-[var(--border-light)] reveal relative"
                  >
                    <Quote className="w-8 h-8 text-[var(--gold)] opacity-30 mb-3" strokeWidth={1.5} />
                    <div className="inline-flex items-center gap-1.5 mb-3 text-[0.75rem] font-medium text-[var(--gold-dark)]">
                      <ThumbsUp className="w-4 h-4" strokeWidth={2} /> แนะนำ Le Gloss Wellness Clinic
                    </div>
                    <p className="text-[0.9rem] font-light text-[var(--brown-text)] leading-relaxed mb-5 line-clamp-6">
                      &ldquo;{r.review_text}&rdquo;
                    </p>
                    <div className="flex items-center justify-between border-t border-[var(--border-light)] pt-4 gap-3">
                      <div className="min-w-0">
                        <div className="text-[0.9rem] font-semibold text-[var(--black)] truncate" style={{ fontFamily: 'var(--font-display)' }}>{r.reviewer || 'ผู้ใช้ Facebook'}</div>
                        <div className="text-[0.7rem] text-[var(--gray-warm)]">
                          {new Date(r.created_time).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Bangkok' })}
                        </div>
                      </div>
                      <span className="text-[0.6rem] font-semibold px-2 py-0.5 rounded-lg bg-[rgba(59,89,152,0.1)] text-[#3b5998] flex-shrink-0">Facebook</span>
                    </div>
                  </div>
                ))}
                {pageReviews.length === 0 && testimonials.map((t, i) => (
                  <div
                    key={i}
                    className="bg-[var(--cream)] rounded-2xl p-7 border border-[var(--border-light)] reveal relative"
                  >
                    <Quote className="w-8 h-8 text-[var(--gold)] opacity-30 mb-3" strokeWidth={1.5} />
                    <div className="flex gap-0.5 mb-3 text-[var(--gold)]">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-current" strokeWidth={0} />
                      ))}
                    </div>
                    <p className="text-[0.9rem] font-light text-[var(--brown-text)] leading-relaxed mb-5">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="flex items-center justify-between border-t border-[var(--border-light)] pt-4">
                      <span className="text-[0.9rem] font-semibold text-[var(--black)]" style={{ fontFamily: 'var(--font-display)' }}>{t.name}</span>
                      <span className="text-[0.72rem] font-medium text-[var(--gold-dark)] bg-[var(--sky-soft)] px-2.5 py-1 rounded-full">{t.tag}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social buttons */}
              <div className="flex flex-wrap gap-3 justify-center reveal">
                <a href={FB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-[0.86rem] text-[var(--brown-text)] border border-[var(--border-light)] bg-[var(--warm-white)] transition-all duration-300 hover:border-[var(--gold)] hover:-translate-y-0.5">
                  <FacebookIcon className="w-4 h-4 text-[#1877F2]" /> Facebook
                </a>
                <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-[0.86rem] text-[var(--brown-text)] border border-[var(--border-light)] bg-[var(--warm-white)] transition-all duration-300 hover:border-[var(--gold)] hover:-translate-y-0.5">
                  <InstagramIcon className="w-4 h-4 text-[#E4405F]" /> Instagram
                </a>
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-[0.86rem] text-[var(--brown-text)] border border-[var(--border-light)] bg-[var(--warm-white)] transition-all duration-300 hover:border-[var(--gold)] hover:-translate-y-0.5">
                  <TikTokIcon className="w-4 h-4 text-[#000]" /> TikTok
                </a>
              </div>
            </div>
          </section>
        </RevealWrapper>

        {/* Location & Contact */}
        <section id="contact" className="bg-[var(--cream)]" style={{ padding: 'clamp(2.5rem, 8vw, 6rem) 4%' }}>
          <div className="max-w-[1100px] mx-auto">
            <div className="text-center max-w-[600px] mx-auto mb-12 reveal">
              <div
                className="text-[0.7rem] font-medium tracking-[0.3em] uppercase text-[var(--gold)] mb-2"
                style={{ fontFamily: 'var(--font-logo)' }}
              >
                Visit Us
              </div>
              <h2
                className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-normal text-[var(--black)] leading-tight mb-4"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                ที่ตั้ง &amp; <em className="not-italic text-[var(--gold)] font-medium">ติดต่อเรา</em>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Info card */}
              <div className="bg-[var(--warm-white)] rounded-2xl p-7 md:p-9 border border-[var(--border-light)] reveal">
                <h3 className="text-[1.5rem] font-semibold text-[var(--black)] mb-1" style={{ fontFamily: 'var(--font-display)' }}>Le Gloss Wellness Clinic</h3>
                <div
                  className="text-[0.66rem] font-medium tracking-[0.25em] uppercase text-[var(--gold)] mb-6"
                  style={{ fontFamily: 'var(--font-logo)' }}
                >
                  สาขาอารีย์ · Ari Branch
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 text-[0.9rem] text-[var(--brown-text)] font-light">
                    <MapPin className="w-5 h-5 text-[var(--gold)] flex-shrink-0 mt-0.5" strokeWidth={1.7} />
                    <span>ย่านอารีย์ กรุงเทพมหานคร — <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="text-[var(--gold-dark)] underline underline-offset-2 hover:text-[var(--gold)]">เปิดใน Google Maps</a></span>
                  </div>
                  <div className="flex items-center gap-3 text-[0.9rem] text-[var(--brown-text)] font-light">
                    <Clock className="w-5 h-5 text-[var(--gold)] flex-shrink-0" strokeWidth={1.7} />
                    <span>เปิดทุกวัน จันทร์–อาทิตย์ 10.00–21.00 น.</span>
                  </div>
                  <div className="flex items-center gap-3 text-[0.9rem] text-[var(--brown-text)] font-light">
                    <Car className="w-5 h-5 text-[var(--gold)] flex-shrink-0" strokeWidth={1.7} />
                    <span>เดินทางสะดวก ใกล้ BTS อารีย์</span>
                  </div>
                  <div className="flex items-center gap-3 text-[0.9rem] text-[var(--brown-text)] font-light">
                    <Phone className="w-5 h-5 text-[var(--gold)] flex-shrink-0" strokeWidth={1.7} />
                    <a href={TEL_HREF} className="hover:text-[var(--gold)] transition-colors">{TEL}</a>
                  </div>
                  <div className="flex items-center gap-3 text-[0.9rem] text-[var(--brown-text)] font-light">
                    <LineIcon className="w-5 h-5 text-[#06C755] flex-shrink-0" />
                    <span>LINE: <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition-colors">{LINE_ID}</a></span>
                  </div>
                  <div className="flex items-center gap-3 text-[0.9rem] text-[var(--brown-text)] font-light">
                    <InstagramIcon className="w-5 h-5 text-[#E4405F] flex-shrink-0" />
                    <span>IG: <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition-colors">leglosswellnessclinic</a></span>
                  </div>
                  <div className="flex items-center gap-3 text-[0.9rem] text-[var(--brown-text)] font-light">
                    <TikTokIcon className="w-5 h-5 text-[#000] flex-shrink-0" />
                    <span>TikTok: <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition-colors">Leglosswellness.ari</a></span>
                  </div>
                  <div className="flex items-center gap-3 text-[0.9rem] text-[var(--brown-text)] font-light">
                    <FacebookIcon className="w-5 h-5 text-[#1877F2] flex-shrink-0" />
                    <span>Facebook: <a href={FB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition-colors">Le Gloss Wellness Clinic</a></span>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-[var(--border-light)] min-h-[340px] reveal">
                <iframe
                  src={MAP_EMBED}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '340px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Le Gloss Wellness Clinic — อารีย์"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--gold-dark), var(--gold))', padding: 'clamp(2.5rem, 7vw, 5rem) 4%' }}>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,255,255,.1), transparent)' }}
          />
          <div className="max-w-[700px] mx-auto text-center relative z-10">
            <h2 className="text-[clamp(1.8rem,3vw,2.4rem)] font-normal text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              พร้อมดูแลคุณ — นัดปรึกษาวันนี้
            </h2>
            <p className="text-[0.95rem] text-white/80 font-light mb-8">
              ปรึกษาทีมแพทย์ฟรี ไม่มีค่าใช้จ่าย ทักแชทเพื่อสอบถามโปรโมชั่นและนัดหมาย
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white text-[0.9rem] transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: '#06C755' }}
              >
                <LineIcon className="w-4 h-4" />
                LINE {LINE_ID}
              </a>
              <a
                href={TEL_HREF}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-[0.9rem] transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: '#fff', color: 'var(--gold-dark)' }}
              >
                <Phone className="w-4 h-4" strokeWidth={2} />
                โทร {TEL}
              </a>
              <a
                href={FB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white text-[0.9rem] transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: '#1877F2' }}
              >
                <FacebookIcon className="w-4 h-4" />
                Facebook
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--black)] text-white/45" style={{ padding: 'clamp(2rem, 5vw, 4rem) 4% 5rem' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pb-10 md:pb-12 border-b border-white/10">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <img src={asset("/logo.png")} alt="Le Gloss Wellness Clinic" className="w-auto mb-4" style={{ height: '3.5rem' }} />
              <p className="text-[0.82rem] leading-[1.7] font-light max-w-[280px]">
                Le Gloss Wellness Clinic — ดูแลความงามอย่างมีระดับ โดยทีมแพทย์ ย่านอารีย์ กรุงเทพฯ
              </p>
            </div>

            {/* Services */}
            <div>
              <h5 className="text-[0.75rem] font-medium text-white/70 tracking-[0.2em] uppercase mb-5" style={{ fontFamily: 'var(--font-logo)' }}>Services</h5>
              <ul className="space-y-2.5">
                {services.map((s) => (
                  <li key={s.title}>
                    <a href="#services" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">{s.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Menu */}
            <div>
              <h5 className="text-[0.75rem] font-medium text-white/70 tracking-[0.2em] uppercase mb-5" style={{ fontFamily: 'var(--font-logo)' }}>Menu</h5>
              <ul className="space-y-2.5">
                <li><a href="#about" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">เกี่ยวกับเรา</a></li>
                <li><a href="#services" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">บริการ</a></li>
                <li><a href="#reviews" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">รีวิว</a></li>
                <li><a href="#contact" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">ติดต่อ</a></li>
              </ul>
            </div>

            {/* Follow */}
            <div>
              <h5 className="text-[0.75rem] font-medium text-white/70 tracking-[0.2em] uppercase mb-5" style={{ fontFamily: 'var(--font-logo)' }}>Follow Us</h5>
              <ul className="space-y-2.5">
                <li><a href={FB_URL} target="_blank" rel="noopener noreferrer" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">Facebook</a></li>
                <li><a href={IG_URL} target="_blank" rel="noopener noreferrer" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">Instagram</a></li>
                <li><a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">TikTok</a></li>
                <li><a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="text-[0.82rem] text-white/45 hover:text-[var(--gold)] transition-colors font-light">LINE {LINE_ID}</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 pt-8 text-[0.72rem] text-center">
            <span>© 2026 Le Gloss Wellness Clinic — All Rights Reserved</span>
            <span className="text-white/40">*ผลลัพธ์ขึ้นอยู่กับแต่ละบุคคล</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
