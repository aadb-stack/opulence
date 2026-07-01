import {
  Palette,
  Code2,
  Smartphone,
  Search,
  Sparkles,
  Wrench,
  Server,
  ShieldCheck,
} from 'lucide-react';

// Services mirror the studio's real offering. Icons come from lucide-react.
export const SERVICES = [
  {
    id: 'design',
    icon: Palette,
    title: 'Luxury UI/UX Design',
    description:
      'Bespoke, brand-led interfaces designed to feel expensive — considered typography, refined palettes, and elegant motion.',
    features: ['Design systems', 'Wireframe → hi-fi', 'Motion design'],
  },
  {
    id: 'development',
    icon: Code2,
    title: 'Web Development',
    description:
      'Pixel-perfect, blazing-fast builds in modern frameworks. Clean, maintainable code engineered to scale with you.',
    features: ['React / Vite', 'Headless CMS', 'Custom integrations'],
  },
  {
    id: 'responsive',
    icon: Smartphone,
    title: 'Responsive & Mobile-First',
    description:
      'Flawless experiences on every screen. We design for the smallest canvas first, then scale up with intent.',
    features: ['Fluid layouts', 'Touch-optimized', 'Cross-device QA'],
  },
  {
    id: 'seo',
    icon: Search,
    title: 'SEO Optimization',
    description:
      'Technical SEO baked in from day one — semantic markup, structured data, and Core Web Vitals tuned to rank.',
    features: ['On-page SEO', 'Schema / JSON-LD', 'Performance'],
  },
  {
    id: 'animation',
    icon: Sparkles,
    title: 'Immersive Animation',
    description:
      'Scroll-driven storytelling, 3D scenes, and micro-interactions that make your brand unforgettable.',
    features: ['3D / WebGL', 'Scroll narratives', 'Micro-interactions'],
  },
  {
    id: 'maintenance',
    icon: Wrench,
    title: 'Maintenance & Support',
    description:
      'Ongoing care after launch — content updates, enhancements, and a partner who answers when you call.',
    features: ['Content updates', 'Enhancements', 'Priority support'],
  },
  {
    id: 'hosting',
    icon: Server,
    title: 'Hosting & Domains',
    description:
      'End-to-end setup on premium infrastructure — domains, SSL, and lightning-fast global delivery handled for you.',
    features: ['Domain setup', 'SSL & CDN', 'Managed deploys'],
  },
  {
    id: 'security',
    icon: ShieldCheck,
    title: 'Security & Backups',
    description:
      'Peace of mind by default — hardened configurations, automated backups, and timely security patches.',
    features: ['Automated backups', 'Security patches', 'Uptime monitoring'],
  },
];
