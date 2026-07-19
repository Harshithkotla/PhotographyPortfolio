import { motion } from 'framer-motion';
import { FADE_UP, SOCIAL_LINKS, SOCIAL_ICONS } from '@/constants';

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="py-24 lg:py-36 bg-portfolio-black overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={FADE_UP}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-portfolio-gold/40" />
            <span className="font-body text-[10px] tracking-[0.5em] uppercase text-white/40">
              Get in Touch
            </span>
            <div className="h-px w-12 bg-portfolio-gold/40" />
          </div>

          <h2 className="font-display text-5xl text-white mb-4">
            Contact
          </h2>

          <p className="font-body text-white/50 max-w-xl mx-auto">
            Feel free to reach out through any of my social platforms.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2">

              {SOCIAL_LINKS.map(({ platform, url, label }) => {
                const Icon =
                  SOCIAL_ICONS[platform as keyof typeof SOCIAL_ICONS];

                return (
                  <a
                    key={platform}
                    href={url}
                    target={url.startsWith("mailto") ? "_self" : "_blank"}
                    rel="noreferrer"
                    aria-label={label}
                    className="flex items-center gap-4 py-4 border-b border-white/10 hover:border-portfolio-gold/40 transition"
                  >
                    <Icon className="text-portfolio-gold" size={18} />

                    <div>
                      <p className="text-white">
                        {platform}
                      </p>

                      <p className="text-white/40 text-sm">
                        {url.replace("mailto:", "").replace("https://", "")}
                      </p>
                    </div>
                  </a>
                );
              })}

            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <div className="text-center">

              <h3 className="font-display text-3xl text-white mb-5">
                Let's Create Together
              </h3>

              <p className="text-white/50 mb-8">
                Available for collaborations,
                portraits, travel and commercial projects.
              </p>

              <a
                href="mailto:YOUR_EMAIL@gmail.com"
                className="px-8 py-4 border border-portfolio-gold hover:bg-portfolio-gold hover:text-black transition"
              >
                Email Me
              </a>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}