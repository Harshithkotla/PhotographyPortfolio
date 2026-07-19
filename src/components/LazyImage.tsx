import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  index?: number;
}

/**
 * LazyImage — Progressively loads images with blur-up placeholder effect.
 * Prevents right-click and drag for image protection.
 */
export function LazyImage({ src, alt, className = '', onClick, index = 0 }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error,  setError]  = useState(false);

  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
  }, []);

  const handleDragStart = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  if (error) {
    return (
      <div className={`${className} bg-portfolio-offwhite flex items-center justify-center`}>
        <span className="text-portfolio-muted text-xs font-body">Image unavailable</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.7,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`relative overflow-hidden ${className}`}
      onClick={onClick}
      onContextMenu={handleContextMenu}
    >
      {/* Blur placeholder */}
      {!loaded && (
        <div className="absolute inset-0 bg-portfolio-border animate-pulse" />
      )}

      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`
          w-full h-full object-cover
          transition-all duration-700 ease-luxury
          ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'}
          ${onClick ? 'cursor-pointer hover:scale-[1.03]' : ''}
        `}
        style={{ transitionDuration: '700ms' }}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        onDragStart={handleDragStart}
        onContextMenu={handleContextMenu}
        draggable={false}
      />
    </motion.div>
  );
}
