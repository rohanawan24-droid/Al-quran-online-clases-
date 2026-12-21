import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Check } from 'lucide-react';
import {
  COURSE_FILTERS,
  COURSES,
  buildWhatsAppUrl,
  type CourseCategory,
  type CourseItem,
} from '../data/academyData';
import { SafeImage } from './SafeImage';

interface CoursesSectionProps {
  onSelectCourse: (courseTitle: string) => void;
}

export function CoursesSection({ onSelectCourse }: CoursesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CourseCategory>('all');

  const visibleCourses =
    activeFilter === 'all'
      ? COURSES
      : COURSES.filter((course) => course.category === activeFilter);

  return (
    <section id="courses" className="py-20 lg:py-28 bg-white border-b border-[#E2E7E3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header + interactive segmented filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E2E7E3]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#8A6518] mb-2">Structured Curriculum</p>
            <h2
              className="font-display font-semibold text-[#0B3B2E] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)', textWrap: 'balance' }}
            >
              Our Courses
            </h2>
            <p className="mt-3 text-base text-[#4F5F59] leading-relaxed">
              Six thoughtfully sequenced programs designed for steady progress—from first Arabic
              letters and daily duas to fluent Tajweed and full Quran memorization.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Quran courses"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F9FAF7] border border-[#E2E7E3] rounded-sm self-start lg:self-auto"
          >
            {COURSE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0B3B2E] ${
                    isActive
                      ? 'bg-[#0B3B2E] text-white'
                      : 'text-[#4F5F59] hover:text-[#0B3B2E] hover:bg-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric bento course layout */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7">
          {visibleCourses.map((course) => {
            const isFiltered = activeFilter !== 'all';
            const isFeatured = !isFiltered && Boolean(course.featured);
            return (
              <CourseCard
                key={course.id}
                course={course}
                featured={isFeatured}
                isFiltered={isFiltered}
                onSelectCourse={onSelectCourse}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface CourseCardProps {
  course: CourseItem;
  featured: boolean;
  isFiltered: boolean;
  onSelectCourse: (courseTitle: string) => void;
}

function CourseCard({
  course,
  featured,
  isFiltered,
  onSelectCourse,
}: CourseCardProps) {
  const courseWhatsAppUrl = buildWhatsAppUrl(
    `Assalamu Alaikum! I would like to enroll in the ${course.title} course at Al Quran Online Classes.`
  );

  if (featured && course.image) {
    return (
      <article className="md:col-span-2 lg:col-span-6 group border border-[#E2E7E3] bg-[#F9FAF7] rounded-sm overflow-hidden flex flex-col justify-between transition-colors hover:border-[#B88A2E]/60">
        <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B3B2E]">
          <SafeImage
            src={course.image}
            alt={course.imageAlt || course.title}
            fallbackTitle={course.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4F5F59] mb-3">
              <span className="font-semibold text-[#8A6518] tabular-nums">{course.number}.</span>
              <span>{course.audience}</span>
              <span aria-hidden="true" className="text-[#B88A2E]">
                ·
              </span>
              <span>{course.pace}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B3B2E] leading-snug">
              {course.title}
            </h3>

            <p className="mt-3 text-sm sm:text-[15px] text-[#4F5F59] leading-relaxed">
              {course.summary}
            </p>

            <ul className="mt-5 space-y-2">
              {course.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm text-[#182420] leading-relaxed"
                >
                  <Check className="w-4 h-4 text-[#0B3B2E] mt-0.5 shrink-0" strokeWidth={2} />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 pt-5 border-t border-[#E2E7E3] flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectCourse(course.title)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-[#0B3B2E] hover:bg-[#115240] px-5 py-2.5 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A2E]"
            >
              <span>Enroll in Course</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
            </button>

            <a
              href={courseWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B3B2E] hover:text-[#8A6518] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`${
        isFiltered ? 'lg:col-span-6' : 'lg:col-span-3'
      } md:col-span-1 border border-[#E2E7E3] bg-white hover:bg-[#F9FAF7]/60 rounded-sm p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#B88A2E]/60`}
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#4F5F59] mb-4">
          <span className="font-semibold text-[#8A6518] tabular-nums">{course.number}.</span>
          <span>{course.audience}</span>
        </div>

        <h3 className="font-display text-2xl font-semibold text-[#0B3B2E] leading-snug">
          {course.title}
        </h3>

        <p className="mt-1.5 text-xs text-[#8A6518] font-medium">{course.pace}</p>

        <p className="mt-4 text-sm text-[#4F5F59] leading-relaxed">{course.summary}</p>

        <ul className="mt-5 space-y-2 border-t border-[#E2E7E3]/80 pt-4">
          {course.outcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-2 text-xs sm:text-[13px] text-[#182420] leading-relaxed"
            >
              <Check className="w-3.5 h-3.5 text-[#0B3B2E] mt-0.5 shrink-0" strokeWidth={2} />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-4 border-t border-[#E2E7E3] flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => onSelectCourse(course.title)}
          className="w-full inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#0B3B2E] border border-[#0B3B2E]/25 hover:bg-[#0B3B2E] hover:text-white px-4 py-2.5 rounded-sm transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B3B2E]"
        >
          <span>Select Course</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>

        <a
          href={courseWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#4F5F59] hover:text-[#0B3B2E] py-1 transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp Inquiry</span>
        </a>
      </div>
    </article>
  );
}
