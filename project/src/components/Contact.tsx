import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, AlertCircle, MapPin, Github, Linkedin } from 'lucide-react';
import { profile, contactInfo } from '@/data/portfolioData';
import { SectionHeading, Orb, MagneticButton, TiltCard } from './ui';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) e.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
    return e;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus('error');
      return;
    }
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const field = 'glass w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-[#3B82F6]/60';
  const fieldStyle = { color: 'var(--text)', background: 'var(--glass)' };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden" style={{ background: 'var(--bg-2)' }}>
      <Orb className="h-[340px] w-[340px] bottom-0 -left-28 opacity-20" color="#3B82F6" />
      <Orb className="h-[280px] w-[280px] top-10 -right-24 opacity-15" color="#8B5CF6" />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeading kicker="Contact" title="Let's Connect" />
        <p className="mx-auto -mt-6 mb-12 max-w-xl text-center text-sm md:text-base" style={{ color: 'var(--text-2)' }}>
          I'm always interested in learning, exploring new opportunities and connecting with people in the technology community.
        </p>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {contactInfo.map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <TiltCard className="flex items-center gap-4 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-grad text-white">
                    <info.icon size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium" style={{ color: 'var(--text-2)' }}>{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="truncate text-sm font-semibold transition-colors hover:text-[#3B82F6]"
                        style={{ color: 'var(--text)' }}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="truncate text-sm font-semibold" style={{ color: 'var(--text)' }}>{info.value}</p>
                    )}
                  </div>
                  {info.label === 'Email' && (
                    <button
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="glass flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors hover:text-[#3B82F6]"
                      style={{ color: copied ? '#34D399' : 'var(--text-2)' }}
                    >
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  )}
                </TiltCard>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex gap-3 pt-2"
            >
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="glass glow-card flex h-11 w-11 items-center justify-center rounded-xl" style={{ color: 'var(--text-2)' }}>
                <Github size={18} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="glass glow-card flex h-11 w-11 items-center justify-center rounded-xl" style={{ color: 'var(--text-2)' }}>
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="glass glow-card flex h-11 w-11 items-center justify-center rounded-xl" style={{ color: 'var(--text-2)' }}>
                <Mail size={18} />
              </a>
            </motion.div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={onSubmit}
            noValidate
            className="glass glow-card rounded-2xl p-6 md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-2)' }}>Name</label>
                <input
                  id="c-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                  style={fieldStyle}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-[11px] text-[#F87171]">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="c-email" className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-2)' }}>Email</label>
                <input
                  id="c-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={field}
                  style={fieldStyle}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-[11px] text-[#F87171]">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="c-subject" className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-2)' }}>Subject</label>
              <input
                id="c-subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className={field}
                style={fieldStyle}
                placeholder="What is this about?"
              />
              {errors.subject && <p className="mt-1 text-[11px] text-[#F87171]">{errors.subject}</p>}
            </div>
            <div className="mt-4">
              <label htmlFor="c-message" className="mb-1.5 block text-xs font-medium" style={{ color: 'var(--text-2)' }}>Message</label>
              <textarea
                id="c-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
                style={fieldStyle}
                placeholder="Your message…"
              />
              {errors.message && <p className="mt-1 text-[11px] text-[#F87171]">{errors.message}</p>}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <MagneticButton onClick={onSubmit as unknown as () => void}>
                Send Message <Send size={16} />
              </MagneticButton>
              {status === 'sent' && (
                <p className="flex items-center gap-1.5 text-xs text-[#34D399]">
                  <Check size={14} /> Your email app has opened with the message ready to send.
                </p>
              )}
              {status === 'error' && Object.keys(errors).length > 0 && (
                <p className="flex items-center gap-1.5 text-xs text-[#F87171]">
                  <AlertCircle size={14} /> Please fix the highlighted fields.
                </p>
              )}
            </div>
            <p className="mt-4 flex items-start gap-2 text-[11px]" style={{ color: 'var(--text-2)' }}>
              <MapPin size={12} className="mt-0.5 shrink-0" /> {profile.location} — messages open in your email app since no mail backend is configured.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
