import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  heroImagePath: string;
}

/**
 * Hero — Full-screen cinematic hero with Ken Burns effect.
 * Displays THROUGH MY LENS title, subtitle, and scroll indicator.
 */
export function Hero({ heroImagePath }: HeroProps) {
  const handleScrollDown = () => {
    const gallery = document.querySelector('#gallery');
    if (gallery) gallery.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[600px] overflow-hidden flex items-center justify-center"
      aria-label="Hero section"
    >
      {/* Ken Burns Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImagePath}
          alt="Featured photograph"
          className="w-full h-full object-cover animate-ken-burns"
          loading="eager"
        />
        {/* Layered overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        
        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-medium tracking-tight leading-none mb-6"
        >
          Through
          <br />
          <em className="italic font-light">My Lens</em>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-body text-base sm:text-lg lg:text-xl text-white/75 font-light max-w-xl mx-auto leading-relaxed"
        >
          Every photograph is a story.
          <br />
          <span className="text-white/55 text-sm sm:text-base">
            Every frame preserves a moment that will never exist again.
          </span>
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-12"
        >
          <button
            onClick={handleScrollDown}
            className="
              group inline-flex items-center gap-3
              font-body text-[11px] tracking-[0.3em] uppercase text-white/70
              hover:text-portfolio-gold transition-colors duration-300
              border border-white/20 hover:border-portfolio-gold/50
              px-8 py-3 rounded-none
            "
            aria-label="View the gallery"
          >
            View Gallery
            <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/0 to-white/50 animate-scroll-bounce" />
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-portfolio-white to-transparent z-10" />
    </section>
  );
}
