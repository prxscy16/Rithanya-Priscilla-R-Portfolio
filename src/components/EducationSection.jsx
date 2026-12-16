import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

/**
 * Vertical editorial Education timeline on Warm Ivory canvas.
 */
export default function EducationSection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 78%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#F8F1E9] py-24 sm:py-32 text-[#292329]"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#A34B68]">
            Academic Foundation
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#4A1028]">
            Education <span className="italic font-normal text-[#701C3B]">Timeline</span>
          </h2>
        </motion.div>

        <div ref={timelineRef} className="relative mt-16 pl-8 sm:pl-12">
          {/* Background vertical rule */}
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-[#4A1028]/15" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#4A1028] to-[#A34B68]"
          />

          <div className="space-y-10">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                <span className="absolute -left-[29px] sm:-left-[41px] top-7 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#4A1028] bg-[#F8F1E9] shadow-sm">
                  <GraduationCap className="h-3 w-3 text-[#701C3B]" />
                </span>

                <div className="group rounded-[24px] border border-[#4A1028]/12 bg-white/75 p-7 sm:p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#A34B68]/45 hover:bg-white hover:shadow-[0_20px_42px_-16px_rgba(74,16,40,0.2)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-full bg-[#4A1028] px-3.5 py-1 text-xs font-medium tracking-wider text-[#F8F1E9]">
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A34B68]">
                      <MapPin className="h-3.5 w-3.5" />
                      {edu.institution}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#4A1028]">
                    {edu.degree}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#292329]/80">
                    {edu.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
