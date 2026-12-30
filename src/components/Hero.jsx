import { useState } from 'react';
import { motion } from 'framer-motion';

const SERVICES = [
  { number: '01', title: 'AWS Cloud & VPC' },
  { number: '02', title: 'Docker & Containers' },
  { number: '03', title: 'CI/CD Automation' },
  { number: '04', title: 'Linux & Networking' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      delay,
      ease: 'easeOut',
    },
  }),
};

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="home"
      className="w-full scroll-mt-24 overflow-x-clip bg-[#0A0A0A] px-3 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8"
    >
      {/* Centered Hero Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative mx-auto flex w-full max-w-7xl flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0A0A0A] shadow-[0_24px_70px_-20px_rgba(255,85,0,0.2)] sm:rounded-3xl md:hero-gradient md:min-h-[600px] lg:h-[calc(100vh-116px)] lg:min-h-[620px] lg:max-h-[760px]"
      >
        {/* Portrait Area: Top half dedicated stack on mobile, full background on md+ */}
        <div className="relative h-[280px] w-full shrink-0 overflow-hidden sm:h-[340px] md:pointer-events-none md:absolute md:inset-0 md:z-0 md:h-full">
          {!portraitError && (
            <motion.img
              src="/devanshu-hero.png"
              alt="Devanshu — Cloud & DevOps Engineer"
              loading="eager"
              decoding="async"
              onLoad={() => setPortraitLoaded(true)}
              onError={() => setPortraitError(true)}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: portraitLoaded ? 0.96 : 0, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="h-full w-full select-none object-cover object-[50%_18%] md:object-[50%_8%]"
            />
          )}
          {/* Mobile bottom fade blending portrait seamlessly into #0A0A0A */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent md:hidden"
          />
        </div>

        {/* Desktop-only edge dark gradients so left/right/bottom text stay crisp without darkening the center face */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] hidden bg-gradient-to-r from-[#0A0A0A]/85 via-transparent to-[#0A0A0A]/82 md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] hidden bg-gradient-to-b from-[#0A0A0A]/15 via-transparent to-[#0A0A0A]/88 md:block"
        />
        {/* Subtle top-edge ambient orange glow (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] hidden bg-[radial-gradient(ellipse_55%_40%_at_16%_16%,rgba(255,85,0,0.16),transparent_68%)] md:block"
        />
        {/* Subtle editorial grain (desktop) */}
        <div
          aria-hidden="true"
          className="hero-grain pointer-events-none absolute inset-0 z-[2] hidden opacity-20 md:block"
        />

        {/* Main Hero Content */}
        <div className="relative z-10 flex flex-1 flex-col gap-3 px-5 pb-6 pt-2 sm:px-8 sm:pb-8 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:pb-12 lg:pt-16 md:justify-end md:gap-0">
          {/* Left Column: Eyebrow + Large 2-line Display Title */}
          <div className="max-w-xl">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FF5500]/35 bg-[#0A0A0A]/80 px-3.5 py-1 text-xs font-semibold tracking-[-0.01em] text-[#FF7A33] md:mb-5 md:gap-2.5 md:bg-[#0A0A0A]/65 md:px-4 md:py-1.5 md:text-sm md:backdrop-blur-sm"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-[#FF5500] shadow-[0_0_10px_#FF5500]" />
              <span>AWS Certified &middot; MCA Final Year</span>
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.14}
              className="text-3xl font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-4xl md:text-[clamp(2.65rem,7.2vw,5.4rem)] md:leading-[0.98] md:tracking-[-0.045em] md:drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              Cloud &amp;
              <br />
              DevOps Engineer
            </motion.h1>
          </div>

          {/* Right Column: Subheading + Description */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="mt-1 max-w-md md:mt-6 lg:mt-16 lg:max-w-[305px] lg:text-left"
          >
            <p className="text-base font-bold leading-snug tracking-[-0.025em] text-white sm:text-lg md:text-2xl md:drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
              Infrastructure that scales without breaking.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA] md:mt-3 md:text-[15px]">
              I build automated CI/CD pipelines, containerized apps, and secure multi-tier AWS architectures.
            </p>
          </motion.div>
        </div>

        {/* Bottom 4-Column Numbered Bar with lightweight glass backing */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.24, ease: 'easeOut' }}
          className="relative z-10 w-full border-t border-white/10 bg-[#0A0A0A]/70 backdrop-blur-sm"
        >
          <div className="grid grid-cols-2 divide-y divide-white/[0.07] sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {SERVICES.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={service.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group relative px-4 py-3.5 text-left transition-colors duration-200 hover:bg-white/[0.04] sm:px-6 sm:py-5 lg:px-10 lg:py-6"
                >
                  {/* Active top accent bar */}
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceIndicator"
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#FF5500]"
                    />
                  )}
                  <span className="block text-xs font-semibold tracking-wider text-[#FF5500] sm:text-sm">
                    <span className="opacity-75">#</span>
                    {service.number}
                  </span>
                  <span
                    className={`mt-1.5 block text-sm font-medium tracking-[-0.01em] transition-colors duration-200 sm:text-[15px] ${
                      isActive ? 'text-white' : 'text-[#A1A1AA] group-hover:text-white'
                    }`}
                  >
                    {service.title}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
