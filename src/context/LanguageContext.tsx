import { createContext, useContext, useState } from 'react';
import {
  DEFAULT_LANG,
  getPortfolioData,
  type PortfolioContent,
  type PortfolioLang,
} from '../data/portfolioData';

interface LanguageContextValue {
  lang: PortfolioLang;
  setLang: (next: PortfolioLang) => void;
  toggleLang: () => void;
  data: PortfolioContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLang(): PortfolioLang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  const saved = window.localStorage.getItem('haidar_portfolio_lang');
  return saved === 'id' || saved === 'en' ? saved : DEFAULT_LANG;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<PortfolioLang>(readInitialLang);

  const setLang = (next: PortfolioLang) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('haidar_portfolio_lang', next);
      document.documentElement.lang = next;
    }
  };

  const toggleLang = () => setLang(lang === 'en' ? 'id' : 'en');

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, data: getPortfolioData(lang) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function usePortfolioLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('usePortfolioLang must be used inside <LanguageProvider>');
  }
  return ctx;
}
