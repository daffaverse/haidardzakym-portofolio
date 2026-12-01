import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { usePortfolioLang } from '../context/LanguageContext';

const SHOW_AFTER_PX = 420;
const RING_RADIUS = 21;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Themed Scroll-To-Top button (bottom-right): Warm Alabaster surface, Cypress border,
 * Burnished Copper live scroll-progress ring.
 */
export default function ScrollToTopButton() {
  const { lang } = usePortfolioLang();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const label = lang === 'en' ? 'Back to top' : 'Kembali ke atas';

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      data-cursor-label="TOP"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`group fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-md border-[1.5px] border-[#1B4332] bg-[#FAF8F4]/95 shadow-[0_10px_24px_rgba(17,21,19,0.14)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#1B4332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D3B] sm:bottom-8 sm:right-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {/* Burnished Copper scroll-progress ring */}
      <svg className="absolute inset-0 h-full w-full -rotate-90 p-[3px]" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r={RING_RADIUS} fill="none" stroke="#C5BEB0" strokeWidth="2" className="group-hover:stroke-[#2D6A4F]" />
        <circle
          cx="24"
          cy="24"
          r={RING_RADIUS}
          fill="none"
          stroke="#C86D3B"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE * (1 - progress)}
        />
      </svg>

      {/* Architectural corner ticks */}
      <span className="pointer-events-none absolute -left-[3px] -top-[3px] h-2 w-2 border-l-2 border-t-2 border-[#C86D3B]" />
      <span className="pointer-events-none absolute -bottom-[3px] -right-[3px] h-2 w-2 border-b-2 border-r-2 border-[#C86D3B]" />

      <ArrowUp className="relative h-5 w-5 text-[#1B4332] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-[#FAF8F4]" strokeWidth={2.6} />
    </button>
  );
}
