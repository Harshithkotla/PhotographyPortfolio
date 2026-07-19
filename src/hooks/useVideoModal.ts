import { useState, useRef, useCallback, RefObject } from 'react';

interface UseVideoModalReturn {
  activeVideo: string | null;
  videoRef: RefObject<HTMLVideoElement>;
  openVideo: (path: string) => void;
  closeVideo: () => void;
}

/**
 * useVideoModal — Manages state for the fullscreen video modal.
 * Handles open/close and pauses video on close.
 */
export function useVideoModal(): UseVideoModalReturn {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openVideo = useCallback((path: string) => {
    setActiveVideo(path);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeVideo = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setActiveVideo(null);
    document.body.style.overflow = '';
  }, []);

  return { activeVideo, videoRef, openVideo, closeVideo };
}
