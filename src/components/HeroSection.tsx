import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { FIRM_INFO, HERO_CONTENT, buildWhatsAppUrl } from '../config/firmData';

export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative bg-[#0B0B0B] editorial-grain min-h-[88vh] flex items-center pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl w-full px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Coluna editorial principal */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-[#C9A24D]"
            >
              <span className="inline-block w-8 h-px bg-[#C9A24D]" aria-hidden="true" />
              <span>{HERO_CONTENT.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-normal text-[#F2EFE8] text-[clamp(2.5rem,4.8vw,4.35rem)] leading-[1.08] tracking-[-0.015em]"
            >
              {HERO_CONTENT.headline}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base md:text-lg text-[#F2EFE8]/78 leading-relaxed"
            >
              {HERO_CONTENT.subtitle}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pt-2 flex flex-wrap items-center gap-6"
            >
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium text-[#0B0B0B] bg-[#C9A24D] hover:bg-[#E3C77A] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#escritorio"
                className="group inline-flex items-center gap-2 py-2.5 text-xs uppercase tracking-[0.16em] text-[#F2EFE8]/85 hover:text-[#E3C77A] border-b border-[#C9A24D]/45 hover:border-[#E3C77A] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowDownRight
                  className="w-4 h-4 text-[#C9A24D] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform duration-200"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Retrato editorial dos sócios emoldurado por linhas douradas finas */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.figure
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[390px]"
            >
              {/* Moldura geométrica deslocada em linha fina dourada */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 w-full h-full border border-[#C9A24D]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-3 w-28 h-28 border-b border-l border-[#C9A24D]/55"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#C9A24D]/30 bg-[#141414]">
                {!imgError ? (
                  <>
                    <img
                      src={HERO_CONTENT.portraitUrl}
                      alt={HERO_CONTENT.portraitAlt}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-[50%_54%] saturate-[0.9] contrast-[1.06] brightness-[0.95]"
                    />
                    {/* Tratamento atmosférico escuro: suaviza parede superior e piso inferior */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/70 via-transparent to-[#0B0B0B]/90"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 shadow-[inset_0_0_56px_rgba(11,11,11,0.75)]"
                    />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-serif text-2xl text-[#F2EFE8]">
                      {FIRM_INFO.brandName}
                    </span>
                    <span className="mt-2 text-xs uppercase tracking-[0.18em] text-[#C9A24D]">
                      {FIRM_INFO.tagline}
                    </span>
                  </div>
                )}

                {/* Legenda editorial integrada ao rodapé da moldura */}
                <figcaption className="absolute bottom-4 inset-x-5 flex items-center justify-between gap-3 border-t border-[#C9A24D]/30 pt-3">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#F2EFE8]/90">
                    {HERO_CONTENT.portraitCaption}
                  </span>
                </figcaption>
              </div>
            </motion.figure>
          </div>
        </div>
      </div>

      {/* Divisor inferior sutil */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-[#C9A24D]/20" aria-hidden="true" />
    </section>
  );
};
