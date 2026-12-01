import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolioLang } from '../../context/LanguageContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { AdaptivePhotoFrame, RichBoldText, TechStackChip } from '../ui/PortfolioPrimitives';

export default function ProjectsSection() {
  const { lang, data } = usePortfolioLang();
  const sectionRef = useRef<HTMLElement>(null);
  const { projectsCover, projects, uiLabels } = data;

  useScrollReveal(sectionRef, [
    { container: '[data-proj-cover-wrap]', items: '[data-proj-cover]', stagger: 0.08, y: 36 },
    { container: '[data-project-slide]', items: '[data-p-anim]', stagger: 0.07, y: 38 },
  ]);

  const scrollToProjectCard = (slug: string) => {
    const el = document.getElementById(`project-${slug}`);
    if (!el) return;
    const header = document.querySelector('header');
    const headerH = header ? header.getBoundingClientRect().height : 72;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - headerH + 24, behavior: 'smooth' });
  };

  return (
    <section id="projects" ref={sectionRef} className="border-b border-[#C5BEB0]">
      {/* =====================================================================
          SLIDE 4.0: PROJECT PORTFOLIO COVER & QUICK-JUMP DIRECTORY
         ===================================================================== */}
      <div
        data-proj-cover-wrap
        className="mx-auto max-w-7xl border-b border-[#C5BEB0]/80 px-4 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-14"
      >
        <p data-proj-cover data-anchor className="font-mono text-xs font-bold tracking-widest text-[#B25624]">
          {uiLabels.projectsSectionTag}
        </p>

        <div className="mt-4 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 data-proj-cover className="poster-giant-text uppercase text-[#1B4332]">
              <span className="block text-[17vw] leading-[0.9] sm:text-[112px] lg:text-[140px]">
                {projectsCover.giantTitle}
              </span>
              <span className="mt-3 block text-4xl tracking-[0.1em] text-[#111513] sm:mt-4 sm:text-5xl lg:text-6xl">
                {projectsCover.subTitle}
              </span>
            </h2>
            <div data-proj-cover className="mt-5 h-1.5 w-24 bg-[#C86D3B]" />
            <p data-proj-cover className="mt-4 max-w-2xl text-sm font-semibold text-[#4A534E] sm:text-base">
              {projectsCover.helperNote}
            </p>
          </div>

          <div data-proj-cover className="relative mx-auto flex max-w-[260px] items-center justify-center lg:col-span-4">
            <div className="pointer-events-none absolute h-56 w-56 rounded-full border-2 border-[#1B4332] bg-[#EDF2EE]" />
            <img
              src={projectsCover.cutoutPortrait.src}
              alt={projectsCover.cutoutPortrait.alt}
              className="relative z-10 max-h-[300px] w-auto object-contain"
            />
          </div>
        </div>

        {/* 4 Quick-Jump Interactive Directory Boxes */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <div
              key={p.slug}
              data-proj-cover
              className="group flex flex-col justify-between rounded-md border border-[#1B4332]/75 bg-[#FAF8F4]/90 p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C86D3B] hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => scrollToProjectCard(p.slug)}
                data-cursor-label={lang === 'en' ? 'SCROLL' : 'LIHAT'}
                className="overflow-hidden rounded border border-[#C5BEB0] bg-[#F4F1EA] text-left"
              >
                <img
                  src={p.mainThumbnail.src}
                  alt={p.mainThumbnail.alt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>

              <div className="mt-3 flex items-center justify-between gap-2 px-0.5">
                <div>
                  <p className="font-mono text-[11px] font-bold text-[#B25624]">{p.indexLabel}</p>
                  <p className="font-sans text-sm font-extrabold text-[#111513]">{p.shortName}</p>
                </div>
                <Link
                  to={p.internalRoute}
                  data-cursor-label={lang === 'en' ? 'ROUTE ->' : 'DETAIL ->'}
                  aria-label={`Open ${p.shortName}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#C86D3B] bg-[#FAF8F4] text-[#B25624] transition-colors hover:bg-[#C86D3B] hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =====================================================================
          SLIDES 4.1–4.4: 4 DEDICATED FULL-VIEWPORT PROJECT SHOWCASES
         ===================================================================== */}
      {projects.map((p, idx) => (
        <article
          key={p.slug}
          id={`project-${p.slug}`}
          data-project-slide
          className={`mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-14 ${
            idx < projects.length - 1 ? 'border-b border-[#C5BEB0]/80' : ''
          }`}
        >
          {/* Top Badge + Period + Context Logo */}
          <div data-p-anim className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded bg-[#C86D3B] px-3 py-1 font-mono text-xs font-bold tracking-wider text-white">
                {p.indexLabel}
              </span>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                {p.period}
              </span>
            </div>

            {p.companyOrContextLogo && (
              <img
                src={p.companyOrContextLogo}
                alt="Program Partner Logo"
                className="h-10 w-10 rounded border border-[#C5BEB0] bg-[#FAF8F4] p-1 object-contain"
              />
            )}
          </div>

          <h3
            data-p-anim
            className="poster-giant-text mt-3 text-3xl uppercase text-[#111513] sm:text-5xl"
          >
            {p.title}
          </h3>
          <p data-p-anim className="mt-1.5 font-sans text-sm font-semibold text-[#4A534E] sm:text-base">
            {p.subtitle}
          </p>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Clickable Routable Box Thumbnail + 2 Variable Supporting Docs */}
            <div className="space-y-4 lg:col-span-7">
              <div
                data-p-anim
                className="group overflow-hidden rounded-md border-[1.5px] border-[#1B4332] bg-[#FAF8F4] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C86D3B] hover:shadow-lg"
              >
                {/* Browser Frame Header */}
                <div className="flex items-center justify-between gap-2 border-b border-[#C5BEB0] bg-[#EDF2EE] px-3.5 py-2.5">
                  <Link
                    to={p.internalRoute}
                    className="flex items-center gap-2 hover:opacity-80"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C86D3B]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#1B4332]" />
                    <span className="ml-1 font-mono text-[11px] font-bold text-[#1B4332]">
                      ROUTE: {p.internalRoute}
                    </span>
                  </Link>
                  <Link
                    to={p.internalRoute}
                    className="inline-flex items-center gap-1 rounded bg-[#C86D3B] px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white transition-transform hover:translate-x-0.5"
                  >
                    {p.ctaLabel}
                  </Link>
                </div>

                {/* Main Project Box Thumbnail — routes to live website if available, else /projects/:slug */}
                {p.liveUrl ? (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label={lang === 'en' ? 'VISIT LIVE' : 'BUKA WEB'}
                    className="block aspect-[16/9] w-full overflow-hidden bg-[#FAF8F4] p-2 sm:p-3"
                  >
                    <img
                      src={p.mainThumbnail.src}
                      alt={p.mainThumbnail.alt}
                      className="h-full w-full rounded object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </a>
                ) : (
                  <Link
                    to={p.internalRoute}
                    data-cursor-label={lang === 'en' ? 'OPEN ->' : 'BUKA ->'}
                    className="block aspect-[16/9] w-full overflow-hidden bg-[#FAF8F4] p-2 sm:p-3"
                  >
                    <img
                      src={p.mainThumbnail.src}
                      alt={p.mainThumbnail.alt}
                      className="h-full w-full rounded object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </Link>
                )}
              </div>

              {/* 2 Variable-Aspect Supporting Documentation Photos */}
              <div data-p-anim className="grid h-40 grid-cols-12 gap-3.5 sm:h-52 lg:h-56">
                <div className="col-span-7">
                  <AdaptivePhotoFrame media={p.documentation[0]} fill />
                </div>
                <div className="col-span-5">
                  <AdaptivePhotoFrame media={p.documentation[1]} fill />
                </div>
              </div>
            </div>

            {/* Right Column: Light Bordered Tech Stack + Bold Contributions + System Flow */}
            <div className="space-y-6 lg:col-span-5">
              <div data-p-anim>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B25624]">
                  {uiLabels.projectTechLabel}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {p.techStack.map((tk) => (
                    <TechStackChip key={tk} techKey={tk} />
                  ))}
                </div>
              </div>

              <div data-p-anim>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1B4332]">
                  {uiLabels.projectContribLabel}
                </p>
                <ul className="mt-3 space-y-3.5">
                  {p.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-sm leading-relaxed sm:text-base">
                      <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#C86D3B]" />
                      <RichBoldText text={bullet} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Light Sage-Ivory Architecture Flow Box */}
              <div
                data-p-anim
                className="rounded-md border border-[#2D6A4F] border-l-4 border-l-[#C86D3B] bg-[#EDF2EE]/85 p-4"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#B25624]">
                  {p.architectureLabel}
                </p>
                <p className="mt-1.5 font-mono text-xs font-bold leading-relaxed text-[#1B4332]">
                  {p.architectureNote}
                </p>
              </div>

              <div data-p-anim className="flex flex-wrap gap-3 pt-1">
                <Link
                  to={p.internalRoute}
                  className="inline-flex items-center gap-2 rounded-md border border-[#1B4332] bg-[#1B4332] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FAF8F4] transition-all hover:-translate-y-0.5 hover:border-[#C86D3B] hover:bg-[#C86D3B]"
                >
                  <span>{p.ctaLabel}</span>
                </Link>
                {p.repoUrl && (
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111513] transition-all hover:-translate-y-0.5 hover:border-[#1B4332]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C86D3B]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
