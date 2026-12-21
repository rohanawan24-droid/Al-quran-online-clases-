import { MessageCircle, ArrowDownRight } from 'lucide-react';
import { buildWhatsAppUrl, HERO_HIGHLIGHTS, IMAGES } from '../data/academyData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onEnrollClick: () => void;
}

export function Hero({ onEnrollClick }: HeroProps) {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Assalamu Alaikum! I would like to learn more about Al Quran Online Classes.'
  );

  return (
    <section
      id="home"
      className="relative bg-[#F9FAF7] pattern-lattice-light border-b border-[#E2E7E3]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial content */}
          <div className="lg:col-span-6 flex flex-col justify-center animate-settle">
            <p
              className="font-arabic text-2xl sm:text-[28px] text-[#0B3B2E] leading-relaxed mb-4"
              dir="rtl"
              lang="ar"
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            <h1
              className="font-display font-semibold text-[#0B3B2E] leading-[1.06] tracking-tight max-w-xl"
              style={{
                fontSize: 'clamp(2.5rem, 4.6vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              Learn Quran Online From Home
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#4F5F59] leading-relaxed max-w-lg">
              Learn the Holy Quran with proper Tajweed from qualified teachers. One-to-one live
              classes welcoming children, adults, brothers, and sisters worldwide.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onEnrollClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0B3B2E] hover:bg-[#115240] rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[48px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A2E]"
              >
                <span>Enroll Now</span>
                <ArrowDownRight className="w-4 h-4 text-[#D4AF37]" />
              </button>

              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0B3B2E] bg-white hover:bg-[#F5EBD0]/40 border border-[#0B3B2E]/25 hover:border-[#B88A2E] rounded-sm transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2E]"
              >
                <MessageCircle className="w-4 h-4 text-[#0B3B2E]" />
                <span>Contact on WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E7E3] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#4F5F59]">
              <span>Worldwide Online Classes</span>
              <span aria-hidden="true" className="text-[#B88A2E]">
                ·
              </span>
              <span>WhatsApp &amp; Phone:</span>
              <a
                href="tel:+923244026317"
                className="font-semibold text-[#0B3B2E] hover:text-[#8A6518] tabular-nums transition-colors"
              >
                03244026317
              </a>
            </div>
          </div>

          {/* Right arch-inspired editorial photography */}
          <div className="lg:col-span-6 animate-settle-delay-1 flex">
            <div className="relative w-full overflow-hidden rounded-t-[160px] rounded-b-sm border border-[#B88A2E]/35 bg-[#0B3B2E] aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
              <SafeImage
                src={IMAGES.heroSanctuary}
                alt="An open Holy Quran on a carved walnut wooden rehal stand illuminated by warm golden morning sunlight through an Islamic lattice window"
                loading="eager"
                fallbackTitle="Learn Quran Online From Home"
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#072920]/45 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                <p className="font-display text-lg sm:text-xl leading-snug drop-shadow-sm">
                  Guided recitation rooted in traditional Tajweed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column hairline highlight strip */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-[#E2E7E3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-8 animate-settle-delay-2">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`${
                idx > 0 ? 'lg:border-l lg:border-[#E2E7E3] lg:pl-8' : ''
              } flex flex-col gap-1`}
            >
              <span className="text-sm font-semibold text-[#0B3B2E]">{item.label}</span>
              <span className="text-sm text-[#4F5F59] leading-relaxed">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
