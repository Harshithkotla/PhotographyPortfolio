import { motion } from 'framer-motion';
import { LazyImage } from './LazyImage';
import type { MediaImage } from '@/types';

interface MasonryGalleryProps {
  images: MediaImage[];
}

/**
 * MasonryGallery — Infinite masonry grid displaying all photographs.
 * Maintains original aspect ratios. No categories, filters, or pagination.
 * Integrates PhotoSwipe for premium fullscreen viewing.
 */
export function MasonryGallery({ images }: MasonryGalleryProps) {

  // Initialize PhotoSwipe lightbox



  if (images.length === 0) {
    return (
      <div className="flex items-center justify-center py-32">
        <p className="font-body text-portfolio-muted text-sm tracking-wider">
          No photographs found. Run <code className="font-mono bg-portfolio-border px-1 py-0.5 rounded text-xs">npm run generate-media</code> to scan your Captures folder.
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-10 xl:px-16">
      {/* Responsive column count via CSS columns */}
      <div
        className="
          columns-1
          xs:columns-2
          md:columns-3
          xl:columns-4
          3xl:columns-5
          gap-3 sm:gap-4 lg:gap-5
        "
        style={{ columnFill: 'balance' }}
      >
        {images.map((image, index) => (
          <GalleryItem
            key={image.filename}
            image={image}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

// ── Gallery Item ──────────────────────────────────────────────────────────────

interface GalleryItemProps {
  image: MediaImage;
  index: number;
}

function GalleryItem({ image, index }: GalleryItemProps) {
  const src = `/${image.path}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.7,
        delay: Math.min((index % 8) * 0.07, 0.4),
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="
        break-inside-avoid mb-3 sm:mb-4 lg:mb-5
        group relative overflow-hidden rounded-sm
        cursor-pointer
      "
    >
      {/* PhotoSwipe anchor — must wrap the image */}
      <div
        className="block"
        onContextMenu={(e) => e.preventDefault()}
      >
        <div className="relative overflow-hidden">

          <div
            className="
        absolute inset-0 z-10
        bg-black/0 group-hover:bg-black/15
        transition-colors duration-500
      "
          />

          <div
            className="
        absolute bottom-0 left-0 right-0 h-0.5 z-20
        bg-gradient-to-r
        from-transparent
        via-portfolio-gold/60
        to-transparent
        scale-x-0
        group-hover:scale-x-100
        transition-transform duration-500 ease-luxury
      "
          />

          <LazyImage
            src={src}
            alt={`Photograph ${index + 1}`}
            className="w-full block"
            index={index}
          />

        </div>
      </div>
    </motion.div>
  );
}