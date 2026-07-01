// ---------------------------------------------------------------------------
// Central brand + contact constants. Everything the site references about the
// business lives here so it can be updated in one place.
// ---------------------------------------------------------------------------

export const BRAND = {
  name: 'Opulence Web Solutions',
  shortName: 'Opulence',
  tagline: "Let's build something luxurious together",
  description:
    'A luxury-first web design studio crafting immersive, high-performance websites with transparent pricing and ongoing support.',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://www.opulencewebsolutions.in',
};

export const CONTACT = {
  email: 'contact@opulencewebsolutions.in',
  altEmail: 'opulencewebsolutions01@gmail.com',
  phoneDisplay: '+91 82376 56460',
  // E.164 without symbols, for wa.me / tel links
  phoneRaw: '918237656460',
};

export const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/opulencewebsolutions', icon: 'Instagram' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/opulencewebsolutions', icon: 'Linkedin' },
  { label: 'WhatsApp', href: `https://wa.me/${CONTACT.phoneRaw}`, icon: 'MessageCircle' },
];

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

// --- Deep-link helpers (contact is mailto + WhatsApp only, no backend) --------

export function buildMailto({ name = '', email = '', budget = '', message = '' } = {}) {
  const subject = `New project enquiry${name ? ` — ${name}` : ''}`;
  const bodyLines = [
    name && `Name: ${name}`,
    email && `Email: ${email}`,
    budget && `Budget / Package: ${budget}`,
    '',
    message || '',
    '',
    '— Sent from opulencewebsolutions.in',
  ].filter((line) => line !== false && line !== undefined);

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${CONTACT.email}?${params.toString()}`;
}

export function buildWhatsApp({ name = '', budget = '', message = '' } = {}) {
  const text = [
    `Hi Opulence Web Solutions,`,
    name && `I'm ${name}.`,
    budget && `I'm interested in the ${budget} package.`,
    message,
  ]
    .filter(Boolean)
    .join(' ');
  return `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(text)}`;
}
