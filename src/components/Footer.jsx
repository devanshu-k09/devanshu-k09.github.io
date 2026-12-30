import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0A0A]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-center sm:flex-row sm:px-6 sm:py-8 sm:text-left md:px-12">
        {/* Left */}
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <a
            href="#home"
            className="text-lg font-bold tracking-[-0.03em] text-white transition-opacity hover:opacity-85"
          >
            Devanshu.
          </a>
          <a
            href="mailto:devanshukukade@gmail.com"
            className="text-xs text-zinc-500 transition-colors hover:text-[#FF7A33]"
          >
            devanshukukade@gmail.com
          </a>
        </div>

        {/* Center */}
        <p className="text-xs text-zinc-500 sm:text-sm">
          &copy; 2026 Devanshu Kukade. Built with React &amp; Tailwind CSS.
        </p>

        {/* Right */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#141414] px-4 py-2 text-xs font-semibold text-zinc-300 transition-all duration-300 hover:border-[#FF5500]/50 hover:text-white sm:text-sm"
        >
          <span>Back to top</span>
          <ArrowUp
            className="h-3.5 w-3.5 text-[#FF5500] transition-transform duration-300 group-hover:-translate-y-0.5"
            strokeWidth={2.2}
          />
        </button>
      </div>
    </footer>
  );
}
