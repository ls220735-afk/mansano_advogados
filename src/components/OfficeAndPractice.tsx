import React, { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import {
  OFFICE_CONTENT,
  PRACTICE_AREAS,
  buildWhatsAppUrl,
} from '../config/firmData';
import {
  AnimatedCounter,
  EditorialReveal,
  GoldRule,
  ResilientImage,
} from './EditorialMotion';

export const OfficeSection: React.FC = () => {
  return (
    <section id="escritorio" className="bg-[#161616] py-24 lg:py-32 border-b border-[#C9A24D]/15">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 space-y-20">
        {/* Cabeçalho da seção */}
        <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-3 flex items-center gap-3">
            <span className="font-serif text-2xl tabular-nums text-[#C9A24D]">
              {OFFICE_CONTENT.sectionNumber}
            </span>
            <span className="h-px w-8 bg-[#C9A24D]/50" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#9E978B]">
              {OFFICE_CONTENT.sectionLabel}
            </span>
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-[#F2EFE8] leading-[1.15]">
              {OFFICE_CONTENT.heading}
            </h2>
          </div>
        </EditorialReveal>

        <GoldRule />

        {/* Grade assimétrica: narrativa + foto arquitetônica */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          <EditorialReveal className="lg:col-span-6 flex flex-col justify-between space-y-10">
            <div className="space-y-6 text-[#F2EFE8]/82 text-base md:text-[17px] leading-relaxed">
              {OFFICE_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Citação editorial com fios dourados superior e inferior (sem barra lateral) */}
            <blockquote className="py-7 border-y border-[#C9A24D]/30">
              <p className="font-serif italic text-xl md:text-2xl text-[#E3C77A] leading-relaxed">
                “{OFFICE_CONTENT.quote}”
              </p>
            </blockquote>
          </EditorialReveal>

          <EditorialReveal delay={0.1} className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[280px] overflow-hidden border border-[#C9A24D]/20 bg-[#0B0B0B]">
              <ResilientImage
                src={OFFICE_CONTENT.photoUrl}
                alt={OFFICE_CONTENT.photoAlt}
                fallbackTitle="MANSANO ADVOGADOS"
                fallbackSubtitle="Marília · São Paulo"
                className="w-full h-full object-cover object-center lg:min-h-[380px]"
              />
            </div>
            <p className="mt-3 text-xs text-[#9E978B] tracking-wide">
              {OFFICE_CONTENT.photoCaption}
            </p>
          </EditorialReveal>
        </div>

        {/* Números editáveis com animação */}
        <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 border-t border-[#C9A24D]/25">
          {OFFICE_CONTENT.metrics.map((metric, index) => (
            <EditorialReveal key={metric.id} delay={index * 0.08} className="pt-8 space-y-2">
              <div className="font-serif text-4xl md:text-5xl text-[#C9A24D] font-normal">
                <AnimatedCounter
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <h3 className="font-sans text-sm uppercase tracking-[0.14em] text-[#F2EFE8] font-medium">
                {metric.label}
              </h3>
              <p className="text-sm text-[#9E978B] leading-relaxed max-w-xs">
                {metric.detail}
              </p>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export const PracticeAreasSection: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<string | null>(PRACTICE_AREAS[0]?.number ?? null);

  const toggleArea = (num: string) => {
    setExpandedIndex((prev) => (prev === num ? null : num));
  };

  return (
    <section id="atuacao" className="bg-[#0B0B0B] editorial-grain py-24 lg:py-32 border-b border-[#C9A24D]/15">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Coluna esquerda fixa em telas maiores */}
          <EditorialReveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-6">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl tabular-nums text-[#C9A24D]">02</span>
              <span className="h-px w-8 bg-[#C9A24D]/50" aria-hidden="true" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#9E978B]">
                Atuação Jurídica
              </span>
            </div>

            <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-[2.75rem] text-[#F2EFE8] leading-[1.15]">
              Áreas de Atuação
            </h2>

            <p className="text-sm md:text-base text-[#9E978B] leading-relaxed">
              Atuação multidisciplinar estruturada para atender pessoas físicas, famílias e empresas em Marília e região com orientação técnica objetiva.
            </p>

            <GoldRule className="max-w-[160px]" />
          </EditorialReveal>

          {/* Lista editorial numerada (sem cards repetitivos) */}
          <div className="lg:col-span-8 border-t border-[#F2EFE8]/12">
            {PRACTICE_AREAS.map((area, idx) => {
              const isExpanded = expandedIndex === area.number;
              return (
                <EditorialReveal key={area.number} delay={idx * 0.04}>
                  <article className="group relative border-b border-[#F2EFE8]/12">
                    {/* Linha dourada revelada no hover ou estado ativo */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-0 left-0 h-px w-full bg-[#C9A24D] transition-transform duration-300 origin-left ${
                        isExpanded
                          ? 'scale-x-100'
                          : 'scale-x-0 group-hover:scale-x-100 group-focus-within:scale-x-100'
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => toggleArea(area.number)}
                      aria-expanded={isExpanded}
                      className="w-full text-left py-7 md:py-8 flex items-start gap-6 md:gap-8 focus:outline-none"
                    >
                      <span className="font-serif text-xl md:text-2xl tabular-nums text-[#C9A24D] pt-0.5 shrink-0">
                        {area.number}
                      </span>

                      <div className="flex-1 min-w-0 space-y-2.5">
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="font-serif text-2xl md:text-3xl text-[#F2EFE8] group-hover:text-[#E3C77A] transition-colors duration-200">
                            {area.title}
                          </h3>
                          <ChevronDown
                            className={`w-5 h-5 text-[#C9A24D] shrink-0 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </div>

                        <p className="text-sm md:text-base text-[#F2EFE8]/72 leading-relaxed max-w-2xl">
                          {area.summary}
                        </p>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="pl-11 md:pl-14 pb-8 space-y-5">
                        <ul className="space-y-2 text-sm text-[#9E978B]">
                          {area.topics.map((topic) => (
                            <li key={topic} className="flex items-baseline gap-3">
                              <span
                                className="inline-block w-3 h-px bg-[#C9A24D]/70 shrink-0 translate-y-[-3px]"
                                aria-hidden="true"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>

                        <div>
                          <a
                            href={buildWhatsAppUrl(
                              `Olá, gostaria de agendar orientação jurídica sobre ${area.title}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C9A24D] hover:text-[#E3C77A] transition-colors"
                          >
                            <span>Consultar sobre {area.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    )}
                  </article>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
