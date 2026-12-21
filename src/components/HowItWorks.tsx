import { MessageCircle } from 'lucide-react';
import { HOW_IT_WORKS, buildWhatsAppUrl } from '../data/academyData';

export function HowItWorks() {
  const startWhatsAppUrl = buildWhatsAppUrl(
    'Assalamu Alaikum! I would like to start learning Quran online and select my class timing.'
  );

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white border-b border-[#E2E7E3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2E7E3]">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#8A6518] mb-2">Simple Enrollment</p>
            <h2
              className="font-display font-semibold text-[#0B3B2E] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)', textWrap: 'balance' }}
            >
              How It Works
            </h2>
            <p className="mt-3 text-base text-[#4F5F59] leading-relaxed">
              Begin online Quran classes in four straightforward steps—no complicated registration
              required.
            </p>
          </div>

          <a
            href={startWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B3B2E] border border-[#0B3B2E]/25 hover:bg-[#0B3B2E] hover:text-white rounded-sm transition-colors whitespace-nowrap shrink-0 self-start md:self-auto min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Start on WhatsApp</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0">
          {HOW_IT_WORKS.map((item, idx) => (
            <div
              key={item.step}
              className={`flex flex-col ${
                idx > 0 ? 'lg:border-l lg:border-[#E2E7E3] lg:pl-8' : ''
              } ${idx < HOW_IT_WORKS.length - 1 ? 'lg:pr-8' : ''}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-display text-4xl font-semibold text-[#B88A2E] tabular-nums leading-none">
                  {item.step}
                </span>
                <span className="h-[1px] flex-1 bg-[#B88A2E]/35" aria-hidden="true" />
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#0B3B2E] leading-snug">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm text-[#4F5F59] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
