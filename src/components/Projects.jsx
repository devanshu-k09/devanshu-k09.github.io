import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const PROJECTS = [
  {
    id: 'eks-pipeline',
    number: '01',
    title: 'Automated AWS EKS CI/CD Pipeline',
    description:
      'Multi-tier microservices deployment using Terraform, GitHub Actions, Docker, and Kubernetes on AWS.',
    tags: ['AWS', 'EKS', 'Terraform', 'Docker', 'GitHub Actions'],
    cta: 'View Architecture',
    snippet: [
      '$ terraform apply -auto-approve',
      'aws_eks_cluster.prod: Creating...',
      'helm upgrade --install api ./charts',
      '✓ 3/3 replicas healthy (ap-south-1)',
    ],
  },
  {
    id: 'multi-region-vpc',
    number: '02',
    title: 'High-Availability Multi-Region VPC',
    description:
      'Secure AWS network architecture with public/private subnets, NAT gateways, VPN peering, and automated failover.',
    tags: ['AWS CloudFormation', 'VPC', 'Route53', 'IAM'],
    cta: 'View Case Study',
    snippet: [
      'CIDR: 10.0.0.0/16  →  ap-south-1',
      'Subnets: 2x Public · 4x Private',
      'Peering: active (RTT 38ms)',
      '✓ Route53 health-check: PRIMARY UP',
    ],
  },
  {
    id: 'gitops-cd',
    number: '03',
    title: 'GitOps Continuous Deployment System',
    description:
      'Automated container registry scanning, ArgoCD deployments, and real-time Prometheus alerts.',
    tags: ['Kubernetes', 'ArgoCD', 'Docker', 'Prometheus'],
    cta: 'View Details',
    snippet: [
      '$ argocd app sync core-services',
      'Trivy scan: 0 CRITICAL / 0 HIGH',
      'Sync Status: Synced (main@8f3a1c)',
      '✓ Health: Progressing → Healthy',
    ],
  },
  {
    id: 'monitoring-alerting',
    number: '04',
    title: 'Automated Server Monitoring & Alerting',
    description:
      'Grafana & Prometheus stack with Node Exporter tracking system health, resource thresholds, and security logs.',
    tags: ['Prometheus', 'Grafana', 'Linux', 'Bash', 'Docker'],
    cta: 'View Dashboard',
    snippet: [
      'UPTIME: 99.98%  |  LOAD: 0.42',
      'CPU: 24%   MEM: 58%   DISK: 41%',
      'Alertmanager: 0 firing incidents',
      '✓ Scraping 12 targets / 15s',
    ],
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

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      {/* Eyebrow */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 'some' }}
        custom={0}
        className="text-xs font-semibold uppercase tracking-wider text-[#FF5500]"
      >
        02 / SELECTED WORK
      </motion.p>

      {/* Split Header */}
      <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 md:items-end md:gap-12">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          custom={0.08}
          className="max-w-xl text-3xl font-bold leading-[1.12] tracking-tight text-white md:text-5xl"
        >
          Bringing Code to Production with Confidence
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          custom={0.16}
          className="max-w-md text-base leading-relaxed text-zinc-400 md:justify-self-end md:text-lg"
        >
          A curated collection of infrastructure, automation, and cloud deployments.
        </motion.p>
      </div>

      {/* 2x2 Project Cards Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:mt-12 md:grid-cols-2 md:gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            custom={0.05 * idx}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.06] bg-[#141414] p-5 transition-[transform,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-[#FF5500]/45 sm:rounded-3xl sm:p-6 md:p-8"
          >
            {/* Lightweight opacity-only radial hover glow (zero blur repaint) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(255,85,0,0.13),transparent_52%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative z-10">
              {/* Subtle dark terminal preview */}
              <div className="mb-6 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0B0B0B]/90 p-4 font-mono text-[11px] leading-relaxed text-zinc-400 shadow-inner sm:text-xs">
                <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5500]/70" />
                  </div>
                  <span className="text-[10px] font-semibold tracking-wider text-zinc-500">
                    PROJECT #{project.number}
                  </span>
                </div>
                <div className="space-y-1">
                  {project.snippet.map((line, lineIdx) => (
                    <p
                      key={line}
                      className={
                        lineIdx === project.snippet.length - 1
                          ? 'text-[#FF7A33]'
                          : lineIdx === 0
                            ? 'text-zinc-200'
                            : 'text-zinc-400'
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <h3 className="text-2xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-white">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                {project.description}
              </p>

              {/* Tech Tags */}
              <p className="mt-5 text-xs font-medium tracking-wide text-zinc-400/90">
                {project.tags.join(' · ')}
              </p>
            </div>

            {/* Action Pill Button */}
            <div className="relative z-10 mt-7 pt-2">
              <a
                href={`#${project.id}`}
                className="group/btn inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#FF5500] hover:bg-[#FF5500] hover:text-white"
              >
                <span>{project.cta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                  strokeWidth={2.2}
                />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
