import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { SOCIAL_LINKS, SOCIAL_ICONS } from '@/constants';

/**
 * Footer — Minimal footer with copyright, socials, and back-to-top.
 */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-portfolio-black border-t border-white/5 py-8 px-6 lg:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Copyright */}
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-white/25 order-2 sm:order-1">
            © {new Date().getFullYear()} Through My Lens. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 order-1 sm:order-2">
            {SOCIAL_LINKS.map(({ platform, url, label }) => {
              const Icon = SOCIAL_ICONS[platform as keyof typeof SOCIAL_ICONS];
              return (
                <a
                  key={platform}
                  href={url}
                  target={url.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noreferrer"
                  aria-label={label}
                  className="
                    w-8 h-8 flex items-center justify-center
                    text-white/30 hover:text-portfolio-gold
                    transition-colors duration-300
                  "
                >
                  <Icon size={14} />
                </a>
              );
            })}
          </div>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            id="back-to-top"
            aria-label="Back to top"
            className="
              order-3 flex items-center gap-2
              font-body text-[10px] tracking-[0.3em] uppercase text-white/25
              hover:text-portfolio-gold transition-colors duration-300 group
            "
          >
            <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
