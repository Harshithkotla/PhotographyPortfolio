import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { VideoModal } from '@/components/VideoModal';
import { useVideoModal } from '@/hooks/useVideoModal';
import { FADE_UP, STAGGER_CHILDREN } from '@/constants';
import type { MediaVideo } from '@/types';

interface VideosSectionProps {
  videos: MediaVideo[];
}

/**
 * VideosSection — Elegant responsive video grid with fullscreen modal playback.
 */
export function VideosSection({ videos }: VideosSectionProps) {
  const { activeVideo, videoRef, openVideo, closeVideo } = useVideoModal();

  const activeVideoObj = videos.find((v) => `/${v.path}` === activeVideo) ?? null;

  if (videos.length === 0) return null;

  return (
    <>
      <section
        id="videos"
        aria-label="Video gallery"
        className="py-24 lg:py-32 bg-portfolio-offwhite"
      >
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
          
          {/* Section Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={FADE_UP}
            className="text-center mb-16 lg:mb-20"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-portfolio-gold/50" />
              <span className="font-body text-[10px] tracking-[0.5em] uppercase text-portfolio-muted">
                Moving Images
              </span>
              <div className="h-px w-12 bg-portfolio-gold/50" />
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-portfolio-black font-medium mb-4">
              Videos
            </h2>
            <p className="font-body text-portfolio-muted text-sm lg:text-base max-w-md mx-auto">
              Stories told in motion — light, sound, and time woven together.
            </p>
          </motion.div>

          {/* Video Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={STAGGER_CHILDREN}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
          >
            {videos.map((video, index) => (
              <VideoCard
                key={video.filename}
                video={video}
                index={index}
                onPlay={() => openVideo(`/${video.path}`)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Fullscreen Modal */}
      <VideoModal
        video={activeVideoObj}
        videoRef={videoRef}
        onClose={closeVideo}
      />
    </>
  );
}

// ── Video Card ────────────────────────────────────────────────────────────────

interface VideoCardProps {
  video: MediaVideo;
  index: number;
  onPlay: () => void;
}

function VideoCard({ video, index, onPlay }: VideoCardProps) {
  const [hovered, setHovered] = useState(false);
  const src = `/${video.path}`;

  return (
    <motion.div
      variants={{
        hidden:  { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            delay: index * 0.1,
            ease: [0.25, 0.46, 0.45, 0.94],
          },
        },
      }}
      className="group relative cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onPlay}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onPlay()}
      aria-label={`Play video ${index + 1}`}
    >
      <div className="
        relative overflow-hidden rounded-sm
        shadow-[0_4px_20px_rgba(0,0,0,0.08)]
        group-hover:shadow-[0_8px_40px_rgba(0,0,0,0.15)]
        transition-shadow duration-500
      ">
        {/* Video thumbnail (first frame via video element) */}
        <div
          className="relative bg-portfolio-black overflow-hidden"
          style={{ aspectRatio: '16/9' }}
        >
          <video
            src={src}
            className="w-full h-full object-cover opacity-70 group-hover:opacity-80 transition-opacity duration-500 scale-100 group-hover:scale-[1.02] transition-transform duration-700"
            preload="metadata"
            muted
            onContextMenu={(e) => e.preventDefault()}
          />

          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: hovered ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
              className="
                w-14 h-14 rounded-full
                bg-white/10 backdrop-blur-sm border border-white/30
                flex items-center justify-center
                group-hover:bg-white/20 group-hover:border-white/50
                transition-colors duration-300
              "
            >
              <Play size={20} className="text-white ml-0.5" fill="white" />
            </motion.div>
          </div>

          {/* Bottom gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      </div>
    </motion.div>
  );
}
