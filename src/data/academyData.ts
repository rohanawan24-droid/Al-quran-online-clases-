export const ACADEMY_INFO = {
  name: 'Al Quran Online Classes',
  phoneDisplay: '03244026317',
  phoneHref: 'tel:+923244026317',
  whatsappNumber: '923244026317',
  whatsappBaseUrl: 'https://wa.me/923244026317',
  copyright: 'Copyright © 2026 Al Quran Online Classes. All Rights Reserved.',
};

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return ACADEMY_INFO.whatsappBaseUrl;
  }
  return `${ACADEMY_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroSanctuary: '/src/assets/images/hero_quran_sanctuary_1797875223335.jpg',
  aboutStudy: '/src/assets/images/about_online_learning_1797875223824.jpg',
  tajweedCloseup: '/src/assets/images/course_tajweed_closeup_1797875225064.jpg',
  kidsStudy: '/src/assets/images/course_kids_study_1797875223922.jpg',
  geometricArch: '/src/assets/images/islamic_geometric_arch_1797875223984.jpg',
};

export type CourseCategory = 'all' | 'foundations' | 'recitation' | 'islamic';

export interface CourseItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  audience: string;
  pace: string;
  summary: string;
  outcomes: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const COURSE_FILTERS: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: 'All Courses' },
  { id: 'foundations', label: 'Foundations' },
  { id: 'recitation', label: 'Recitation & Hifz' },
  { id: 'islamic', label: 'Islamic Knowledge' },
];

export const COURSES: CourseItem[] = [
  {
    id: 'noorani-qaida',
    number: '01',
    title: 'Noorani Qaida',
    category: 'foundations',
    categoryLabel: 'Foundations',
    audience: 'Children & Beginners',
    pace: '3–6 Months Typical',
    summary:
      'Step-by-step introduction to Arabic letters, correct articulation points (Makharij), vowel marks, and joining rules so students build a confident reading foundation.',
    outcomes: [
      'Recognition of individual and compound Arabic letters',
      'Accurate pronunciation with early Tajweed awareness',
      'Smooth transition into reading the Holy Quran',
    ],
    image: IMAGES.kidsStudy,
    imageAlt: 'Sunlit children learning desk with wooden star blocks, reading stand, and study notebook',
    featured: true,
  },
  {
    id: 'quran-with-tajweed',
    number: '02',
    title: 'Quran with Tajweed',
    category: 'recitation',
    categoryLabel: 'Recitation & Hifz',
    audience: 'Kids & Adults',
    pace: 'Individual Pace',
    summary:
      'Recite the Holy Quran accurately and melodiously by mastering Madd, Ghunnah, Ikhfa, Idgham, Qalqalah, and stopping rules under live teacher supervision.',
    outcomes: [
      'Practical correction of common recitation mistakes',
      'Clear mastery of Makharij and Sifaat rules',
      'Fluent, reverent recitation across every Surah',
    ],
    image: IMAGES.tajweedCloseup,
    imageAlt: 'Emerald green leather-bound Quran with gold geometric embossing resting on warm ivory linen',
    featured: true,
  },
  {
    id: 'quran-reading',
    number: '03',
    title: 'Quran Reading',
    category: 'foundations',
    categoryLabel: 'Foundations',
    audience: 'All Ages',
    pace: 'Flexible Schedule',
    summary:
      'Structured Nazra Quran reading from cover to cover with calm, patient repetition designed to increase fluency, confidence, and daily connection with the Book of Allah.',
    outcomes: [
      'Complete guided reading of all 30 Juz',
      'Consistent rhythm and breath control',
      'Weekly progress notes for parents and adult learners',
    ],
  },
  {
    id: 'quran-memorization-hifz',
    number: '04',
    title: 'Quran Memorization (Hifz)',
    category: 'recitation',
    categoryLabel: 'Recitation & Hifz',
    audience: 'Kids, Youth & Adults',
    pace: 'Dedicated Daily Plan',
    summary:
      'Balanced memorization combining daily new lessons (Sabaq), recent review (Sabqi), and long-term revision (Manzil) for lasting retention of selected Surahs or the full Quran.',
    outcomes: [
      'Personalized daily memorization targets by capacity',
      'Three-tier revision schedule for strong retention',
      'Recitation checks with qualified Huffaz teachers',
    ],
  },
  {
    id: 'islamic-studies',
    number: '05',
    title: 'Islamic Studies',
    category: 'islamic',
    categoryLabel: 'Islamic Knowledge',
    audience: 'Kids & Adults',
    pace: 'Structured Modules',
    summary:
      'Clear, age-appropriate lessons covering the Five Pillars of Islam, Articles of Faith, Seerah of the Prophet (peace be upon him), Islamic character, and everyday fiqh.',
    outcomes: [
      'Grounded understanding of Aqeedah and worship',
      'Prophetic manners, respect, and daily ethics',
      'Interactive discussions suited for growing families',
    ],
  },
  {
    id: 'daily-duas-and-prayers',
    number: '06',
    title: 'Daily Duas and Prayers',
    category: 'islamic',
    categoryLabel: 'Islamic Knowledge',
    audience: 'Children & Families',
    pace: 'Short Practical Sessions',
    summary:
      'Practical learning of the complete five daily prayers (Salah), Wudu steps, essential Kalimas, and authentic Masnoon Duas for morning, evening, travel, and family life.',
    outcomes: [
      'Accurate Wudu and step-by-step Salah practice',
      'Memorization of everyday Masnoon Duas with meaning',
      'Confidence establishing regular prayer at home',
    ],
  },
];

export const HERO_HIGHLIGHTS = [
  {
    label: '1-to-1 Live Classes',
    detail: 'Private sessions tailored to each learner',
  },
  {
    label: 'Kids & Adults',
    detail: 'Welcoming beginners through advanced students',
  },
  {
    label: 'Male & Female Teachers',
    detail: 'Dedicated Qari and Qariah faculty worldwide',
  },
  {
    label: 'Flexible Timings',
    detail: 'Morning, evening, and weekend slots available',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Qualified Quran Teachers',
    description:
      'Learn from experienced, certified male and female teachers well-versed in Tajweed, Hifz, and patient online instruction.',
  },
  {
    number: '02',
    title: 'One-to-One Online Classes',
    description:
      'Every lesson is conducted privately with a single teacher so students speak freely, ask questions, and progress steadily.',
  },
  {
    number: '03',
    title: 'Flexible Class Timings',
    description:
      'Schedule sessions across international time zones to fit school routines, office hours, and family commitments.',
  },
  {
    number: '04',
    title: 'Affordable Monthly Fees',
    description:
      'Straightforward, family-friendly monthly plans with clear scheduling and options suited for multiple siblings.',
  },
  {
    number: '05',
    title: 'Classes for Kids and Adults',
    description:
      'Age-appropriate teaching methods for young children starting Noorani Qaida as well as adults perfecting their Tajweed.',
  },
  {
    number: '06',
    title: 'Individual Attention',
    description:
      'Continuous pronunciation feedback, gentle revision, and personalized lesson pacing ensure steady measurable improvement.',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Contact Us on WhatsApp',
    description:
      'Send a quick message on WhatsApp (03244026317) or submit the enrollment form with your student details.',
  },
  {
    step: '02',
    title: 'Choose Your Course',
    description:
      'Select from Noorani Qaida, Quran Reading, Tajweed, Hifz, Islamic Studies, or Daily Duas and Prayers.',
  },
  {
    step: '03',
    title: 'Select Your Class Timing',
    description:
      'Pick preferred days, time zone, and whether you would like a male or female Quran teacher.',
  },
  {
    step: '04',
    title: 'Start Learning Quran Online',
    description:
      'Join live one-to-one classes from the comfort of your home with ongoing guidance and gentle revision.',
  },
];

export const TEACHER_TRACKS = [
  {
    title: 'Male Quran Teachers (Qari & Hafiz)',
    subtitle: 'Tajweed · Hifz · Islamic Studies',
    description:
      'Dedicated male tutors for boys, brothers, and adult learners seeking fluent recitation, Hifz revision, and deep Tajweed grounding.',
    preferenceValue: 'Male Teacher',
  },
  {
    title: 'Female Quran Teachers (Qariah)',
    subtitle: 'Sisters · Children · Families',
    description:
      'Warm, experienced female teachers offering comfortable private lessons for sisters, mothers, and young children from home.',
    preferenceValue: 'Female Teacher',
  },
  {
    title: 'Foundations & Kids Specialists',
    subtitle: 'Noorani Qaida · Daily Duas · Salah',
    description:
      'Patient educators trained to keep young learners attentive and encouraged through clear repetition and positive feedback.',
    preferenceValue: 'No Preference',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Teachers', href: '#teachers' },
  { label: 'Contact Us', href: '#contact' },
];
