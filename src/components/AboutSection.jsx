import { motion } from 'framer-motion';
import { Camera, Sparkles, Lightbulb, BookOpen, Users, Cpu } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/portfolioData';

const HIGHLIGHT_ICONS = [Lightbulb, BookOpen, Users, Cpu];

/**
 * Dedicated About Me & Personal Photograph Placeholder section ("Beyond the Code.").
 */
export default function AboutSection() {
  const hasPortrait = Boolean(PROFILE.portraitUrl);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F8F1E9] py-24 sm:py-32 text-[#292329]"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0 opacity-60" />

      {/* Soft warm blush ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#E8CFCF]/55 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Dedicated Portrait Placeholder Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="group relative w-full max-w-[390px]">
              {/* Floating decorative botanical/geometric elements */}
              <motion.div
                animate={{ y: [-6, 8, -6] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full border border-[#A34B68]/35"
              />
              <motion.div
                animate={{ y: [8, -6, 8] }}
                transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -bottom-5 -right-5 h-28 w-28 rounded-full bg-[#E8CFCF]/50 blur-xl"
              />

              {/* Subtle animated rotating arch/ring border */}
              <div className="pointer-events-none absolute -inset-3 rounded-t-[210px] rounded-b-[36px] border border-dashed border-[#A34B68]/40 transition-transform duration-700 group-hover:scale-[1.02]" />

              {/* Organic arch portrait frame with hover zoom/sheen */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[200px] rounded-b-[30px] border border-[#4A1028]/15 bg-gradient-to-br from-[#4A1028] via-[#651836] to-[#701C3B] shadow-[0_28px_60px_-18px_rgba(74,16,40,0.35)] transition-all duration-700 group-hover:-translate-y-1.5 group-hover:shadow-[0_34px_70px_-15px_rgba(74,16,40,0.48)]">
                {hasPortrait ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Portrait of Rithanya Priscilla R"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-between p-8 text-center text-[#F8F1E9] transition-transform duration-700 group-hover:scale-[1.025]">
                    {/* Editorial frame top ornament */}
                    <div className="flex w-full items-center justify-between text-[10px] uppercase tracking-[0.28em] text-[#E8CFCF]/70">
                      <span>Portrait Frame</span>
                      <span>Madurai • IN</span>
                    </div>

                    {/* Center architectural monogram placeholder (no stock face) */}
                    <div className="relative flex flex-col items-center">
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#E8CFCF]/35 bg-[#4A1028]/50 backdrop-blur-sm transition-all duration-500 group-hover:border-[#E8CFCF]/70 group-hover:scale-105">
                        <div className="animate-slow-spin pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[#E8CFCF]/30" />
                        <span className="font-serif text-4xl font-semibold tracking-tight text-[#F8F1E9]">
                          RP<span className="text-[#E8CFCF]">.</span>
                        </span>
                      </div>

                      <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#E8CFCF]/25 bg-[#F8F1E9]/10 px-4 py-1.5 backdrop-blur-md">
                        <Camera className="h-3.5 w-3.5 text-[#E8CFCF]" />
                        <span className="text-xs font-medium tracking-wide text-[#E8CFCF]">
                          Portrait Placeholder
                        </span>
                      </div>

                      <p className="mt-3 max-w-[230px] text-xs leading-relaxed text-[#E8CFCF]/75">
                        Reserved space for personal photograph. Add your portrait in{' '}
                        <code className="rounded bg-[#4A1028]/70 px-1.5 py-0.5 text-[11px] text-[#F8F1E9]">
                          portfolioData.js
                        </code>
                      </p>
                    </div>

                    {/* Bottom signature line */}
                    <div className="w-full border-t border-[#E8CFCF]/15 pt-4">
                      <p className="font-serif text-base italic text-[#E8CFCF]">
                        Rithanya Priscilla R
                      </p>
                    </div>
                  </div>
                )}

                {/* Subtle glass sheen on hover */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-[#E8CFCF]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="glass-ivory absolute -bottom-4 -left-3 sm:-left-6 flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4A1028] text-[#F8F1E9]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A34B68]">
                    MCA • AI Track
                  </p>
                  <p className="text-xs font-semibold text-[#292329]">Fatima College, Madurai</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#A34B68]">
                <span className="h-[1px] w-8 bg-[#A34B68]" />
                About Me
              </span>

              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#4A1028]">
                Beyond the Code<span className="text-[#A34B68]">.</span>
              </h2>

              <div className="mt-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-[#292329]/85">
                <p>
                  I&apos;m Rithanya Priscilla R, currently pursuing my Master of Computer
                  Applications at Fatima College, Madurai. With a background in Computer Science,
                  I have developed an interest in Artificial Intelligence, Web Development, and
                  Data Analytics.
                </p>
                <p>
                  I love transforming ideas into functional applications, exploring emerging
                  technologies, and continuously improving my technical skills. I believe every
                  project is an opportunity to learn, innovate, and make a difference.
                </p>
              </div>
            </motion.div>

            {/* Personal Highlights Grid */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="group rounded-2xl border border-[#4A1028]/12 bg-white/65 p-5 backdrop-blur-sm transition-all duration-300 hover:border-[#A34B68]/45 hover:bg-white hover:shadow-[0_16px_34px_-16px_rgba(74,16,40,0.22)]"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4A1028]/8 text-[#701C3B] transition-colors duration-300 group-hover:bg-[#4A1028] group-hover:text-[#F8F1E9]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#4A1028]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#292329]/75">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
