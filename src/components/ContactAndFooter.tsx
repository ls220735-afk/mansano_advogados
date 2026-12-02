import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { FIRM_INFO, PRACTICE_AREAS, buildWhatsAppUrl } from '../config/firmData';
import { EditorialReveal, GoldRule } from './EditorialMotion';

interface FormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

interface ContactSectionProps {
  onOpenPrivacy: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenPrivacy }) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    subject: PRACTICE_AREAS[0]?.title ?? 'Atendimento Geral',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Informe um endereço de e-mail válido.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Descreva brevemente sua dúvida (mínimo de 10 caracteres).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleOpenWhatsAppWithForm = () => {
    const composed = `Olá, meu nome é ${form.name || 'Visitante'}. Assunto: ${form.subject}. ${
      form.message ? `Mensagem: ${form.message}` : ''
    }${form.phone ? ` (Contato: ${form.phone})` : ''}`;
    window.open(buildWhatsAppUrl(composed), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="bg-[#0B0B0B] editorial-grain py-24 lg:py-32 border-b border-[#C9A24D]/15">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 space-y-16">
        <EditorialReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-3 flex items-center gap-3">
            <span className="font-serif text-2xl tabular-nums text-[#C9A24D]">05</span>
            <span className="h-px w-8 bg-[#C9A24D]/50" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#9E978B]">
              Contato
            </span>
          </div>
          <div className="lg:col-span-9">
            <h2 className="font-serif font-normal text-3xl md:text-4xl lg:text-5xl text-[#F2EFE8] leading-[1.15]">
              Atendimento em Marília/SP e canais diretos.
            </h2>
          </div>
        </EditorialReveal>

        <GoldRule />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Formulário editorial de contato */}
          <EditorialReveal className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <h3 className="font-serif text-2xl md:text-3xl text-[#F2EFE8] font-normal">
                Envie sua mensagem
              </h3>
              <p className="text-sm text-[#9E978B]">
                Preencha os campos abaixo para solicitar retorno ou iniciar diretamente pelo WhatsApp.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                className="border border-[#C9A24D]/45 bg-[#161616] p-8 space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A24D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl text-[#F2EFE8]">
                      Solicitação registrada
                    </h4>
                    <p className="text-sm text-[#F2EFE8]/80 leading-relaxed">
                      Obrigado, {form.name}. Se desejar atendimento imediato com os dados preenchidos, você pode encaminhar esta mensagem diretamente ao WhatsApp do escritório.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={handleOpenWhatsAppWithForm}
                    className="inline-flex items-center gap-2.5 px-6 py-3 text-xs uppercase tracking-[0.14em] font-medium text-[#0B0B0B] bg-[#C9A24D] hover:bg-[#E3C77A] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Enviar pelo WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({
                        name: '',
                        phone: '',
                        email: '',
                        subject: PRACTICE_AREAS[0]?.title ?? 'Atendimento Geral',
                        message: '',
                      });
                    }}
                    className="px-4 py-3 text-xs uppercase tracking-[0.14em] text-[#9E978B] hover:text-[#F2EFE8] transition-colors"
                  >
                    Nova mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.14em] text-[#9E978B]">
                    Nome completo
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Seu nome completo"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full bg-[#161616] border border-[#F2EFE8]/15 focus:border-[#C9A24D] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#9E978B]/50 transition-colors outline-none"
                  />
                  {errors.name && (
                    <p className="flex items-center gap-1.5 text-xs text-[#E3C77A]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-phone" className="block text-xs uppercase tracking-[0.14em] text-[#9E978B]">
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="(14) 99999-9999"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full bg-[#161616] border border-[#F2EFE8]/15 focus:border-[#C9A24D] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#9E978B]/50 transition-colors outline-none"
                    />
                    {errors.phone && (
                      <p className="flex items-center gap-1.5 text-xs text-[#E3C77A]" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="block text-xs uppercase tracking-[0.14em] text-[#9E978B]">
                      E-mail
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="voce@exemplo.com.br"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full bg-[#161616] border border-[#F2EFE8]/15 focus:border-[#C9A24D] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#9E978B]/50 transition-colors outline-none"
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1.5 text-xs text-[#E3C77A]" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-subject" className="block text-xs uppercase tracking-[0.14em] text-[#9E978B]">
                    Assunto
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-[#161616] border border-[#F2EFE8]/15 focus:border-[#C9A24D] px-4 py-3 text-sm text-[#F2EFE8] transition-colors outline-none"
                  >
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area.number} value={area.title}>
                        {area.title}
                      </option>
                    ))}
                    <option value="Outro assunto jurídico">Outro assunto jurídico</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block text-xs uppercase tracking-[0.14em] text-[#9E978B]">
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Descreva resumidamente sua necessidade para orientarmos o atendimento."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full bg-[#161616] border border-[#F2EFE8]/15 focus:border-[#C9A24D] px-4 py-3 text-sm text-[#F2EFE8] placeholder:text-[#9E978B]/50 transition-colors outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="flex items-center gap-1.5 text-xs text-[#E3C77A]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <p className="text-xs text-[#9E978B] leading-relaxed">
                  Ao enviar este formulário, você concorda com o tratamento dos seus dados para retorno de contato conforme nossa{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-[#C9A24D] hover:text-[#E3C77A] underline underline-offset-4"
                  >
                    Política de Privacidade (LGPD)
                  </button>
                  .
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-medium text-[#0B0B0B] bg-[#C9A24D] hover:bg-[#E3C77A] transition-colors whitespace-nowrap"
                  >
                    Enviar mensagem
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 text-xs uppercase tracking-[0.16em] text-[#E3C77A] border border-[#C9A24D]/60 hover:border-[#E3C77A] hover:bg-[#C9A24D]/10 transition-colors whitespace-nowrap"
                  >
                    Atendimento via WhatsApp
                  </a>
                </div>
              </form>
            )}
          </EditorialReveal>

          {/* Informações institucionais e mapa incorporado em tons escuros */}
          <EditorialReveal delay={0.1} className="lg:col-span-6 space-y-8">
            <div className="bg-[#161616] border border-[#C9A24D]/20 p-7 md:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#C9A24D]">
                    Endereço em Marília/SP
                  </span>
                  <p className="font-serif text-2xl text-[#F2EFE8]">
                    {FIRM_INFO.address.street}
                  </p>
                  <p className="text-sm text-[#9E978B]">
                    {FIRM_INFO.address.complement} · {FIRM_INFO.address.cityState} · {FIRM_INFO.address.cep}
                  </p>
                </div>

                <a
                  href={FIRM_INFO.address.googleMapsDirectionsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#E3C77A] border border-[#C9A24D]/55 hover:border-[#E3C77A] hover:bg-[#C9A24D]/10 transition-colors whitespace-nowrap shrink-0 self-start"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Traçar rota</span>
                </a>
              </div>

              <div className="h-px bg-[#F2EFE8]/10" aria-hidden="true" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9E978B]">
                    <Phone className="w-3.5 h-3.5 text-[#C9A24D]" aria-hidden="true" />
                    <span>WhatsApp do Escritório</span>
                  </div>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-medium text-[#E3C77A] hover:text-[#F2EFE8] transition-colors tabular-nums"
                  >
                    <span>{FIRM_INFO.phoneDisplay}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C9A24D]" aria-hidden="true" />
                  </a>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9E978B]">
                    <Instagram className="w-3.5 h-3.5 text-[#C9A24D]" aria-hidden="true" />
                    <span>Instagram</span>
                  </div>
                  <a
                    href={FIRM_INFO.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F2EFE8] hover:text-[#E3C77A] transition-colors"
                  >
                    <span>{FIRM_INFO.instagram.handle}</span>
                    <ExternalLink className="w-3 h-3 text-[#C9A24D]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9E978B]">
                  <Clock className="w-3.5 h-3.5 text-[#C9A24D]" aria-hidden="true" />
                  <span>Horário de Atendimento</span>
                </div>
                <p className="text-[#F2EFE8]">
                  {FIRM_INFO.hours.weekdays} · {FIRM_INFO.hours.schedule}
                </p>
                <p className="text-xs text-[#9E978B]">{FIRM_INFO.hours.note}</p>
              </div>
            </div>

            {/* Mapa incorporado do Google Maps em tons escuros */}
            <div className="space-y-3">
              <div className="relative h-72 md:h-80 w-full overflow-hidden border border-[#C9A24D]/30 bg-[#161616]">
                <iframe
                  title="Localização do escritório Mansano Advogados no Google Maps em Marília/SP"
                  src={FIRM_INFO.address.googleMapsEmbedUrl}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 dark-map-frame"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#9E978B]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A24D]" aria-hidden="true" />
                  <span>{FIRM_INFO.address.fullInline}</span>
                </span>
                <a
                  href={FIRM_INFO.address.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#C9A24D] hover:text-[#E3C77A] whitespace-nowrap shrink-0"
                >
                  <span>Abrir no Google Maps</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};

interface FooterProps {
  onOpenPrivacy: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy }) => {
  return (
    <footer className="bg-[#0B0B0B] py-16 border-t border-[#C9A24D]/20">
      <div className="mx-auto max-w-6xl px-6 lg:px-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-full overflow-hidden border border-[#C9A24D]/45 bg-[#0B0B0B] shrink-0">
                <img
                  src={FIRM_INFO.logoUrl}
                  alt="Logotipo Mansano Advogados"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.24]"
                />
              </span>
              <div>
                <p className="font-serif text-xl tracking-[0.16em] text-[#F2EFE8] uppercase">
                  {FIRM_INFO.brandName}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#C9A24D]">
                  {FIRM_INFO.oabSocietyNotice}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#9E978B] max-w-sm leading-relaxed">
              {FIRM_INFO.address.fullInline}. Atendimento jurídico pautado pela ética profissional e pelo sigilo.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#9E978B]">Navegação</p>
            <ul className="space-y-2 text-sm text-[#F2EFE8]/80">
              <li>
                <a href="#escritorio" className="hover:text-[#E3C77A] transition-colors">
                  O Escritório
                </a>
              </li>
              <li>
                <a href="#atuacao" className="hover:text-[#E3C77A] transition-colors">
                  Áreas de Atuação
                </a>
              </li>
              <li>
                <a href="#advogados" className="hover:text-[#E3C77A] transition-colors">
                  Os Advogados
                </a>
              </li>
              <li>
                <a href="#como-trabalhamos" className="hover:text-[#E3C77A] transition-colors">
                  Como Trabalhamos
                </a>
              </li>
              <li>
                <a href="#contato" className="hover:text-[#E3C77A] transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#9E978B]">Canais</p>
            <ul className="space-y-2 text-sm text-[#F2EFE8]/80">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E3C77A] transition-colors"
                >
                  WhatsApp · {FIRM_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={FIRM_INFO.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E3C77A] transition-colors"
                >
                  Instagram · {FIRM_INFO.instagram.handle}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-left hover:text-[#E3C77A] transition-colors underline underline-offset-4 decoration-[#C9A24D]/40"
                >
                  Política de Privacidade (LGPD)
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#F2EFE8]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9E978B]">
          <p>
            © {FIRM_INFO.copyrightYear} {FIRM_INFO.brandName}. Todos os direitos reservados.
          </p>
          <p>
            Conteúdo meramente informativo, em conformidade com o Provimento nº 205/2021 do Conselho Federal da OAB.
          </p>
        </div>
      </div>
    </footer>
  );
};
