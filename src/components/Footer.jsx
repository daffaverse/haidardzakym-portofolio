import SocialLinks from './SocialLinks';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="w-full border-t border-gray-200 bg-white/60 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Copyright */}
          <p className="text-sm text-gray-600">
            © {currentYear} Portofolio. Dibuat dengan{' '}
            <span className="text-red-500" aria-label="love">
              ♥
            </span>{' '}
            menggunakan{' '}
            <a
              href="https://react.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
            >
              React
            </a>{' '}
            &{' '}
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
            >
              Tailwind CSS
            </a>
            .
          </p>

          {/* Social Links */}
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
