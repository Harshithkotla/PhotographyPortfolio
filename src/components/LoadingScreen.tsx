import { motion } from 'framer-motion';

/**
 * LoadingScreen — Premium full-screen loading animation.
 * Shown while media.json is being fetched.
 */
export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[200] bg-portfolio-black flex flex-col items-center justify-center gap-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-4"
      >
        <p className="font-display text-2xl text-white/90 italic">Through My Lens</p>
        <p className="font-body text-[10px] tracking-[0.5em] uppercase text-white/30">
          Photography Portfolio
        </p>
      </motion.div>

      {/* Loading bar */}
      <div className="w-48 h-px bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-portfolio-gold/60"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{
            repeat: Infinity,
            duration: 1.4,
            ease: 'easeInOut',
          }}
        />
      </div>
    </motion.div>
  );
}
