import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TeachersSection } from './components/TeachersSection';
import { HowItWorks } from './components/HowItWorks';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { COURSES } from './data/academyData';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0].title);
  const [selectedTeacherPreference, setSelectedTeacherPreference] = useState('No Preference');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToEnrollment = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleSelectCourse = (courseTitle: string) => {
    setSelectedCourse(courseTitle);
    scrollToEnrollment();
  };

  const handleRequestTeacherPreference = (preference: string) => {
    setSelectedTeacherPreference(preference);
    scrollToEnrollment();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#182420]">
      <Navbar onEnrollClick={scrollToEnrollment} />

      <main className="flex-1">
        <Hero onEnrollClick={scrollToEnrollment} />
        <AboutSection onEnrollClick={scrollToEnrollment} />
        <CoursesSection onSelectCourse={handleSelectCourse} />
        <WhyChooseUs />
        <TeachersSection onRequestTeacherPreference={handleRequestTeacherPreference} />
        <HowItWorks />
        <ContactSection
          selectedCourse={selectedCourse}
          selectedTeacherPreference={selectedTeacherPreference}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer onSelectCourse={handleSelectCourse} />
      <FloatingWhatsApp />
    </div>
  );
}
