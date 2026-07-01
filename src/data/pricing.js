// Pricing mirrors the studio's live packages (INR). `featured` highlights the
// recommended tier. `currency` + `price` are split so the UI can style them.
export const PRICING = [
  {
    id: 'basic',
    name: 'Basic',
    price: 4499,
    tagline: 'A refined presence to get you online.',
    pages: '1–4 pages',
    maintenance: '10 days maintenance',
    featured: false,
    features: [
      'Up to 4 pages',
      'Responsive design',
      'Basic SEO setup',
      'Contact form integration',
      '10-day post-launch support',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 6499,
    tagline: 'More room to tell your story.',
    pages: '5–8 pages',
    maintenance: '1 month maintenance',
    featured: false,
    features: [
      'Up to 8 pages',
      'Advanced interactions',
      'On-page SEO',
      'Social & analytics setup',
      '1-month maintenance',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 8499,
    tagline: 'The signature Opulence experience.',
    pages: '10+ pages',
    maintenance: '2 months maintenance',
    featured: true,
    features: [
      '10+ pages',
      'Luxury UI & animations',
      'Immersive scroll effects',
      'Priority SEO optimization',
      '2-month maintenance',
    ],
  },
  {
    id: 'ultimate',
    name: 'Ultimate',
    price: 10499,
    tagline: 'No limits. The full flagship treatment.',
    pages: '15+ pages',
    maintenance: '3 months maintenance',
    featured: false,
    features: [
      '15+ pages',
      'Advanced integrations',
      '3D / WebGL scenes',
      'Custom functionality',
      '3-month maintenance',
    ],
  },
];

export const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
