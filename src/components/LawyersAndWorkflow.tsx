import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  FINAL_CTA_CONTENT,
  LAWYERS_CONTENT,
  WORKFLOW_CONTENT,
  buildWhatsAppUrl,
} from '../config/firmData';
import { EditorialReveal, GoldRule, ResilientImage } from './EditorialMotion';

export const LawyersSection: React.FC = () => {
  return (
    <section id="advogados" className="bg-[#161616] py-24 lg:py-32 border-b border-[#C9A24D]/15">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 space-y-16">
        <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl tabular-nums text-[#C9A24D]">
                {LAWYERS_CONTENT.sectionNumber}
              </span>
              <span className="h-px w-8 bg-[#C9A24D]/50" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#9E978B]">
                {LAWYERS_CONTENT.sectionLabel}
              </span>
            </div>
            <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-[#F2EFE8] leading-[1.15]">
              {LAWYERS_CONTENT.heading}
            </h2>
          </div>

          <div className="lg:col-span-8 lg:pl-10">
            <p className="text-sm md:text-base text-[#9E978B] leading-relaxed max-w-2xl">
              {LAWYERS_CONTENT.subtitle}
            </p>
          </div>
        </EditorialReveal>

        <GoldRule />

        {/* Apresentação lado a lado dos sócios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {LAWYERS_CONTENT.profiles.map((lawyer, index) => (
            <EditorialReveal
              key={lawyer.id}
              delay={index * 0.1}
              className={`flex flex-col space-y-6 ${index === 1 ? 'md:mt-10' : ''}`}
            >
              {/* Retrato colorido editorial do advogado */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#C9A24D]/25 bg-[#0B0B0B]">
                <ResilientImage
                  src={lawyer.photoUrl}
                  alt={lawyer.photoAlt}
                  fallbackTitle={lawyer.name}
                  fallbackSubtitle={lawyer.oab}
                  className="w-full h-full object-cover object-top contrast-[1.03] hover:scale-[1.02] transition-transform duration-500 ease-out"
                />
              </div>

              <div className="space-y-4 pt-2">
                {/* Metadados sem pílulas: texto limpo com separador tipográfico */}
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C9A24D]">
                  <span>{lawyer.role}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{lawyer.oab}</span>
                </div>

                <h3 className="font-serif text-3xl md:text-4xl text-[#F2EFE8] font-normal">
                  {lawyer.name}
                </h3>

                <div className="h-px w-12 bg-[#C9A24D]/50" aria-hidden="true" />

                <dl className="space-y-2.5 text-sm">
                  <div>
                    <dt className="inline text-[#9E978B]">Formação: </dt>
                    <dd className="inline text-[#F2EFE8]/85">{lawyer.education}</dd>
                  </div>
                  <div>
                    <dt className="inline text-[#9E978B]">Foco de atuação: </dt>
                    <dd className="inline text-[#F2EFE8]/85">{lawyer.focus}</dd>
                  </div>
                </dl>

                <p className="text-sm md:text-base text-[#F2EFE8]/75 leading-relaxed pt-1">
                  {lawyer.bio}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const WorkflowSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="como-trabalhamos" className="bg-[#0B0B0B] editorial-grain py-24 lg:py-32 border-b border-[#C9A24D]/15">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 space-y-16">
        <EditorialReveal className="max-w-2xl space-y-5">
          <div className="flex items-center gap-3">
            <span className="font-serif text-2xl tabular-nums text-[#C9A24D]">
              {WORKFLOW_CONTENT.sectionNumber}
            </span>
            <span className="h-px w-8 bg-[#C9A24D]/50" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#9E978B]">
              {WORKFLOW_CONTENT.sectionLabel}
            </span>
          </div>

          <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-[#F2EFE8] leading-[1.15]">
            {WORKFLOW_CONTENT.heading}
          </h2>
        </EditorialReveal>

        {/* Linha do tempo horizontal em 4 etapas */}
        <div className="relative pt-4">
          {/* Trilho dourado horizontal no desktop */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="hidden lg:block h-px w-full bg-[#C9A24D]/35 mb-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {WORKFLOW_CONTENT.steps.map((step, index) => (
              <EditorialReveal
                key={step.number}
                delay={index * 0.08}
                className="relative pt-6 lg:pt-0 border-t border-[#C9A24D]/25 lg:border-t-0 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl tabular-nums text-[#C9A24D]">
                    {step.number}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#9E978B]">
                    Etapa
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[#F2EFE8] font-normal">
                  {step.title}
                </h3>

                <p className="text-sm text-[#9E978B] leading-relaxed">
                  {step.description}
                </p>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const FinalCalloutSection: React.FC = () => {
  return (
    <section className="bg-[#161616] py-20 lg:py-28 border-b border-[#C9A24D]/15">
      <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center space-y-8">
        <EditorialReveal className="space-y-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A24D]">
            {FINAL_CTA_CONTENT.eyebrow}
          </p>

          <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-[3.1rem] text-[#F2EFE8] leading-[1.18]">
            {FINAL_CTA_CONTENT.statement}
          </h2>
        </EditorialReveal>

        <EditorialReveal delay={0.1}>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 text-xs uppercase tracking-[0.16em] font-medium text-[#0B0B0B] bg-[#C9A24D] hover:bg-[#E3C77A] transition-colors duration-200 whitespace-nowrap"
          >
            <span>{FINAL_CTA_CONTENT.buttonLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </EditorialReveal>
      </div>
    </section>
  );
};
