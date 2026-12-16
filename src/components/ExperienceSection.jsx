import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

/**
 * Animated professional Experience timeline with scroll-driven spine reveal.
 */
export default function ExperienceSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const spineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#F8F1E9] py-24 sm:py-32 text-[#292329]"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#A34B68]">
            <span className="h-[1px] w-8 bg-[#A34B68]" />
            Career Journey
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#4A1028]">
            Professional <span className="italic font-normal text-[#701C3B]">Experience</span>
          </h2>
          <p className="mt-4 text-base text-[#292329]/75">
            Hands-on industry internships applying data analytics, full-stack web engineering, and
            collaborative SDLC practices.
          </p>
        </motion.div>

        {/* Timeline container */}
        <div ref={containerRef} className="relative mt-16 pl-7 sm:pl-12">
          {/* Static track */}
          <div className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[#4A1028]/12" />
          {/* Scroll-animated spine */}
          <motion.div
            style={{ height: spineHeight }}
            className="absolute left-2.5 sm:left-4 top-2 w-[2px] origin-top bg-gradient-to-b from-[#4A1028] via-[#701C3B] to-[#A34B68]"
          />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline node */}
                <span className="absolute -left-[25px] sm:-left-[39px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#4A1028] bg-[#F8F1E9] shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-[#A34B68]" />
                </span>

                <div className="group rounded-[26px] border border-[#4A1028]/12 bg-white/75 p-7 sm:p-9 backdrop-blur-sm transition-all duration-300 hover:border-[#A34B68]/45 hover:bg-white hover:shadow-[0_24px_48px_-18px_rgba(74,16,40,0.2)]">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#4A1028]/10 pb-5">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A34B68]">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>Internship</span>
                      </div>
                      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#4A1028]">
                        {exp.role}
                      </h3>
                      <div className="mt-1.5 flex items-center gap-2 text-sm font-medium text-[#701C3B]">
                        <Building2 className="h-4 w-4 shrink-0" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-[#4A1028]/15 bg-[#F8F1E9] px-4 py-1.5 text-xs font-medium text-[#4A1028]">
                      <Calendar className="h-3.5 w-3.5 text-[#A34B68]" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {exp.project && (
                    <p className="mt-5 text-sm font-semibold text-[#4A1028]">
                      Project:{' '}
                      <span className="font-normal text-[#292329]/85">{exp.project}</span>
                    </p>
                  )}

                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#292329]/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A34B68]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#4A1028]/8 px-3 py-1 text-xs font-medium text-[#4A1028] transition-colors group-hover:bg-[#4A1028] group-hover:text-[#F8F1E9]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
