import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FIRM_INFO, buildWhatsAppUrl } from '../config/firmData';

const NAV_LINKS = [
  { href: '#escritorio', label: 'O Escritório', index: '01' },
  { href: '#atuacao', label: 'Atuação', index: '02' },
  { href: '#advogados', label: 'Advogados', index: '03' },
  { href: '#contato', label: 'Contato', index: '05' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0B0B0B]/88 backdrop-blur-md border-b border-[#C9A24D]/20'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zona 1: Logotipo oficial e tipografia em linha única */}
          <a
            href="#inicio"
            className="flex items-center gap-3 font-serif text-lg md:text-xl tracking-[0.16em] text-[#F2EFE8] hover:text-[#E3C77A] transition-colors duration-200 whitespace-nowrap shrink-0 uppercase"
          >
            <span className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border border-[#C9A24D]/45 bg-[#0B0B0B] shrink-0">
              <img
                src={FIRM_INFO.logoUrl}
                alt="Logotipo Mansano Advogados"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.24]"
              />
            </span>
            <span>{FIRM_INFO.brandName}</span>
          </a>

          {/* Zona 2: Links de navegação desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-sm text-[#F2EFE8]/85"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#E3C77A] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-[#C9A24D] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zona 3: Ação principal + gatilho mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#E3C77A] border border-[#C9A24D]/75 hover:border-[#E3C77A] hover:bg-[#C9A24D]/10 transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Fale Conosco
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F2EFE8] hover:text-[#E3C77A] border border-[#C9A24D]/35 transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu em tela cheia no mobile */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu principal"
          className="fixed inset-0 z-50 bg-[#0B0B0B] editorial-grain flex flex-col justify-between px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between h-12 border-b border-[#C9A24D]/20 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full overflow-hidden border border-[#C9A24D]/45 bg-[#0B0B0B] shrink-0">
                <img
                  src={FIRM_INFO.logoUrl}
                  alt="Logotipo Mansano Advogados"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.24]"
                />
              </span>
              <span className="font-serif text-lg tracking-[0.16em] text-[#F2EFE8] uppercase whitespace-nowrap">
                {FIRM_INFO.brandName}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#F2EFE8] hover:text-[#E3C77A] border border-[#C9A24D]/35 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Links do menu mobile" className="my-auto py-8 flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-baseline gap-4 py-2 border-b border-[#F2EFE8]/10"
              >
                <span className="text-xs font-sans tabular-nums tracking-widest text-[#C9A24D]">
                  {item.index}
                </span>
                <span className="font-serif text-3xl text-[#F2EFE8] group-hover:text-[#E3C77A] transition-colors">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 pt-6 border-t border-[#C9A24D]/20">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full py-3.5 text-xs uppercase tracking-[0.16em] text-[#0B0B0B] bg-[#C9A24D] hover:bg-[#E3C77A] font-medium transition-colors"
            >
              Fale Conosco pelo WhatsApp
            </a>
            <div className="flex items-center justify-between text-xs text-[#9E978B]">
              <span>{FIRM_INFO.tagline}</span>
              <a
                href={FIRM_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C9A24D] hover:text-[#E3C77A]"
              >
                {FIRM_INFO.instagram.handle}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
