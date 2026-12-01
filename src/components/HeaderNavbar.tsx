import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Globe, Menu, X } from 'lucide-react';
import { usePortfolioLang } from '../context/LanguageContext';
import type { NavSection } from '../data/portfolioData';

interface HeaderNavbarProps {
  activeSection: NavSection['id'];
  onSelectSection?: (section: NavSection) => void;
}

/**
 * Persistent Light Top Header + Pill Navbar + Bilingual Switcher (`EN | ID`)
 * Includes the mandatory horizontal Header-to-Body Guide Line + live scroll progress bar.
 */
export default function HeaderNavbar({ activeSection, onSelectSection }: HeaderNavbarProps) {
  const { lang, setLang, data } = usePortfolioLang();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [location.pathname]);

  const handleNavClick = (nav: NavSection) => {
    setMobileOpen(false);
    if (onSelectSection) {
      onSelectSection(nav);
      return;
    }
    navigate(nav.route);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F4F1EA]/92 backdrop-blur-md">
      {/* Top 3px Architectural Brand Bar */}
      <div className="relative h-[3px] w-full bg-[#1B4332]">
        <div className="h-full w-40 bg-[#C86D3B]" />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
        {/* Compact Brand Monogram */}
        <button
          type="button"
          onClick={() => handleNavClick(data.navbar[0])}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-[#1B4332] bg-[#FAF8F4] font-display text-sm font-bold tracking-wider text-[#1B4332] transition-colors group-hover:bg-[#1B4332] group-hover:text-[#FAF8F4]">
            HD
          </span>
          <span className="hidden font-mono text-[11px] font-bold tracking-widest text-[#111513] xl:inline-block">
            HAIDAR DZAKY
          </span>
        </button>

        {/* Desktop Pill Navbar (Matches PPT Reference Pill Navigation) */}
        <nav aria-label="Portfolio Sections" className="hidden items-center gap-1.5 lg:flex">
          {data.navbar.map((nav) => {
            const isActive = activeSection === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleNavClick(nav)}
                className={`relative rounded-full px-4 py-1.5 font-sans text-xs font-bold tracking-[0.11em] transition-all duration-200 ${
                  isActive
                    ? 'border border-[#C86D3B] bg-[#1B4332] text-[#F4F1EA] shadow-sm'
                    : 'border border-transparent text-[#4A534E] hover:border-[#C5BEB0] hover:bg-[#FAF8F4] hover:text-[#111513]'
                }`}
              >
                <span className={isActive ? 'underline decoration-[#C86D3B] decoration-2 underline-offset-4' : ''}>
                  {nav.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Bilingual EN | ID Switcher + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex items-center rounded-md border border-[#C5BEB0] bg-[#FAF8F4] p-0.5 font-mono text-xs"
          >
            <Globe className="mx-1.5 h-3.5 w-3.5 text-[#1B4332]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded px-2 py-1 text-[11px] font-bold transition-colors ${
                lang === 'en'
                  ? 'bg-[#1B4332] text-[#FAF8F4]'
                  : 'text-[#4A534E] hover:text-[#111513]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`rounded px-2 py-1 text-[11px] font-bold transition-colors ${
                lang === 'id'
                  ? 'bg-[#1B4332] text-[#FAF8F4]'
                  : 'text-[#4A534E] hover:text-[#111513]'
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#C5BEB0] bg-[#FAF8F4] text-[#111513] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav className="border-t border-[#C5BEB0] bg-[#FAF8F4] px-4 py-3 lg:hidden">
          <div className="flex flex-wrap gap-2">
            {data.navbar.map((nav) => {
              const isActive = activeSection === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => handleNavClick(nav)}
                  className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-bold tracking-wider ${
                    isActive
                      ? 'border border-[#C86D3B] bg-[#1B4332] text-[#FAF8F4]'
                      : 'border border-[#C5BEB0] bg-[#F4F1EA] text-[#111513]'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* HEADER-TO-BODY GUIDE LINE (Garis bantu pembeda Header dan Body + Copper Accent & Live Scroll Progress) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="relative h-[1.5px] w-full bg-[#C5BEB0]">
          <span className="absolute left-0 top-0 h-[2.5px] w-24 -translate-y-[0.5px] bg-[#C86D3B]" />
          <span
            className="absolute left-0 top-0 h-[2.5px] -translate-y-[0.5px] bg-[#1B4332] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </div>
    </header>
  );
}
