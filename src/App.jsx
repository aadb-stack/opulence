import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SmoothScroll,
  Cursor,
  AnimatedBackground,
  LoadingScreen,
  Navbar,
  ScrollProgress,
  Footer,
} from './components/layout';
import {
  Hero,
  Services,
  Process,
  Portfolio,
  WhyUs,
  Pricing,
  Testimonials,
  Faq,
  Contact,
} from './components/sections';
import { Seo } from './components/seo/Seo';
import { EASE_LUXE } from './lib/motion';

/**
 * Root composition. Global chrome (SEO head, loading screen, smooth scroll,
 * custom cursor, animated background, nav) wraps the page content, which fades
 * in once the loading screen completes.
 */
export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Seo />

      <LoadingScreen onComplete={() => setLoaded(true)} />

      <AnimatedBackground />
      <Cursor />
      <ScrollProgress />

      <SmoothScroll>
        <Navbar />

        <motion.main
          id="top"
          initial={{ opacity: 0 }}
          animate={{ opacity: loaded ? 1 : 0 }}
          transition={{ duration: 1, ease: EASE_LUXE }}
          className="relative"
        >
          <Hero />
          <Services />
          <Portfolio />
          <Process />
          <WhyUs />
          <Pricing />
          <Testimonials />
          <Faq />
          <Contact />
        </motion.main>

        <Footer />
      </SmoothScroll>
    </>
  );
}
