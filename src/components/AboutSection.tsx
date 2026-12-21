import { ArrowDownRight } from 'lucide-react';
import { IMAGES } from '../data/academyData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onEnrollClick: () => void;
}

export function AboutSection({ onEnrollClick }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-b border-[#E2E7E3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Image */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="h-full overflow-hidden rounded-sm border border-[#E2E7E3] bg-[#F9FAF7] aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
              <SafeImage
                src={IMAGES.aboutStudy}
                alt="Calm modern home study corner with an open Quran on a wooden stand beside a laptop and notebook"
                fallbackTitle="About Al Quran Online Classes"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#8A6518] mb-2">About Us</p>
            <h2
              className="font-display font-semibold text-[#0B3B2E] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)', textWrap: 'balance' }}
            >
              Bringing Reverent Quran Learning Directly Into Your Home
            </h2>

            <p className="mt-5 text-base text-[#4F5F59] leading-relaxed">
              Al Quran Online Classes connects families across the globe with qualified male and
              female teachers for calm, structured, one-to-one Quran education. Whether your child
              is taking their very first step with Noorani Qaida or you are an adult refining your
              Tajweed and memorization, every lesson proceeds at a comfortable, encouraging pace.
            </p>

            <p className="mt-4 text-base text-[#4F5F59] leading-relaxed">
              Without the stress of commuting, students learn from a peaceful space at home while
              receiving consistent individual attention, clear pronunciation guidance, and regular
              revision grounded in authentic Islamic etiquette.
            </p>

            <dl className="mt-8 pt-6 border-t border-[#E2E7E3] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <dt className="text-xs text-[#4F5F59]">Learners Welcome</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#0B3B2E]">
                  Kids &amp; Adults
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4F5F59]">Faculty Options</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#0B3B2E]">
                  Male &amp; Female
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#4F5F59]">Session Format</dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-[#0B3B2E]">
                  Private 1-to-1
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <button
                type="button"
                onClick={onEnrollClick}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3B2E] border-b border-[#B88A2E] pb-1 hover:text-[#8A6518] transition-colors cursor-pointer"
              >
                <span>Begin your enrollment</span>
                <ArrowDownRight className="w-4 h-4 text-[#B88A2E]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
