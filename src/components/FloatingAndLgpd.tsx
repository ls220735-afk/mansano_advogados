import React, { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { FIRM_INFO, buildWhatsAppUrl } from '../config/firmData';

const COOKIE_CONSENT_KEY = 'mansano_advogados_lgpd_consent_v1';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieConsentBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    } catch {
      // Ignora erro caso armazenamento local esteja restrito
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Aviso de privacidade e cookies"
      className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-md z-40 bg-[#161616]/95 backdrop-blur-md border border-[#C9A24D]/35 px-5 py-4 shadow-xl"
    >
      <div className="flex flex-col gap-3">
        <p className="text-xs text-[#F2EFE8]/85 leading-relaxed">
          Utilizamos cookies essenciais para assegurar o funcionamento deste site, em conformidade com a LGPD (Lei nº 13.709/2018).
        </p>
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-xs text-[#C9A24D] hover:text-[#E3C77A] underline underline-offset-4 whitespace-nowrap"
          >
            Política de Privacidade
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="px-4 py-1.5 text-xs uppercase tracking-[0.14em] font-medium text-[#0B0B0B] bg-[#C9A24D] hover:bg-[#E3C77A] transition-colors whitespace-nowrap"
          >
            Aceitar
          </button>
        </div>
      </div>
    </aside>
  );
};

export const FloatingWhatsAppButton: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Iniciar atendimento pelo WhatsApp ${FIRM_INFO.phoneDisplay}`}
      title={`WhatsApp: ${FIRM_INFO.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-40 w-12 h-12 flex items-center justify-center rounded-full bg-[#161616]/95 border border-[#C9A24D]/75 text-[#E3C77A] hover:bg-[#C9A24D] hover:text-[#0B0B0B] shadow-lg transition-colors duration-200"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
    </a>
  );
};

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
    >
      <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#161616] border border-[#C9A24D]/35 p-6 sm:p-10 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#F2EFE8]/12 pb-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.18em] text-[#C9A24D]">
              Conformidade LGPD
            </p>
            <h2 id="privacy-policy-title" className="font-serif text-2xl sm:text-3xl text-[#F2EFE8]">
              Política de Privacidade
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Política de Privacidade"
            className="w-10 h-10 flex items-center justify-center border border-[#F2EFE8]/15 text-[#F2EFE8] hover:text-[#E3C77A] hover:border-[#C9A24D]/50 transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-[#F2EFE8]/82 leading-relaxed">
          <p>
            O escritório <strong>{FIRM_INFO.brandName}</strong>, localizado em {FIRM_INFO.address.fullInline}, preza pela transparência e pela proteção dos dados pessoais tratados neste canal institucional, em observância à Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018).
          </p>

          <div className="space-y-1.5">
            <h3 className="font-serif text-lg text-[#E3C77A]">1. Finalidade da coleta</h3>
            <p>
              As informações fornecidas voluntariamente por meio do formulário de contato (nome, telefone, e-mail, assunto e mensagem) são utilizadas exclusivamente para responder à sua solicitação de atendimento jurídico e agendamento de consulta.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-serif text-lg text-[#E3C77A]">2. Sigilo e compartilhamento</h3>
            <p>
              Os dados enviados são tratados sob rigoroso sigilo profissional e não são comercializados ou compartilhados com terceiros alheios à prestação do atendimento solicitado, salvo obrigação legal ou regulatória.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-serif text-lg text-[#E3C77A]">3. Cookies</h3>
            <p>
              Este site utiliza apenas registro local essencial para armazenar sua preferência quanto ao aviso de privacidade, bem como incorporação de mapa informativo para localização do endereço físico em Marília/SP.
            </p>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-serif text-lg text-[#E3C77A]">4. Direitos do titular</h3>
            <p>
              A qualquer momento, o titular pode solicitar confirmação de tratamento, acesso, correção ou eliminação de seus dados pessoais pelos canais oficiais do escritório ({FIRM_INFO.phoneDisplay}).
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#F2EFE8]/12 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 text-xs uppercase tracking-[0.14em] font-medium text-[#0B0B0B] bg-[#C9A24D] hover:bg-[#E3C77A] transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
