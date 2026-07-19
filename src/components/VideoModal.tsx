import { useEffect, RefObject } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import type { MediaVideo } from '@/types';

interface VideoModalProps {
  video: MediaVideo | null;
  videoRef: RefObject<HTMLVideoElement>;
  onClose: () => void;
}

/**
 * VideoModal — Fullscreen video player modal with backdrop blur.
 * Supports play, pause, seek, fullscreen. Closes on backdrop click or Escape.
 */
export function VideoModal({ video, videoRef, onClose }: VideoModalProps) {
  // Close on Escape key
  useEffect(() => {
    if (!video) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [video, onClose]);

  const handleFullscreen = () => {
    if (videoRef.current) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" />

          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
            onClick={onClose}
            className="
              absolute top-5 right-5 z-10
              w-10 h-10 flex items-center justify-center
              text-white/70 hover:text-white
              border border-white/20 hover:border-white/50
              rounded-full transition-all duration-300
            "
            aria-label="Close video"
          >
            <X size={18} />
          </motion.button>

          {/* Fullscreen Button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.25 }}
            onClick={handleFullscreen}
            className="
              absolute top-5 right-16 z-10
              w-10 h-10 flex items-center justify-center
              text-white/70 hover:text-white
              border border-white/20 hover:border-white/50
              rounded-full transition-all duration-300
            "
            aria-label="Enter fullscreen"
          >
            <Maximize2 size={16} />
          </motion.button>

          {/* Video Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative z-10 w-full max-w-5xl mx-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-sm overflow-hidden shadow-2xl" style={{ aspectRatio: '16/9' }}>
              <video
                ref={videoRef}
                src={`/${video.path}`}
                className="w-full h-full object-contain bg-black"
                controls
                autoPlay
                playsInline
                controlsList="nodownload"
                onContextMenu={(e) => e.preventDefault()}
              />
            </div>

            {/* Video filename — subtle */}
            <p className="mt-3 text-center font-body text-[10px] tracking-[0.3em] uppercase text-white/30">
              {/* Hidden intentionally for elegant UX */}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
