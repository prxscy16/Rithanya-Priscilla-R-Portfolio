import { motion } from 'framer-motion';
import { Languages as LanguagesIcon } from 'lucide-react';
import { LANGUAGES } from '../data/portfolioData';

/**
 * Minimal, refined Languages section highlighting English & Tamil.
 */
export default function LanguagesSection() {
  return (
    <section className="relative overflow-hidden bg-[#F8F1E9] py-20 text-[#292329] border-b border-[#4A1028]/10">
      <div className="editorial-grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#A34B68]">
              <LanguagesIcon className="h-3.5 w-3.5" />
              Communication
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#4A1028]">
              Languages <span className="italic font-normal text-[#701C3B]">Spoken</span>
            </h2>
          </motion.div>

          <div className="grid w-full max-w-xl gap-5 sm:grid-cols-2">
            {LANGUAGES.map((lang, idx) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -3 }}
                className="flex items-center justify-between rounded-2xl border border-[#4A1028]/12 bg-white/75 px-6 py-5 backdrop-blur-sm transition-all hover:border-[#A34B68]/45 hover:bg-white hover:shadow-md"
              >
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#4A1028]">{lang.name}</h3>
                  <p className="mt-1 text-xs text-[#292329]/70">{lang.note}</p>
                </div>
                <span className="font-serif text-lg italic text-[#A34B68]">{lang.native}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
