import { NAV_LINKS, PROFILE } from '../data/portfolioData';

/**
 * Editorial burgundy footer with RP. monogram and quick navigation links.
 */
export default function Footer() {
  return (
    <footer className="border-t border-[#E8CFCF]/15 bg-[#2A0615] py-10 text-[#E8CFCF]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:px-12">
        <div className="flex items-center gap-3">
          <span className="font-serif text-2xl font-semibold text-[#F8F1E9]">
            RP<span className="text-[#A34B68]">.</span>
          </span>
          <span className="text-xs text-[#E8CFCF]/70">
            &copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with intention.
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-xs text-[#E8CFCF]/75">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="transition-colors hover:text-[#F8F1E9]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
