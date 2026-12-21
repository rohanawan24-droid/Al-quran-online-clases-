import { useEffect, useState, type FormEvent, type RefObject } from 'react';
import {
  Phone,
  MessageCircle,
  Globe,
  Clock,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
} from 'lucide-react';
import { ACADEMY_INFO, COURSES, buildWhatsAppUrl } from '../data/academyData';

interface ContactSectionProps {
  selectedCourse: string;
  selectedTeacherPreference: string;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  name?: string;
  phone?: string;
  age?: string;
  course?: string;
}

interface SubmittedData {
  name: string;
  phone: string;
  age: string;
  course: string;
  teacherPreference: string;
  preferredTime: string;
}

const TIMING_OPTIONS = [
  'Flexible Timing',
  'Morning (Local Time)',
  'Afternoon (Local Time)',
  'Evening (Local Time)',
  'Weekend Classes',
];

export function ContactSection({
  selectedCourse,
  selectedTeacherPreference,
  nameInputRef,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState(selectedCourse || COURSES[0].title);
  const [teacherPreference, setTeacherPreference] = useState(
    selectedTeacherPreference || 'No Preference'
  );
  const [preferredTime, setPreferredTime] = useState(TIMING_OPTIONS[0]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedCourse) {
      setCourse(selectedCourse);
    }
  }, [selectedCourse]);

  useEffect(() => {
    if (selectedTeacherPreference) {
      setTeacherPreference(selectedTeacherPreference);
    }
  }, [selectedTeacherPreference]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter the student full name.';
    }
    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (!cleanedPhone || !/^\+?\d{7,15}$/.test(cleanedPhone)) {
      next.phone = 'Please enter a valid phone or WhatsApp number (7–15 digits).';
    }
    const numericAge = Number(age);
    if (!age.trim() || Number.isNaN(numericAge) || numericAge < 3 || numericAge > 100) {
      next.age = 'Please enter an age between 3 and 100.';
    }
    if (!course) {
      next.course = 'Please select a course.';
    }
    return next;
  };

  const formatEnrollmentSummary = (data: SubmittedData) =>
    [
      'Assalamu Alaikum! I would like to enroll at Al Quran Online Classes.',
      `Name: ${data.name}`,
      `Phone / WhatsApp: ${data.phone}`,
      `Age: ${data.age}`,
      `Course: ${data.course}`,
      `Teacher Preference: ${data.teacherPreference}`,
      `Preferred Timing: ${data.preferredTime}`,
    ].join('\n');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const payload: SubmittedData = {
      name: name.trim(),
      phone: phone.trim(),
      age: age.trim(),
      course,
      teacherPreference,
      preferredTime,
    };

    setIsSubmitting(true);

    // Non-blocking POST compatible with Netlify Forms when hosted on Netlify
    try {
      const encoded = new URLSearchParams({
        'form-name': 'enrollment',
        ...payload,
      }).toString();

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      });
    } catch {
      // Static preview or offline mode: still confirm and offer direct WhatsApp handoff
    } finally {
      setIsSubmitting(false);
      setSubmittedData(payload);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(formatEnrollmentSummary(submittedData));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setPhone('');
    setAge('');
    setErrors({});
    setCopied(false);
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Assalamu Alaikum! I would like to inquire about Al Quran Online Classes.'
  );

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#F9FAF7] pattern-lattice-light border-b border-[#E2E7E3]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact info column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#8A6518] mb-2">Contact Us</p>
            <h2
              className="font-display font-semibold text-[#0B3B2E] tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)', textWrap: 'balance' }}
            >
              Enroll Today or Ask a Question
            </h2>
            <p className="mt-4 text-base text-[#4F5F59] leading-relaxed">
              Reach us directly on WhatsApp or phone for quick guidance on courses, teacher
              availability, and class schedules worldwide—or fill out the enrollment form.
            </p>

            <div className="mt-8 divide-y divide-[#E2E7E3] border-t border-b border-[#E2E7E3]">
              <div className="py-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#B88A2E] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#4F5F59]">Phone Number</p>
                  <a
                    href={ACADEMY_INFO.phoneHref}
                    className="mt-0.5 block font-display text-2xl font-semibold text-[#0B3B2E] hover:text-[#8A6518] tabular-nums transition-colors"
                  >
                    {ACADEMY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MessageCircle className="w-5 h-5 text-[#B88A2E] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#4F5F59]">WhatsApp Number</p>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block font-display text-2xl font-semibold text-[#0B3B2E] hover:text-[#8A6518] tabular-nums transition-colors"
                  >
                    {ACADEMY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Globe className="w-5 h-5 text-[#B88A2E] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#4F5F59]">Availability</p>
                  <p className="mt-0.5 text-sm font-medium text-[#182420]">
                    Children, adults, males, and females worldwide
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#B88A2E] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#4F5F59]">Class Timings</p>
                  <p className="mt-0.5 text-sm font-medium text-[#182420]">
                    Flexible schedules tailored to your time zone
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={ACADEMY_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-[#0B3B2E] hover:bg-[#115240] rounded-sm transition-colors whitespace-nowrap min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A2E]"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>Chat on WhatsApp Now</span>
              </a>
            </div>
          </div>

          {/* Enrollment Form column */}
          <div className="lg:col-span-7 bg-white border border-[#E2E7E3] rounded-sm p-6 sm:p-10">
            {submittedData ? (
              <div className="animate-settle">
                <div className="flex items-start gap-3 pb-5 border-b border-[#E2E7E3]">
                  <CheckCircle2 className="w-6 h-6 text-[#0B3B2E] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B3B2E]">
                      JazakAllahu Khair — Request Ready
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4F5F59] leading-relaxed">
                      Thank you, <span className="font-semibold text-[#182420]">{submittedData.name}</span>.
                      Click below to send your enrollment details straight to our WhatsApp for the
                      fastest response and class scheduling.
                    </p>
                  </div>
                </div>

                <dl className="my-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#4F5F59]">Full Name</dt>
                    <dd className="font-semibold text-[#182420] mt-0.5">{submittedData.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F5F59]">Phone / WhatsApp</dt>
                    <dd className="font-semibold text-[#182420] tabular-nums mt-0.5">
                      {submittedData.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F5F59]">Student Age</dt>
                    <dd className="font-semibold text-[#182420] tabular-nums mt-0.5">
                      {submittedData.age} years
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F5F59]">Selected Course</dt>
                    <dd className="font-semibold text-[#182420] mt-0.5">{submittedData.course}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F5F59]">Teacher Preference</dt>
                    <dd className="font-semibold text-[#182420] mt-0.5">
                      {submittedData.teacherPreference}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#4F5F59]">Preferred Timing</dt>
                    <dd className="font-semibold text-[#182420] mt-0.5">
                      {submittedData.preferredTime}
                    </dd>
                  </div>
                </dl>

                <div className="pt-5 border-t border-[#E2E7E3] flex flex-col sm:flex-row flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(formatEnrollmentSummary(submittedData))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B3B2E] hover:bg-[#115240] rounded-sm transition-colors whitespace-nowrap min-h-[46px]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                    <span>Send Details on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B3B2E] border border-[#0B3B2E]/25 hover:bg-[#F9FAF7] rounded-sm transition-colors whitespace-nowrap min-h-[46px] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#0B3B2E]" />
                        <span>Copied Details</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-[#4F5F59] hover:text-[#0B3B2E] transition-colors cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                name="enrollment"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate
              >
                <input type="hidden" name="form-name" value="enrollment" />
                <p className="hidden">
                  <label>
                    Do not fill this out: <input name="bot-field" />
                  </label>
                </p>

                <div className="mb-7 pb-5 border-b border-[#E2E7E3]">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B3B2E]">
                    Student Enrollment Form
                  </h3>
                  <p className="mt-1 text-sm text-[#4F5F59]">
                    Enter your details below to request your preferred class schedule.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="student-name"
                      className="block text-sm font-medium text-[#182420] mb-1.5"
                    >
                      Full Name <span className="text-[#8A6518]">*</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="student-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Muhammad Ahmed"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`w-full px-4 py-3 text-sm text-[#182420] bg-white border rounded-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20 ${
                        errors.name
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#CFD7D2] focus:border-[#0B3B2E]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="student-phone"
                      className="block text-sm font-medium text-[#182420] mb-1.5"
                    >
                      Phone / WhatsApp Number <span className="text-[#8A6518]">*</span>
                    </label>
                    <input
                      id="student-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g. 03244026317"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`w-full px-4 py-3 text-sm text-[#182420] bg-white border rounded-sm tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20 ${
                        errors.phone
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#CFD7D2] focus:border-[#0B3B2E]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="student-age"
                      className="block text-sm font-medium text-[#182420] mb-1.5"
                    >
                      Student Age <span className="text-[#8A6518]">*</span>
                    </label>
                    <input
                      id="student-age"
                      name="age"
                      type="number"
                      min={3}
                      max={100}
                      required
                      value={age}
                      onChange={(e) => {
                        setAge(e.target.value);
                        if (errors.age) setErrors((prev) => ({ ...prev, age: undefined }));
                      }}
                      placeholder="e.g. 9"
                      aria-invalid={Boolean(errors.age)}
                      aria-describedby={errors.age ? 'error-age' : undefined}
                      className={`w-full px-4 py-3 text-sm text-[#182420] bg-white border rounded-sm tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20 ${
                        errors.age
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#CFD7D2] focus:border-[#0B3B2E]'
                      }`}
                    />
                    {errors.age && (
                      <p
                        id="error-age"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.age}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="student-course"
                      className="block text-sm font-medium text-[#182420] mb-1.5"
                    >
                      Select Course <span className="text-[#8A6518]">*</span>
                    </label>
                    <select
                      id="student-course"
                      name="course"
                      required
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full px-4 py-3 text-sm text-[#182420] bg-white border border-[#CFD7D2] rounded-sm focus:border-[#0B3B2E] focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="teacher-pref"
                      className="block text-sm font-medium text-[#182420] mb-1.5"
                    >
                      Teacher Preference
                    </label>
                    <select
                      id="teacher-pref"
                      name="teacherPreference"
                      value={teacherPreference}
                      onChange={(e) => setTeacherPreference(e.target.value)}
                      className="w-full px-4 py-3 text-sm text-[#182420] bg-white border border-[#CFD7D2] rounded-sm focus:border-[#0B3B2E] focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20"
                    >
                      <option value="No Preference">No Preference</option>
                      <option value="Male Teacher">Male Teacher</option>
                      <option value="Female Teacher">Female Teacher</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-time"
                      className="block text-sm font-medium text-[#182420] mb-1.5"
                    >
                      Preferred Timing
                    </label>
                    <select
                      id="preferred-time"
                      name="preferredTime"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-3 text-sm text-[#182420] bg-white border border-[#CFD7D2] rounded-sm focus:border-[#0B3B2E] focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20"
                    >
                      {TIMING_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0B3B2E] hover:bg-[#115240] disabled:opacity-60 rounded-sm transition-colors whitespace-nowrap min-h-[48px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88A2E]"
                  >
                    <span>{isSubmitting ? 'Preparing...' : 'Submit Enrollment Request'}</span>
                  </button>

                  <p className="text-xs text-[#4F5F59] leading-relaxed">
                    Opens a ready-to-send WhatsApp summary right after submission.
                  </p>
                </div>

                <details className="mt-6 pt-4 border-t border-[#E2E7E3] text-xs text-[#4F5F59]">
                  <summary className="cursor-pointer font-medium text-[#0B3B2E] hover:text-[#8A6518] select-none">
                    How form submissions work when hosted on Netlify
                  </summary>
                  <p className="mt-2 leading-relaxed">
                    This form works immediately via WhatsApp handoff on any host, and it also
                    includes built-in Netlify Forms attributes so submissions are automatically
                    recorded in your Netlify dashboard with no extra backend or API keys required.
                  </p>
                </details>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
