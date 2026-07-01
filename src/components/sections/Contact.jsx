import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, Send, MapPin } from 'lucide-react';
import { SectionHeading, Button, GoldText } from '../ui';
import {
  CONTACT,
  buildMailto,
  buildWhatsApp,
} from '../../lib/constants';
import { PRICING } from '../../data/pricing';
import { fadeUp, viewport, staggerContainer } from '../../lib/motion';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_METHODS = [
  { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: 'Call', value: CONTACT.phoneDisplay, href: `tel:+${CONTACT.phoneRaw}` },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: CONTACT.phoneDisplay,
    href: `https://wa.me/${CONTACT.phoneRaw}`,
  },
];

const inputBase =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ivory placeholder:text-muted/70 outline-none transition-colors focus:border-gold-300/60 focus:bg-white/[0.05]';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', budget: '', message: '' });
  const [errors, setErrors] = useState({});

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!form.email.trim()) next.email = 'An email helps us reply.';
    else if (!EMAIL_RE.test(form.email)) next.email = 'That email looks off.';
    if (!form.message.trim()) next.message = 'A few words about your project, please.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Compose an email in the user's mail client (no backend).
    window.location.href = buildMailto(form);
  };

  const onWhatsApp = () => {
    if (!validate()) return;
    window.open(buildWhatsApp(form), '_blank', 'noopener');
  };

  return (
    <section id="contact" className="container-luxe scroll-mt-28 py-24 md:py-32">
      <SectionHeading
        eyebrow="Let's talk"
        title="Start something luxurious"
        subtitle="Tell us about your vision. We'll reply within 24 hours with next steps."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-5">
        {/* Left — details */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="flex flex-col gap-6 lg:col-span-2"
        >
          <motion.p variants={fadeUp} className="text-lg leading-relaxed text-ivory/85">
            Prefer to reach out directly? We&apos;re here — pick whatever is easiest and let&apos;s
            build <GoldText>something unforgettable</GoldText>.
          </motion.p>

          <div className="flex flex-col gap-3">
            {CONTACT_METHODS.map((m) => {
              const Icon = m.icon;
              return (
                <motion.a
                  key={m.label}
                  variants={fadeUp}
                  href={m.href}
                  target={m.label === 'WhatsApp' ? '_blank' : undefined}
                  rel="noopener"
                  data-cursor
                  className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-gold-300/40"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06] text-gold-100">
                    <Icon className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-luxe text-muted">
                      {m.label}
                    </span>
                    <span className="text-sm text-ivory group-hover:text-gold-100">{m.value}</span>
                  </span>
                </motion.a>
              );
            })}
          </div>

          <motion.p variants={fadeUp} className="flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-gold-200" /> Working with clients across India &amp; beyond.
          </motion.p>
        </motion.div>

        {/* Right — form */}
        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          onSubmit={onSubmit}
          noValidate
          className="glass rounded-3xl p-6 md:p-8 lg:col-span-3"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-luxe text-muted">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={update('name')}
                aria-invalid={Boolean(errors.name)}
                className={inputBase}
                placeholder="Your name"
              />
              {errors.name && <p className="mt-1.5 text-xs text-red-300">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-luxe text-muted">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={update('email')}
                aria-invalid={Boolean(errors.email)}
                className={inputBase}
                placeholder="you@brand.com"
              />
              {errors.email && <p className="mt-1.5 text-xs text-red-300">{errors.email}</p>}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="budget" className="mb-2 block text-xs uppercase tracking-luxe text-muted">
              Package of interest
            </label>
            <select id="budget" value={form.budget} onChange={update('budget')} className={inputBase}>
              <option value="">Not sure yet</option>
              {PRICING.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} — {p.pages}
                </option>
              ))}
              <option value="Custom">Custom / Something else</option>
            </select>
          </div>

          <div className="mt-5">
            <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-luxe text-muted">
              Project details
            </label>
            <textarea
              id="message"
              rows={5}
              value={form.message}
              onChange={update('message')}
              aria-invalid={Boolean(errors.message)}
              className={`${inputBase} resize-none`}
              placeholder="Tell us about your brand, goals, and timeline…"
            />
            {errors.message && <p className="mt-1.5 text-xs text-red-300">{errors.message}</p>}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg" className="w-full sm:w-auto" data-cursor>
              Send enquiry <Send className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              onClick={onWhatsApp}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
              data-cursor
            >
              <MessageCircle className="h-4 w-4" /> Send via WhatsApp
            </Button>
          </div>

          <p className="mt-4 text-xs text-muted">
            Submitting opens your email app with the details pre-filled — no data is stored on a server.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
