import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/portfolioData';

/**
 * Luxury editorial Hero section with cursor-following spotlight, animated
 * background gradients, staggered text reveal, floating accents, and CTAs.
 */
export default function HeroSection() {
  const sectionRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallax = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentParallax = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const headlineWords = ['Turning', 'Ideas', 'Into', 'Intelligent', 'Digital', 'Experiences.'];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#35091C] via-[#4A1028] to-[#701C3B] pt-28 pb-20 text-[#F8F1E9]"
    >
      {/* Subtle grain overlay */}
      <div className="editorial-grain pointer-events-none absolute inset-0 z-0" />

      {/* Desktop cursor-following spotlight */}
      <motion.div
        aria-hidden="true"
        style={{
          left: smoothX,
          top: smoothY,
        }}
        className="pointer-events-none absolute z-0 hidden h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,207,207,0.16)_0%,rgba(163,75,104,0.08)_42%,transparent_72%)] lg:block"
      />

      {/* Animated ambient gradient orbs */}
      <motion.div
        style={{ y: bgParallax }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            x: [0, 30, 0],
            y: [0, -24, 0],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -right-24 h-[520px] w-[520px] rounded-full bg-[#A34B68]/25 blur-[130px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, -28, 0],
            y: [0, 22, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-40 -left-28 h-[480px] w-[480px] rounded-full bg-[#701C3B]/65 blur-[130px]"
        />

        {/* Floating decorative editorial geometry */}
        <motion.div
          animate={{ y: [-10, 12, -10], rotate: [0, 6, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[10%] top-[22%] hidden h-40 w-40 rounded-full border border-[#E8CFCF]/15 lg:block"
        />
        <motion.div
          animate={{ y: [10, -12, 10], rotate: [0, -8, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[13%] top-[26%] hidden h-24 w-24 rounded-full border border-[#A34B68]/30 lg:block"
        />
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[6%] bottom-[22%] hidden h-2 w-2 rounded-full bg-[#E8CFCF]/60 md:block"
        />
      </motion.div>

      <motion.div
        style={{ y: contentParallax }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left editorial column */}
          <div className="lg:col-span-8">
            {/* Availability indicator */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#E8CFCF]/25 bg-[#701C3B]/45 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E8CFCF] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E8CFCF]" />
              </span>
              <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em] text-[#E8CFCF]">
                {PROFILE.availability}
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="font-serif text-xl sm:text-2xl italic text-[#E8CFCF]"
            >
              {PROFILE.shortGreeting}
            </motion.p>

            {/* Main headline with staggered word reveal */}
            <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold leading-[1.08] tracking-tight text-[#F8F1E9]">
              {headlineWords.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden mr-[0.24em] pb-1">
                  <motion.span
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.35 + idx * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block ${
                      word === 'Intelligent' ? 'italic text-[#E8CFCF] font-normal' : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.85 }}
              className="mt-6 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#E8CFCF]/90"
            >
              <span>Software Developer</span>
              <span className="text-[#A34B68]">|</span>
              <span>AI Developer</span>
              <span className="text-[#A34B68]">|</span>
              <span>MCA Student</span>
            </motion.div>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.98 }}
              className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F8F1E9]/82 font-light"
            >
              {PROFILE.intro}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.12 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="group inline-flex items-center gap-3 rounded-full bg-[#F8F1E9] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#4A1028] shadow-[0_14px_34px_rgba(0,0,0,0.28)] transition-colors hover:bg-[#E8CFCF]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E8CFCF]/40 bg-[#701C3B]/40 px-7 py-3.5 text-sm font-medium tracking-wide text-[#F8F1E9] backdrop-blur-md transition-colors hover:border-[#E8CFCF] hover:bg-[#701C3B]/80"
              >
                <span>Let&apos;s Connect</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right editorial floating dossier card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:col-span-4"
          >
            <div className="glass-burgundy relative rounded-[28px] p-7 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#E8CFCF]/15 pb-4">
                <span className="font-serif text-lg italic text-[#E8CFCF]">Editorial Dossier</span>
                <Sparkles className="h-4 w-4 text-[#E8CFCF]" />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8CFCF]/65">
                    Specialization
                  </p>
                  <p className="mt-1 font-serif text-lg text-[#F8F1E9]">
                    Artificial Intelligence &amp; Full-Stack Engineering
                  </p>
                </div>

                <div className="h-[1px] bg-[#E8CFCF]/12" />

                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8CFCF]/65">
                    Academic Base
                  </p>
                  <p className="mt-1 text-sm text-[#F8F1E9]/90">
                    MCA Candidate • Fatima College, Madurai
                  </p>
                </div>

                <div className="h-[1px] bg-[#E8CFCF]/12" />

                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8CFCF]/65">
                    Core Focus
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {['Machine Learning', 'React & PHP', 'Data Analytics', 'Recommendation Systems'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#E8CFCF]/20 bg-[#4A1028]/60 px-3 py-1 text-xs text-[#E8CFCF]"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => scrollToSection(e, 'about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.35, duration: 0.7 }}
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#E8CFCF]/80 transition-colors hover:text-[#F8F1E9]"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center"
        >
          <span className="h-6 w-[1px] bg-gradient-to-b from-[#E8CFCF]/70 to-transparent" />
          <ChevronDown className=" -mt-1 h-4 w-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
