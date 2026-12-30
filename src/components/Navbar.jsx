import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      style={{ transform: 'translateZ(0)', willChange: 'transform' }}
      className="sticky top-3 z-50 mx-auto mb-3 w-full max-w-7xl px-3 sm:top-4 sm:mb-5 sm:px-6 lg:mb-6 lg:px-8"
    >
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between rounded-full border border-white/[0.08] bg-[#141414]/90 px-3.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-5 sm:py-2.5 lg:px-6 lg:py-3"
      >
        {/* Brand (Left) */}
        <a
          href="#home"
          className="text-base font-bold tracking-[-0.03em] text-white transition-opacity hover:opacity-85 sm:text-lg lg:text-xl"
        >
          Devanshu.
        </a>

        {/* Nav Links (Center) */}
        <ul className="hidden items-center gap-5 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative text-sm font-medium text-white/85 transition-colors duration-200 hover:text-white after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#FF5500] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* CTA Pill Button (Compact on mobile, full on tablet/desktop) */}
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white py-1 pl-3.5 pr-1 text-xs font-semibold text-[#0A0A0A] shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition-transform duration-200 ease-out hover:scale-[1.04] active:scale-[0.97] sm:gap-2.5 sm:py-1.5 sm:pl-4 sm:pr-1.5 sm:text-sm lg:gap-3 lg:pl-5"
          >
            <span className="whitespace-nowrap">Get in touch</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5500] text-white transition-colors duration-200 group-hover:bg-[#e84d00] lg:h-8 lg:w-8">
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 lg:h-4 lg:w-4"
                strokeWidth={2.2}
              />
            </span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="absolute left-3 right-3 top-[3.75rem] z-40 rounded-2xl border border-white/[0.08] bg-[#141414]/95 p-4 shadow-2xl sm:left-6 sm:right-6 sm:top-[4.1rem] sm:p-5 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.22 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-4 border-t border-white/10 pt-4">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="group flex w-full items-center justify-between rounded-full bg-white py-2 pl-5 pr-2 text-sm font-semibold text-[#0A0A0A] transition-transform active:scale-[0.98]"
              >
                <span>Get in touch</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5500] text-white">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
