import { MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_INFO, COURSES, NAV_LINKS, buildWhatsAppUrl } from '../data/academyData';

interface FooterProps {
  onSelectCourse: (courseTitle: string) => void;
}

export function Footer({ onSelectCourse }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Assalamu Alaikum! I would like information about Al Quran Online Classes.'
  );

  return (
    <footer className="bg-[#072920] text-white border-t border-[#B88A2E]/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#home" className="font-display text-2xl font-bold text-white tracking-tight">
              {ACADEMY_INFO.name}
            </a>
            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-sm">
              Dedicated one-to-one online Quran learning classes for children, adults, brothers, and
              sisters worldwide—taught with patience, sincerity, and proper Tajweed.
            </p>
            <p
              className="mt-5 font-arabic text-xl text-[#E5C158] leading-relaxed"
              dir="rtl"
              lang="ar"
            >
              وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#E5C158] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E5C158] mb-4">Our Courses</h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.title)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#E5C158] mb-4">WhatsApp Contact</h3>
            <div className="space-y-3 text-sm text-white/80">
              <a
                href={ACADEMY_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#E5C158] shrink-0" />
                <span>{ACADEMY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
              >
                <MessageCircle className="w-4 h-4 text-[#E5C158] shrink-0" />
                <span>WhatsApp: {ACADEMY_INFO.phoneDisplay}</span>
              </a>

              <div className="pt-3">
                <a
                  href={ACADEMY_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#072920] bg-[#E5C158] hover:bg-[#F5EBD0] rounded-sm transition-colors whitespace-nowrap min-h-[42px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>{ACADEMY_INFO.copyright}</p>
          <p>Worldwide Online Quran Academy</p>
        </div>
      </div>
    </footer>
  );
}
