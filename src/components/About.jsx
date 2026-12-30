import { motion } from 'framer-motion';
import { Cloud, GitBranch, Terminal } from 'lucide-react';

const EXPERTISE = [
  {
    index: '01',
    title: 'Cloud Architecture',
    icon: Cloud,
    items: ['AWS VPC', 'EC2', 'S3', 'IAM', 'Route 53', 'RDS', 'Serverless'],
  },
  {
    index: '02',
    title: 'DevOps & CI/CD',
    icon: GitBranch,
    items: ['GitHub Actions', 'Jenkins', 'Docker', 'Kubernetes', 'Terraform'],
  },
  {
    index: '03',
    title: 'Systems & Scripting',
    icon: Terminal,
    items: ['Linux Administration', 'Bash Scripting', 'Python', 'Nginx', 'Prometheus & Grafana'],
  },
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

export default function About() {
  return (
    <section id="about" className="scroll-mt-24">
      {/* Eyebrow */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        custom={0}
        className="text-xs font-semibold uppercase tracking-wider text-[#FF5500]"
      >
        01 / WHO I AM
      </motion.p>

      {/* Split Header Layout */}
      <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end md:gap-12">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          custom={0.08}
          className="max-w-xl text-3xl font-bold leading-[1.12] tracking-tight text-white md:text-5xl"
        >
          Shaping Scalable Infrastructure, One Pipeline at a Time.
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          custom={0.16}
          className="max-w-lg text-lg leading-relaxed text-zinc-400"
        >
          I am an MCA Final Year student and AWS Certified Cloud &amp; DevOps Engineer focused on
          building robust, high-availability systems. I specialize in turning complex infrastructure
          challenges into automated, repeatable, and secure cloud environments.
        </motion.p>
      </div>

      {/* 3-Card Expertise Grid */}
      <div id="skills" className="mt-8 grid scroll-mt-24 grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:mt-12 md:grid-cols-3 md:gap-6">
        {EXPERTISE.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.article
              key={card.index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              custom={0.05 * idx}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#141414] p-5 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-[#FF5500]/45 sm:p-6 md:p-8"
            >
              {/* Lightweight opacity-only radial hover glow (zero blur repaint) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(255,85,0,0.14),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#FF5500]">
                    {card.index} /
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-300 transition-colors duration-300 group-hover:border-[#FF5500]/40 group-hover:bg-[#FF5500]/10 group-hover:text-[#FF5500]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-white">
                  {card.title}
                </h3>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-zinc-400 transition-colors duration-200 group-hover:text-zinc-300"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5500]/75 transition-transform duration-200 group-hover:scale-125 group-hover:bg-[#FF5500]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
