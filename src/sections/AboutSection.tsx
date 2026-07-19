import { motion } from 'framer-motion';
import { Camera, Eye, Heart, Award } from 'lucide-react';
import { FADE_UP, STAGGER_CHILDREN } from '@/constants';

/**
 * AboutSection — Elegant biography, photography journey, and competition statement.
 */
export function AboutSection() {
  const stats = [
    { icon: Camera, value: '7+', label: 'Years Behind the Lens' },
    { icon: Eye, value: '100+', label: 'Photographs Captured' },
    { icon: Heart, value: '∞', label: 'Stories to Tell' },
    { icon: Award, value: '2026', label: 'Content Updated Year' },
  ];

  return (
    <section
      id="about"
      aria-label="About the photographer"
      className="py-24 lg:py-36 bg-portfolio-white overflow-hidden"
    >
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">

        {/* Section ornament */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={FADE_UP}
          className="flex items-center justify-center gap-4 mb-20"
        >
          <div className="h-px w-12 bg-portfolio-gold/50" />
          <span className="font-body text-[10px] tracking-[0.5em] uppercase text-portfolio-muted">
            The Artist
          </span>
          <div className="h-px w-12 bg-portfolio-gold/50" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left — Portrait & Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-10"
          >
            {/* Portrait placeholder */}
            <div className="relative">
              <div className="
                aspect-[3/4] max-w-sm mx-auto lg:mx-0
                bg-gradient-to-br from-portfolio-offwhite to-portfolio-border
                rounded-sm overflow-hidden
                shadow-[0_20px_60px_rgba(0,0,0,0.1)]
              ">
                {/* Elegant abstract portrait placeholder */}
                <img
                  src="/images/me.jpeg"
                  alt="Photographer"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Subtle corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-portfolio-gold/30" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-portfolio-gold/30" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-portfolio-gold/30" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-portfolio-gold/30" />
              </div>

              {/* Gold accent line */}
              <div className="absolute -bottom-4 left-0 w-1/2 h-px bg-gradient-to-r from-portfolio-gold/60 to-transparent" />
            </div>

            {/* Stats */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={STAGGER_CHILDREN}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map(({ icon: Icon, value, label }) => (
                <motion.div
                  key={label}
                  variants={FADE_UP}
                  className="flex flex-col gap-2 p-4 border border-portfolio-border hover:border-portfolio-gold/30 transition-colors duration-300"
                >
                  <Icon size={16} className="text-portfolio-gold/70" />
                  <span className="font-display text-2xl text-portfolio-black">{value}</span>
                  <span className="font-body text-[10px] tracking-[0.2em] uppercase text-portfolio-muted leading-tight">
                    {label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Biography */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-10"
          >
            {/* Name & Title */}
            <div>
              <h2 className="font-display text-4xl sm:text-5xl text-portfolio-black font-medium mb-3">
                The Photographer
              </h2>
              <p className="font-body text-portfolio-gold text-sm tracking-[0.3em] uppercase">
                Visual Storyteller
              </p>
            </div>

            {/* Bio paragraphs */}
            <div className="space-y-6 font-body text-portfolio-muted leading-relaxed text-[15px]">
              <p>
                Photography, for me, is not about capturing what exists — it is about revealing
                what is hidden in plain sight. Every scene carries a secret: a quality of light,
                a fleeting expression, a geometry that only appears for a fraction of a second
                before the world rearranges itself.
              </p>

              <p>
                My journey began with curiosity — a need to slow down and truly <em>see</em>
                the world rather than simply pass through it. The camera became my instrument
                of observation, teaching me patience, presence, and the art of waiting for
                the decisive moment.
              </p>

              <p>
                I am drawn to the interplay between light and shadow, to the quiet dignity
                of ordinary subjects, and to the stories embedded in landscapes, people,
                and the spaces in between. My work seeks beauty not in the spectacular,
                but in the profound simplicity of everyday life.
              </p>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px w-8 bg-portfolio-gold/40" />
              <div className="h-px flex-1 bg-portfolio-border" />
            </div>

            {/* Philosophy */}
            <div>
              <h3 className="font-display text-xl text-portfolio-black mb-4 italic">
                Photography Philosophy
              </h3>
              <blockquote className="
                border-l-2 border-portfolio-gold/40 pl-6
                font-display text-lg italic text-portfolio-black/70 leading-relaxed
              ">
                "Light is the language. Patience is the grammar.
                The decisive moment is the sentence."
              </blockquote>
            </div>

            {/* Competition Statement */}
            <div className="bg-portfolio-offwhite p-6 rounded-sm border border-portfolio-border">
              <h3 className="font-body text-[10px] tracking-[0.4em] uppercase text-portfolio-muted mb-3">
                My Statement
              </h3>
              <p className="font-body text-portfolio-black/80 text-sm leading-relaxed">
                This portfolio represents my most personal and intentional work —
                photographs made not for an audience, but in the quiet dialogue between
                myself and the world I inhabit. I submit this collection as a sincere
                expression of my vision, my craft, and my ongoing commitment to the
                art of seeing.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
