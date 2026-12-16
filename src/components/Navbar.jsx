import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

/**
 * Sticky transparent-to-solid burgundy navigation bar with active-section spy
 * and responsive mobile drawer.
 */
export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#4A1028]/95 backdrop-blur-md shadow-[0_10px_35px_-12px_rgba(41,35,41,0.45)] border-b border-[#E8CFCF]/15 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="group flex items-center gap-2 focus:outline-none"
            aria-label="Rithanya Priscilla Home"
          >
            <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#F8F1E9] transition-colors group-hover:text-[#E8CFCF]">
              RP<span className="text-[#A34B68]">.</span>
            </span>
            <span className="hidden xl:inline-block h-4 w-[1px] bg-[#E8CFCF]/25 mx-1" />
            <span className="hidden xl:inline-block text-[11px] uppercase tracking-[0.22em] text-[#E8CFCF]/75">
              Portfolio
            </span>
          </a>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`relative px-3.5 py-2 text-xs lg:text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-[#F8F1E9]' : 'text-[#E8CFCF]/75 hover:text-[#F8F1E9]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#701C3B]/80 border border-[#E8CFCF]/20"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#E8CFCF]/30 bg-[#701C3B]/50 px-4 py-2 text-xs font-medium tracking-wider uppercase text-[#F8F1E9] transition-all hover:bg-[#E8CFCF] hover:text-[#4A1028]"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden items-center justify-center rounded-full border border-[#E8CFCF]/25 bg-[#701C3B]/60 p-2.5 text-[#F8F1E9] transition hover:bg-[#701C3B]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#4A1028]/98 backdrop-blur-xl px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.045 }}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`flex items-baseline justify-between border-b border-[#E8CFCF]/12 py-3 font-serif text-2xl transition-colors ${
                      isActive ? 'text-[#E8CFCF]' : 'text-[#F8F1E9]/85 hover:text-[#E8CFCF]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs tracking-widest text-[#A34B68]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="border-t border-[#E8CFCF]/15 pt-5 text-xs text-[#E8CFCF]/75">
              <p className="uppercase tracking-[0.2em] text-[#A34B68]">Madurai, India</p>
              <p className="mt-1 text-[#F8F1E9]">rithanyapriscilla@gmail.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
