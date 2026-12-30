import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, CheckCircle2, Copy, Github, Linkedin, Mail } from 'lucide-react';

const EMAIL = 'devanshukukade@gmail.com';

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

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 md:items-start md:gap-12">
        {/* Left Side */}
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            custom={0}
            className="text-xs font-semibold uppercase tracking-wider text-[#FF5500]"
          >
            04 / GET IN TOUCH
          </motion.p>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            custom={0.08}
            className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl"
          >
            Let&apos;s Build Something Scalable
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            custom={0.16}
            className="mt-5 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Open to Cloud Engineering, DevOps, Linux Administration, and Infrastructure internships
            &amp; entry-level roles.
          </motion.p>

          {/* Direct Social Pill Links */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            custom={0.24}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="https://github.com/devanshu-k09"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#141414] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#FF5500]/60 hover:bg-[#FF5500]/10 hover:text-white"
            >
              <Github className="h-4 w-4 text-zinc-300 transition-colors group-hover:text-[#FF5500]" />
              <span>GitHub</span>
              <ArrowRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#FF5500]" />
            </a>

            <a
              href="https://www.linkedin.com/in/devanshu-kukade-31040528b"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#141414] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#FF5500]/60 hover:bg-[#FF5500]/10 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-zinc-300 transition-colors group-hover:text-[#FF5500]" />
              <span>LinkedIn</span>
              <ArrowRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#FF5500]" />
            </a>
          </motion.div>
          {/* Direct Email + Copy Button */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            custom={0.28}
            className="mt-5 flex flex-wrap items-center gap-2.5"
          >
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-[#FF7A33] sm:text-[15px]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#FF5500]" />
              <span className="break-all">{EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-200 ${
                copied
                  ? 'border-[#FF5500]/50 bg-[#FF5500]/15 text-[#FF7A33]'
                  : 'border-white/[0.1] bg-[#141414] text-zinc-300 hover:border-[#FF5500]/45 hover:text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Right Side: Contact Form Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          custom={0.14}
          className="rounded-2xl border border-white/[0.06] bg-[#141414] p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] sm:p-6 md:p-8"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex min-h-[340px] flex-col items-center justify-center py-8 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#FF5500]/40 bg-[#FF5500]/15 text-[#FF5500]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-2xl font-bold tracking-tight text-white">
                  Message received!
                </h3>
                <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-zinc-400">
                  Thanks for reaching out, {form.name.trim()}. I&apos;ll get back to you as soon as
                  possible.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FF5500] hover:bg-[#FF5500]"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 sm:space-y-5"
              >
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#FF5500] focus:outline-none focus:ring-2 focus:ring-[#FF5500]/35 ${
                      errors.name ? 'border-[#FF5500]' : 'border-white/[0.08]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-[#FF7A33]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#FF5500] focus:outline-none focus:ring-2 focus:ring-[#FF5500]/35 ${
                      errors.email ? 'border-[#FF5500]' : 'border-white/[0.08]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#FF7A33]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Tell me about the role, project, or opportunity..."
                    className={`w-full resize-none rounded-xl border bg-[#0A0A0A] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-[#FF5500] focus:outline-none focus:ring-2 focus:ring-[#FF5500]/35 ${
                      errors.message ? 'border-[#FF5500]' : 'border-white/[0.08]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#FF7A33]">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-semibold text-white transition-[transform,background-color] duration-200 ease-out hover:scale-[1.015] hover:bg-[#e84d00] active:scale-[0.985]"
                >
                  <span>Send Message</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    strokeWidth={2.2}
                  />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
