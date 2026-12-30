import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const SLIDE_DURATION = 6000;

const slides = [
  {
    url: '/assets/hero/images (2).jpeg',
    caption: 'Learners coming together for a school assembly.',
    alt: 'Mount Hargreaves learners gathered together at school',
  },
  {
    url: '/assets/hero/images (1).jpeg',
    caption: 'Building character through discipline and pride.',
    alt: 'Mount Hargreaves learners taking part in a school event',
  },
  {
    url: '/assets/hero/3e7e487a933835fd2aa5936d57c7cdd6.png',
    caption: 'A dedicated team supporting every learner.',
    alt: 'Mount Hargreaves Senior Secondary School staff',
  },
  {
    url: '/assets/hero/d8d53f724e0b195658e83c643a6b491e.png',
    caption: 'Our school community celebrating together.',
    alt: 'Mount Hargreaves school staff celebrating together',
  },
];

export const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isPaused = isHovered || isFocused;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const showPrevious = () => {
    setCurrentIndex((index) => (index - 1 + slides.length) % slides.length);
  };
  const showNext = () => {
    setCurrentIndex((index) => (index + 1) % slides.length);
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8f4]">
      <div className="absolute -right-32 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#e8eee5] blur-3xl" />

      <div className="mx-auto grid min-h-[min(760px,calc(100svh-7rem))] max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_0.94fr] lg:gap-16 lg:px-10">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#dce5d9] bg-white/80 px-4 py-2 text-sm font-semibold text-[#31533b] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#bf8a36]" />
            2027 applications are open
          </div>

          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#617863]">
            Mount Hargreaves Senior Secondary School
          </p>
          <h1 className="max-w-xl font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-[#172d25] sm:text-6xl lg:text-[4.5rem]">
            A strong start.
            <span className="mt-1 block text-[#58754e]">A brighter future.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#52615a] sm:text-xl">
            A place to learn with purpose, grow in confidence and find your path.
            Here, every learner is supported to do their best.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/admissions"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-[#183c2c] px-7 py-4 font-semibold text-white shadow-lg shadow-[#183c2c]/15 transition hover:-translate-y-0.5 hover:bg-[#102d20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183c2c]"
            >
              Explore admissions
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="inline-flex min-h-14 items-center justify-center rounded-lg border border-[#cbd5cb] bg-white/70 px-7 py-4 font-semibold text-[#243c30] transition hover:border-[#789179] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183c2c]"
            >
              Discover our school
            </Link>
          </div>

          <div className="mt-9 inline-flex items-center gap-2 text-sm font-medium text-[#69766d]">
            <MapPin size={16} className="text-[#58754e]" />
            Matatiele, Eastern Cape
            <span aria-hidden="true" className="mx-1 h-1 w-1 rounded-full bg-[#a0aaa1]" />
            Grades 8–12
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
          <div
            className="overflow-hidden rounded-[1.75rem] bg-[#e7ece5]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsFocused(false);
              }
            }}
            role="group"
            aria-roledescription="carousel"
            aria-label="School photos"
          >
            <div className="relative aspect-[4/3] sm:aspect-[5/4]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={slides[currentIndex].url}
                  src={slides[currentIndex].url}
                  alt={slides[currentIndex].alt}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                />
              </AnimatePresence>
            </div>

            <div className="flex min-h-20 items-center justify-between gap-4 bg-white px-4 py-4 sm:px-6">
              <p aria-live="polite" className="text-sm font-medium leading-6 text-[#52615a] sm:text-base">
                {slides[currentIndex].caption}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous school photo"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dce5d9] text-[#31533b] transition hover:bg-[#f1f5ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183c2c]"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next school photo"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dce5d9] text-[#31533b] transition hover:bg-[#f1f5ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183c2c]"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4 px-1">
            <div className="flex items-center gap-2" aria-label="Choose a school photo">
              {slides.map((slide, index) => (
                <button
                  key={slide.url}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Show photo ${index + 1} of ${slides.length}`}
                  aria-current={index === currentIndex ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? 'w-7 bg-[#31533b]' : 'w-2 bg-[#c6d0c4] hover:bg-[#819083]'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#819083]">
              We Can
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
