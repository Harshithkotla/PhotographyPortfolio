import { motion } from 'framer-motion';
import { MasonryGallery } from '@/components/MasonryGallery';
import { FADE_UP } from '@/constants';
import type { MediaImage } from '@/types';

interface GallerySectionProps {
  images: MediaImage[];
}

/**
 * GallerySection — The main photography gallery section.
 * One continuous masonry layout. No categories or filters.
 */
export function GallerySection({ images }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      aria-label="Photography gallery"
      className="py-24 lg:py-32 bg-portfolio-white"
    >
      {/* Section Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={FADE_UP}
        className="text-center mb-16 lg:mb-20 px-6"
      >
        {/* Ornament */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 bg-portfolio-gold/50" />
          <span className="font-body text-[10px] tracking-[0.5em] uppercase text-portfolio-muted">
            The Work
          </span>
          <div className="h-px w-12 bg-portfolio-gold/50" />
        </div>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-portfolio-black font-medium mb-4">
          Gallery
        </h2>
        <p className="font-body text-portfolio-muted text-sm lg:text-base max-w-lg mx-auto leading-relaxed">
          A collection of moments captured through light, shadow, and perspective.
          Each frame a silent conversation with the world.
        </p>
      </motion.div>

      {/* Gallery Grid */}
      <MasonryGallery images={images} />

      {/* Bottom ornament */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="flex items-center justify-center gap-4 mt-16 px-6"
      >
        <div className="h-px flex-1 max-w-xs bg-portfolio-border" />
        <div className="w-1 h-1 rounded-full bg-portfolio-gold/60" />
        <div className="h-px flex-1 max-w-xs bg-portfolio-border" />
      </motion.div>
    </section>
  );
}
