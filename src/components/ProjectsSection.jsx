import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Layers,
  Check,
  X,
  Image as ImageIcon,
  FileBadge2,
  HeartHandshake,
  TrendingUp,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

/**
 * Bespoke editorial image placeholder visual tailored to each project's domain
 * without relying on stock photography.
 */
function ProjectVisualPlaceholder({ project }) {
  const iconMap = {
    'student-id': FileBadge2,
    'gandhi-seva': HeartHandshake,
    'job-market': TrendingUp,
  };
  const Icon = iconMap[project.id] || Layers;

  return (
    <div className="relative h-64 sm:h-72 lg:h-full min-h-[260px] w-full overflow-hidden rounded-2xl border border-[#E8CFCF]/20 bg-gradient-to-br from-[#34091B] via-[#5B1432] to-[#701C3B] p-6 flex flex-col justify-between transition-transform duration-700 group-hover:scale-[1.03]">
      {/* Abstract architectural grid & glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(232,207,207,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(232,207,207,0.22) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#A34B68]/35 blur-2xl transition-transform duration-700 group-hover:scale-125" />

      {/* Top metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#E8CFCF]/80">
        <span>Case Study {project.number}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8CFCF]/25 bg-[#4A1028]/70 px-3 py-1 text-[10px]">
          <ImageIcon className="h-3 w-3" />
          Image Placeholder
        </span>
      </div>

      {/* Center bespoke minimalist wireframe motif */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-4">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#E8CFCF]/35 bg-[#4A1028]/70 text-[#F8F1E9] shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-3">
          <Icon className="h-9 w-9 text-[#E8CFCF]" />
        </div>
        <div className="mt-4 flex items-center gap-1.5">
          <span className="h-1.5 w-8 rounded-full bg-[#E8CFCF]/50" />
          <span className="h-1.5 w-3 rounded-full bg-[#A34B68]" />
          <span className="h-1.5 w-5 rounded-full bg-[#E8CFCF]/30" />
        </div>
      </div>

      {/* Bottom category strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#E8CFCF]/15 pt-3 text-xs text-[#E8CFCF]/85">
        <span className="font-serif italic">{project.category}</span>
        <span className="text-[11px] uppercase tracking-widest text-[#E8CFCF]/60">
          Preview Slot
        </span>
      </div>

      {/* Animated hover overlay veil */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4A1028]/70 via-transparent to-transparent opacity-40 transition-opacity duration-500 group-hover:opacity-15" />
    </div>
  );
}

/**
 * Featured Projects showcase with large editorial cards, animated overlays,
 * and interactive case study modal (with placeholder URL notice).
 */
export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-gradient-to-b from-[#4A1028] via-[#3E0D21] to-[#4A1028] py-24 sm:py-32 text-[#F8F1E9]"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-[620px] -translate-x-1/2 rounded-full bg-[#A34B68]/18 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#E8CFCF]">
              <span className="h-[1px] w-8 bg-[#A34B68]" />
              Selected Works
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#F8F1E9]">
              Featured <span className="italic font-normal text-[#E8CFCF]">Projects</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#E8CFCF]/80">
            Real-world systems engineered across institutional automation, NGO community engagement,
            and AI-driven labor market analytics.
          </p>
        </motion.div>

        <div className="mt-16 space-y-10">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              className="glass-burgundy group relative overflow-hidden rounded-[30px] p-6 sm:p-8 lg:p-10 transition-all duration-500 hover:border-[#E8CFCF]/40 hover:shadow-[0_32px_70px_-20px_rgba(0,0,0,0.6)]"
            >
              <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Image placeholder side (alternates order on large screens for editorial rhythm) */}
                <div
                  className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <ProjectVisualPlaceholder project={project} />
                </div>

                {/* Details side */}
                <div
                  className={`flex flex-col justify-between lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E8CFCF]/80">
                        {project.subtitle}
                      </span>
                      <span className="font-serif text-2xl italic text-[#E8CFCF]/45">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F8F1E9] transition-colors group-hover:text-[#E8CFCF]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F8F1E9]/82">
                      {project.description}
                    </p>

                    {/* Features list */}
                    <div className="mt-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E8CFCF]/65">
                        Key Capabilities
                      </p>
                      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-[#F8F1E9]/90"
                          >
                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#A34B68]/35 text-[#E8CFCF]">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Tech stack + View Project action */}
                  <div className="mt-8 flex flex-col gap-5 border-t border-[#E8CFCF]/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#E8CFCF]/20 bg-[#4A1028]/70 px-3 py-1 text-xs font-medium text-[#E8CFCF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="group/btn inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#F8F1E9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#4A1028] transition-all hover:bg-[#E8CFCF] sm:self-auto"
                    >
                      <span>View Project</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Case Study Modal (placeholder link detail) */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E0510]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[28px] border border-[#E8CFCF]/25 bg-[#4A1028] p-7 sm:p-9 text-[#F8F1E9] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 rounded-full border border-[#E8CFCF]/25 p-2 text-[#E8CFCF] transition hover:bg-[#701C3B]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E8CFCF]">
                {activeProject.subtitle} • {activeProject.category}
              </span>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#F8F1E9]">
                {activeProject.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F8F1E9]/85">
                {activeProject.description}
              </p>

              <div className="mt-6 rounded-2xl border border-[#E8CFCF]/15 bg-[#34091B]/70 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8CFCF]">
                  Project Link Placeholder
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#E8CFCF]/80">
                  {activeProject.statusNote}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8CFCF]/70">
                  Implemented Features
                </p>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#F8F1E9]/90">
                      <Check className="h-3.5 w-3.5 text-[#E8CFCF]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full bg-[#F8F1E9] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#4A1028] transition hover:bg-[#E8CFCF]"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
