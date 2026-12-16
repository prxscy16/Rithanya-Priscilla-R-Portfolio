import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { PROFILE } from '../data/portfolioData';

/**
 * Contact section featuring direct reach-out buttons, editorial metadata,
 * and a minimal interactive contact form with animated submit feedback.
 */
export default function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormState({ name: '', email: '', message: '' });
    setSubmitted(false);
  };

  const mailtoSubject = encodeURIComponent(
    `Portfolio Inquiry from ${formState.name || 'Visitor'}`
  );
  const mailtoBody = encodeURIComponent(
    `${formState.message}\n\n— ${formState.name} (${formState.email})`
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#4A1028] to-[#34091B] py-24 sm:py-32 text-[#F8F1E9]"
    >
      <div className="editorial-grain pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-[#A34B68]/25 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial invite + direct details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#E8CFCF]">
              <span className="h-[1px] w-8 bg-[#A34B68]" />
              Get In Touch
            </span>

            <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold leading-[1.12] tracking-tight text-[#F8F1E9]">
              Have an Idea? Let&apos;s Build Something{' '}
              <span className="italic font-normal text-[#E8CFCF]">Meaningful.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#F8F1E9]/82 font-light">
              I&apos;m always interested in connecting with people, exploring opportunities, and
              working on innovative technology projects.
            </p>

            {/* Primary CTA buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#F8F1E9] px-6 py-3.5 text-sm font-semibold text-[#4A1028] shadow-lg transition-colors hover:bg-[#E8CFCF]"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E8CFCF]/35 bg-[#701C3B]/50 px-6 py-3.5 text-sm font-medium text-[#F8F1E9] backdrop-blur-md transition-colors hover:border-[#E8CFCF] hover:bg-[#701C3B]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>

            {/* Direct contact cards */}
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-burgundy group rounded-2xl p-4 transition-all hover:border-[#E8CFCF]/45"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#701C3B] text-[#E8CFCF]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8CFCF]/65">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-[#F8F1E9] group-hover:text-[#E8CFCF]">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
              </a>

              <a
                href="tel:+917339436684"
                className="glass-burgundy group rounded-2xl p-4 transition-all hover:border-[#E8CFCF]/45"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#701C3B] text-[#E8CFCF]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8CFCF]/65">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[#F8F1E9] group-hover:text-[#E8CFCF]">
                      {PROFILE.phone}
                    </p>
                  </div>
                </div>
              </a>

              <div className="glass-burgundy rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#701C3B] text-[#E8CFCF]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8CFCF]/65">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[#F8F1E9]">{PROFILE.location}</p>
                  </div>
                </div>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-burgundy group rounded-2xl p-4 transition-all hover:border-[#E8CFCF]/45"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#701C3B] text-[#E8CFCF]">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#E8CFCF]/65">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium text-[#F8F1E9] group-hover:text-[#E8CFCF]">
                      in/rithanyapriscilla
                    </p>
                  </div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Minimal Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-6"
          >
            <div className="glass-burgundy rounded-[30px] p-7 sm:p-10 shadow-2xl">
              <h3 className="font-serif text-2xl font-semibold text-[#F8F1E9]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-xs text-[#E8CFCF]/75">
                Share a project idea, internship inquiry, or collaboration note.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="mt-8 rounded-2xl border border-[#E8CFCF]/25 bg-[#34091B]/75 p-7 text-center"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E8CFCF] text-[#4A1028]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h4 className="mt-4 font-serif text-2xl text-[#F8F1E9]">
                      Thank you, {formState.name}.
                    </h4>
                    <p className="mt-2 text-sm text-[#E8CFCF]/80">
                      Your message is ready. You can also dispatch it directly via your mail
                      client below.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <a
                        href={`mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#F8F1E9] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#4A1028] transition hover:bg-[#E8CFCF]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open in Mail App
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-full border border-[#E8CFCF]/30 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#E8CFCF] transition hover:bg-[#701C3B]"
                      >
                        Write Another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="mt-7 space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium uppercase tracking-[0.2em] text-[#E8CFCF]/80"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-xl border border-[#E8CFCF]/20 bg-[#34091B]/65 px-4 py-3.5 text-sm text-[#F8F1E9] placeholder-[#E8CFCF]/40 transition focus:border-[#E8CFCF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium uppercase tracking-[0.2em] text-[#E8CFCF]/80"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-[#E8CFCF]/20 bg-[#34091B]/65 px-4 py-3.5 text-sm text-[#F8F1E9] placeholder-[#E8CFCF]/40 transition focus:border-[#E8CFCF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium uppercase tracking-[0.2em] text-[#E8CFCF]/80"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={formState.message}
                        onChange={handleChange}
                        placeholder="Tell me about your idea, role, or collaboration..."
                        className="mt-2 w-full resize-none rounded-xl border border-[#E8CFCF]/20 bg-[#34091B]/65 px-4 py-3.5 text-sm text-[#F8F1E9] placeholder-[#E8CFCF]/40 transition focus:border-[#E8CFCF] focus:outline-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#F8F1E9] px-7 py-4 text-sm font-semibold tracking-wide text-[#4A1028] shadow-lg transition-colors hover:bg-[#E8CFCF]"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
