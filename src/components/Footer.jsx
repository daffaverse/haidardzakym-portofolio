import SocialLinks from './SocialLinks';
import { usePortfolioLang } from '../context/LanguageContext';

const PORTFOLIO_YEAR = 2026;

function Footer() {
  const { lang, data } = usePortfolioLang();

  return (
    <footer
      id="footer"
      className="w-full border-t border-[#C5BEB0] bg-[#FAF8F4]/75 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center text-sm text-[#4A534E] sm:text-left">
            © {PORTFOLIO_YEAR}{' '}
            <strong className="font-bold text-[#111513]">{data.cover.fullName}</strong>.{' '}
            {lang === 'en' ? 'Engineered with' : 'Dibangun dengan'}{' '}
            <span className="font-semibold text-[#1B4332]">React</span>,{' '}
            <span className="font-semibold text-[#1B4332]">Tailwind CSS</span> &{' '}
            <span className="font-semibold text-[#B25624]">GSAP</span>.
          </p>

          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
