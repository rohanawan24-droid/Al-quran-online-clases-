import { ArrowUpRight } from 'lucide-react';
import { IMAGES, TEACHER_TRACKS } from '../data/academyData';
import { SafeImage } from './SafeImage';

interface TeachersSectionProps {
  onRequestTeacherPreference: (preference: string) => void;
}

export function TeachersSection({ onRequestTeacherPreference }: TeachersSectionProps) {
  return (
    <section id="teachers" className="py-20 lg:py-28 bg-[#F9FAF7] border-b border-[#E2E7E3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Faculty tracks */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#8A6518] mb-2">Our Faculty</p>
            <h2
              className="font-display font-semibold text-[#0B3B2E] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)', textWrap: 'balance' }}
            >
              Qualified Male &amp; Female Teachers
            </h2>
            <p className="mt-4 text-base text-[#4F5F59] leading-relaxed max-w-2xl">
              Students learn comfortably with experienced, respectful teachers chosen to match age,
              language, and learning goals. Separate male and female faculty ensure privacy and
              ease for every family member.
            </p>

            <div className="mt-9 divide-y divide-[#E2E7E3] border-t border-b border-[#E2E7E3]">
              {TEACHER_TRACKS.map((track) => (
                <div
                  key={track.title}
                  className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="max-w-lg">
                    <p className="text-xs font-medium text-[#8A6518] mb-1">{track.subtitle}</p>
                    <h3 className="font-display text-2xl font-semibold text-[#0B3B2E] leading-snug">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4F5F59] leading-relaxed">
                      {track.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestTeacherPreference(track.preferenceValue)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B3B2E] hover:text-[#8A6518] transition-colors whitespace-nowrap shrink-0 self-start sm:mt-1 cursor-pointer"
                  >
                    <span>Request Teacher</span>
                    <ArrowUpRight className="w-4 h-4 text-[#B88A2E]" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural Islamic arch photography */}
          <div className="lg:col-span-5 flex">
            <div className="w-full overflow-hidden rounded-t-[160px] rounded-b-sm border border-[#B88A2E]/35 bg-[#0B3B2E] aspect-[3/4] lg:aspect-auto lg:min-h-[480px]">
              <SafeImage
                src={IMAGES.geometricArch}
                alt="Traditional Islamic pointed archway with white stucco carving, emerald green zellige tilework, and hanging brass lantern"
                fallbackTitle="Qualified Quran Faculty"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
