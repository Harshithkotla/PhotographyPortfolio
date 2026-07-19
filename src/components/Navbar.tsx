import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useScrolled } from '@/hooks/useScrolled';
import { NAV_ITEMS } from '@/constants';

/**
 * Navbar — Transparent on hero, solid white after scroll.
 * Includes hamburger menu for mobile.
 */
export function Navbar() {
  const scrolled = useScrolled(60);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-500 ease-luxury
          ${scrolled
            ? 'bg-portfolio-white/95 backdrop-blur-sm border-b border-portfolio-border shadow-sm'
            : 'bg-transparent'
          }
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
          
          {/* Logo / Wordmark */}
          <button
            onClick={() => handleNavClick('#home')}
            className="group flex flex-col items-start gap-0"
            aria-label="Go to top"
          >
            <span className={`
              font-display text-base lg:text-lg tracking-widest uppercase
              transition-colors duration-500
              ${scrolled ? 'text-portfolio-black' : 'text-white'}
            `}>
              Through
            </span>
            <span className={`
              font-body text-[9px] lg:text-[10px] tracking-[0.35em] uppercase
              transition-colors duration-500 -mt-1
              ${scrolled ? 'text-portfolio-muted' : 'text-white/70'}
            `}>
              My Lens
            </span>
          </button>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  id={item.id}
                  onClick={() => handleNavClick(item.href)}
                  className={`
                    relative font-body text-[11px] tracking-[0.2em] uppercase font-medium
                    transition-colors duration-300 group
                    ${scrolled ? 'text-portfolio-black' : 'text-white/90'}
                    hover:text-portfolio-gold
                  `}
                >
                  {item.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-portfolio-gold transition-all duration-300 group-hover:w-full" />
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile Hamburger */}
          <button
            className={`
              md:hidden p-2 transition-colors duration-300
              ${scrolled ? 'text-portfolio-black' : 'text-white'}
            `}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-portfolio-black/98 backdrop-blur-md flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.1 }}
                >
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="font-display text-3xl text-white/90 hover:text-portfolio-gold transition-colors duration-300"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
