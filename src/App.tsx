import { AnimatePresence } from 'framer-motion';
import { useMedia } from '@/hooks/useMedia';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { LoadingScreen } from '@/components/LoadingScreen';
import { SectionDivider } from '@/components/SectionDivider';
import { GallerySection } from '@/sections/GallerySection';
import { VideosSection } from '@/sections/VideosSection';
import { AboutSection } from '@/sections/AboutSection';
import { ContactSection } from '@/sections/ContactSection';

/**
 * App — Root component. Loads media manifest and renders the full portfolio.
 */
function App() {
  const { manifest, loading, error } = useMedia();

  // Show loading screen while fetching manifest
  if (loading) {
    return <LoadingScreen />;
  }

  if (error || !manifest) {
    return (
      <div className="min-h-screen bg-portfolio-black flex items-center justify-center px-6">
        <div className="text-center space-y-4">
          <p className="font-display text-2xl text-white/70">Unable to load portfolio</p>
          <p className="font-body text-sm text-white/30">
            Run <code className="font-mono text-portfolio-gold">npm run generate-media</code> to create media.json, then refresh.
          </p>
        </div>
      </div>
    );
  }

  // First image is the hero
  const heroImage = manifest.images[0];
  const heroPath  = heroImage ? `/${heroImage.path}` : '';

  return (
    <AnimatePresence>
      <div className="min-h-screen bg-portfolio-white antialiased">
        {/* Navigation */}
        <Navbar />

        {/* Hero */}
        <Hero heroImagePath={heroPath} />

        {/* Gallery */}
        <GallerySection images={manifest.images} />

        <SectionDivider />

        {/* Videos */}
        <VideosSection videos={manifest.videos} />

        <SectionDivider />

        {/* About */}
        <AboutSection />

        {/* Contact */}
        <ContactSection />

        {/* Footer */}
        <Footer />
      </div>
    </AnimatePresence>
  );
}

export default App;
