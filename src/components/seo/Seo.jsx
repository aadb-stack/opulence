import { Helmet } from 'react-helmet-async';
import { BRAND, CONTACT } from '../../lib/constants';
import { SERVICES } from '../../data/services';
import { FAQ } from '../../data/faq';

/**
 * Centralized SEO head: title/description/canonical, Open Graph + Twitter, and
 * JSON-LD for Organization, the Service catalogue, and the FAQ (rich results).
 */
export function Seo() {
  const url = BRAND.siteUrl;
  const title = `${BRAND.name} — Luxury Web Design & Development`;

  const organizationLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.name,
    url,
    description: BRAND.description,
    email: CONTACT.email,
    telephone: `+${CONTACT.phoneRaw}`,
    slogan: BRAND.tagline,
    areaServed: 'IN',
    sameAs: [
      'https://instagram.com/opulencewebsolutions',
      'https://www.linkedin.com/company/opulencewebsolutions',
    ],
  };

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Web Design & Development',
    provider: { '@type': 'Organization', name: BRAND.name, url },
    areaServed: 'IN',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.description },
      })),
    },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={BRAND.description} />
      <link rel="canonical" href={`${url}/`} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={BRAND.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={BRAND.description} />
      <meta property="og:url" content={`${url}/`} />
      <meta property="og:image" content={`${url}/og-image.svg`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={BRAND.description} />
      <meta name="twitter:image" content={`${url}/og-image.svg`} />

      <script type="application/ld+json">{JSON.stringify(organizationLd)}</script>
      <script type="application/ld+json">{JSON.stringify(serviceLd)}</script>
      <script type="application/ld+json">{JSON.stringify(faqLd)}</script>
    </Helmet>
  );
}
