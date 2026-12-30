import { motion } from 'framer-motion';

const CREDENTIALS = [
  {
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    subtitle: 'Amazon Web Services',
    status: 'Certified',
  },
  {
    title: 'Master of Computer Applications (MCA)',
    subtitle: 'Prof. Ram Meghe Institute of Technology & Research (PRMITR)',
    status: 'Final Year · 2027',
  },
  {
    title: 'Hands-on Cloud & DevOps Labs',
    subtitle: 'Docker, ECS/ECR, CloudFormation, Multi-tier VPC, ELK Stack',
    status: 'Ongoing',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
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

export default function Credentials() {
  return (
    <section id="credentials" className="scroll-mt-24">
      {/* Header */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        custom={0}
        className="text-xs font-semibold uppercase tracking-wider text-[#FF5500]"
      >
        03 / CREDENTIALS
      </motion.p>

      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        custom={0.08}
        className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl"
      >
        Certifications &amp; Education
      </motion.h2>

      {/* Minimalist Stacked List */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        custom={0.14}
        className="mt-12 border-t border-white/[0.08]"
      >
        {CREDENTIALS.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.35, delay: 0.04 * idx, ease: 'easeOut' }}
            className="group -mx-2 flex flex-col gap-2.5 border-b border-white/[0.08] px-2 py-5 transition-colors duration-300 hover:bg-white/[0.025] sm:-mx-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4 sm:py-6 md:-mx-5 md:px-5 md:py-7"
          >
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-[#FF7A33] sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400 sm:text-[15px]">{item.subtitle}</p>
            </div>

            <div className="shrink-0">
              <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-[#141414] px-4 py-1.5 text-xs font-semibold tracking-wide text-zinc-300 transition-colors duration-300 group-hover:border-[#FF5500]/45 group-hover:bg-[#FF5500]/10 group-hover:text-[#FF7A33] sm:text-sm">
                {item.status}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
