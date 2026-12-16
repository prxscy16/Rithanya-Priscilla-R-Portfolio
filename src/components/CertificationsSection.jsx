import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

/**
 * Certificate-style showcase with subtle wax-seal style emblem & hover elevation.
 */
export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#4A1028] py-24 sm:py-28 text-[#F8F1E9]"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#E8CFCF]">
            <span className="h-[1px] w-8 bg-[#A34B68]" />
            Credentials
          </span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#F8F1E9]">
            Certifications &amp; <span className="italic font-normal text-[#E8CFCF]">Honors</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-[#E8CFCF]/25 bg-gradient-to-br from-[#5B1532] to-[#3A0A1E] p-7 shadow-xl transition-all duration-300 hover:border-[#E8CFCF]/55"
            >
              {/* Double inner frame resembling an embossed certificate */}
              <div className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#E8CFCF]/12 transition-colors duration-300 group-hover:border-[#E8CFCF]/28" />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E8CFCF]/75">
                    {cert.code}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8CFCF]/35 bg-[#4A1028] text-[#E8CFCF] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Award className="h-5 w-5" />
                  </div>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-[#F8F1E9]">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-[#E8CFCF]">{cert.issuer}</p>
                <p className="mt-4 text-xs leading-relaxed text-[#F8F1E9]/75">{cert.note}</p>
              </div>

              <div className="relative z-10 mt-8 flex items-center gap-2 border-t border-[#E8CFCF]/15 pt-4 text-[11px] uppercase tracking-[0.2em] text-[#E8CFCF]/75">
                <ShieldCheck className="h-4 w-4 text-[#A34B68]" />
                <span>Verified Credential</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
