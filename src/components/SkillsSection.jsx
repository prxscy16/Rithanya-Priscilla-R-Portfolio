import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, BarChart3, Globe, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  BrainCircuit,
  BarChart3,
  Globe,
  Database,
  Wrench,
};

/**
 * Interactive Technical Skills section on deep burgundy canvas with category filters,
 * animated icons, and subtle shimmer visual indicators (without fake percentages).
 */
export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#4A1028] py-24 sm:py-32 text-[#F8F1E9]"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#A34B68]/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-[#701C3B]/70 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#E8CFCF]">
              <span className="h-[1px] w-8 bg-[#A34B68]" />
              Capabilities
            </span>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#F8F1E9]">
              Technical <span className="italic font-normal text-[#E8CFCF]">Craft</span> &amp; Stack
            </h2>
          </motion.div>

          {/* Interactive category filter pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#F8F1E9] text-[#4A1028] shadow-md'
                  : 'border border-[#E8CFCF]/25 bg-[#701C3B]/40 text-[#E8CFCF] hover:border-[#E8CFCF]/60'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#F8F1E9] text-[#4A1028] shadow-md'
                    : 'border border-[#E8CFCF]/25 bg-[#701C3B]/40 text-[#E8CFCF] hover:border-[#E8CFCF]/60'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Category cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName] || Code2;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="glass-burgundy group relative flex flex-col justify-between overflow-hidden rounded-[26px] p-7 transition-all duration-300 hover:border-[#E8CFCF]/40 hover:shadow-[0_24px_50px_-15px_rgba(0,0,0,0.45)]"
              >
                {/* Top card accent */}
                <div>
                  <div className="flex items-start justify-between">
                    <motion.div
                      whileHover={{ rotate: 6, scale: 1.08 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E8CFCF]/25 bg-[#701C3B]/80 text-[#E8CFCF] transition-colors group-hover:bg-[#E8CFCF] group-hover:text-[#4A1028]"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <span className="font-serif text-sm italic text-[#E8CFCF]/50">
                      0{SKILL_CATEGORIES.findIndex((c) => c.id === category.id) + 1}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-semibold text-[#F8F1E9]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E8CFCF]/75">
                    {category.tagline}
                  </p>

                  {/* Skill pills */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.05, y: -1 }}
                        className="rounded-full border border-[#E8CFCF]/20 bg-[#4A1028]/70 px-3.5 py-1.5 text-xs font-medium text-[#F8F1E9]/95 transition-colors hover:border-[#E8CFCF]/60 hover:bg-[#701C3B]"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Subtle progress-like animated hairline indicator (no invented percentages) */}
                <div className="mt-8 pt-4">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#E8CFCF]/55 mb-2">
                    <span>{category.skills.length} Core Competencies</span>
                    <span>Active Stack</span>
                  </div>
                  <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[#E8CFCF]/15">
                    <div className="animate-shimmer-slide h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#E8CFCF]/80 to-transparent" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
