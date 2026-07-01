import { Instagram, Linkedin, MessageCircle, ArrowUp, Mail, Phone } from 'lucide-react';
import { GoldText } from '../ui';
import { BRAND, CONTACT, NAV_LINKS, SOCIALS } from '../../lib/constants';

const ICONS = { Instagram, Linkedin, MessageCircle };

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-10 border-t border-white/8">
      {/* Top glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

      <div className="container-luxe py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="flex items-center gap-2.5" aria-label={`${BRAND.name} home`}>
              <span className="grid h-10 w-10 place-items-center rounded-lg border border-gold-400/30 bg-ink-700 font-display text-xl font-semibold text-gold-100">
                O
              </span>
              <span className="font-display text-xl font-medium text-ivory">Opulence</span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              {BRAND.description}
            </p>
            <p className="mt-6 font-display text-2xl text-ivory">
              Let&apos;s build something <GoldText>luxurious</GoldText>.
            </p>
          </div>

          {/* Nav */}
          <nav className="md:col-span-3" aria-label="Footer">
            <h3 className="text-xs uppercase tracking-luxe text-gold-100">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-gold-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-luxe text-gold-100">Get in touch</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-2 text-muted transition-colors hover:text-gold-100"
                >
                  <Mail className="h-4 w-4" /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${CONTACT.phoneRaw}`}
                  className="flex items-center gap-2 text-muted transition-colors hover:text-gold-100"
                >
                  <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => {
                const Icon = ICONS[s.icon] ?? MessageCircle;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    data-cursor
                    className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-ivory/80 transition-colors hover:border-gold-300/60 hover:text-gold-100"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <a
            href="#top"
            data-cursor
            className="inline-flex items-center gap-2 rounded-full border border-gold-400/25 px-4 py-2 text-xs uppercase tracking-luxe text-gold-100 transition-colors hover:bg-gold-400/10"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
