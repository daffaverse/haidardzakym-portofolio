import { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import HeaderNavbar from '../components/HeaderNavbar';
import Footer from '../components/Footer';
import { usePortfolioLang } from '../context/LanguageContext';
import { AdaptivePhotoFrame, RichBoldText, TechStackChip } from '../components/ui/PortfolioPrimitives';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, data } = usePortfolioLang();
  const pageRef = useRef<HTMLDivElement>(null);

  const projectIndex = data.projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? data.projects[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  useGSAP(
    () => {
      if (!project) return;
      const skipMotion =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        new URLSearchParams(window.location.search).get('print') === 'true';
      if (skipMotion) return;

      gsap.from('[data-detail-hero]', {
        y: 28,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
      });

      const scrollBlocks = gsap.utils.toArray<HTMLElement>('[data-detail-scroll]');
      scrollBlocks.forEach((blk) => {
        gsap.from(blk, {
          y: 36,
          autoAlpha: 0,
          duration: 0.68,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: blk,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    },
    { scope: pageRef, dependencies: [slug] }
  );

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const prevProject =
    data.projects[(projectIndex - 1 + data.projects.length) % data.projects.length];
  const nextProject = data.projects[(projectIndex + 1) % data.projects.length];
  const architectureSteps = project.architectureNote.split('->').map((s) => s.trim());
  const externalUrl = project.liveUrl || project.repoUrl || 'https://github.com/daffaverse';

  return (
    <div ref={pageRef} className="architectural-canvas flex min-h-screen flex-col">
      <HeaderNavbar activeSection="projects" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-8 sm:py-14">
        {/* Back Breadcrumb */}
        <div data-detail-hero className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#111513] transition-all hover:-translate-x-0.5 hover:border-[#1B4332]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C86D3B]" />
            <span>{lang === 'en' ? 'Back to All Projects' : 'Kembali ke Daftar Proyek'}</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <span className="rounded bg-[#C86D3B] px-3 py-1 font-mono text-xs font-bold tracking-wider text-white">
              {project.indexLabel}
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#1B4332]">
              {project.period}
            </span>
          </div>
        </div>

        {/* Project Title & Action Header */}
        <div className="mt-6 border-b border-[#C5BEB0] pb-8">
          <h1
            data-detail-hero
            className="poster-giant-text text-4xl uppercase text-[#1B4332] sm:text-6xl"
          >
            {project.title}
          </h1>
          <p data-detail-hero className="mt-2 max-w-3xl text-base font-semibold text-[#4A534E] sm:text-lg">
            {project.subtitle}
          </p>

          <div data-detail-hero className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label={lang === 'en' ? 'LAUNCH' : 'BUKA'}
              className="inline-flex items-center gap-2 rounded-md border border-[#1B4332] bg-[#1B4332] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FAF8F4] transition-all hover:-translate-y-0.5 hover:border-[#C86D3B] hover:bg-[#C86D3B]"
            >
              <span>
                {project.liveUrl
                  ? lang === 'en'
                    ? 'Open Core Live Website'
                    : 'Buka Website Inti'
                  : lang === 'en'
                    ? 'Explore Source / Repository'
                    : 'Lihat Repositori Proyek'}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {project.liveUrl && project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#111513] transition-all hover:border-[#1B4332]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C86D3B]" />
              </a>
            )}
          </div>
        </div>

        {/* Main Application Showcase Window */}
        <div
          data-detail-hero
          className="mt-8 overflow-hidden rounded-md border-[1.5px] border-[#1B4332] bg-[#FAF8F4] shadow-md"
        >
          <div className="flex items-center justify-between border-b border-[#C5BEB0] bg-[#EDF2EE] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C86D3B]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#1B4332]" />
              <span className="ml-2 font-mono text-xs font-bold text-[#1B4332]">
                {project.shortName.toUpperCase()} // PREVIEW STAGE
              </span>
            </div>
            <span className="font-mono text-[11px] font-semibold text-[#4A534E]">
              {project.internalRoute}
            </span>
          </div>

          <div className="aspect-[16/9] w-full bg-[#FAF8F4] p-3 sm:p-6">
            <img
              src={project.mainThumbnail.src}
              alt={project.mainThumbnail.alt}
              className="h-full w-full rounded object-contain"
            />
          </div>
        </div>

        {/* Engineering Deep-Dive + Tech Stack Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div
            data-detail-scroll
            className="rounded-md border border-[#C5BEB0] bg-[#FAF8F4]/90 p-6 sm:p-8 lg:col-span-7"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#B25624]">
              {data.uiLabels.projectContribLabel}
            </h2>
            <ul className="mt-5 space-y-4">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-base leading-relaxed">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rotate-45 bg-[#C86D3B]" />
                  <RichBoldText text={item} />
                </li>
              ))}
            </ul>
          </div>

          <div
            data-detail-scroll
            className="rounded-md border border-[#1B4332] bg-[#EDF2EE]/80 p-6 sm:p-8 lg:col-span-5"
          >
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#1B4332]">
              {data.uiLabels.projectTechLabel}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.techStack.map((tk) => (
                <TechStackChip key={tk} techKey={tk} />
              ))}
            </div>

            {/* Visual Step-by-Step System Architecture Pipeline */}
            <div className="mt-7 border-t border-[#C5BEB0] pt-5">
              <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#B25624]">
                <Layers className="h-3.5 w-3.5" />
                <span>{project.architectureLabel}</span>
              </p>
              <div className="mt-3.5 space-y-2">
                {architectureSteps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center gap-3 rounded border border-[#C5BEB0] bg-[#FAF8F4] px-3 py-2 font-mono text-xs font-bold text-[#111513]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#1B4332] text-[10px] text-[#FAF8F4]">
                      0{sIdx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Variable-Aspect Documentation Gallery */}
        <div data-detail-scroll className="mt-12">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-[#B25624]">
            {lang === 'en' ? 'DOCUMENTATION & ARCHITECTURE EVIDENCE' : 'DOKUMENTASI & BUKTI ARSITEKTUR'}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <AdaptivePhotoFrame media={project.documentation[0]} className="h-full" badge="DOC 01" />
            </div>
            <div className="md:col-span-5">
              <AdaptivePhotoFrame media={project.documentation[1]} className="h-full" badge="DOC 02" />
            </div>
          </div>
        </div>

        {/* Previous / Next Project Switcher */}
        <div
          data-detail-scroll
          className="mt-14 grid grid-cols-1 gap-4 border-t border-[#C5BEB0] pt-8 sm:grid-cols-2"
        >
          <Link
            to={prevProject.internalRoute}
            className="group flex items-center justify-between rounded-md border border-[#C5BEB0] bg-[#FAF8F4] p-5 transition-all hover:border-[#1B4332]"
          >
            <div>
              <p className="font-mono text-[11px] font-bold text-[#B25624]">
                {lang === 'en' ? '<- PREVIOUS PROJECT' : '<- PROYEK SEBELUMNYA'}
              </p>
              <p className="mt-1 text-base font-extrabold text-[#111513] group-hover:text-[#1B4332]">
                {prevProject.shortName}
              </p>
            </div>
            <ArrowLeft className="h-5 w-5 text-[#C86D3B] transition-transform group-hover:-translate-x-1" />
          </Link>

          <Link
            to={nextProject.internalRoute}
            className="group flex items-center justify-between rounded-md border border-[#C5BEB0] bg-[#FAF8F4] p-5 text-right transition-all hover:border-[#1B4332]"
          >
            <ArrowRight className="h-5 w-5 text-[#C86D3B] transition-transform group-hover:translate-x-1" />
            <div>
              <p className="font-mono text-[11px] font-bold text-[#B25624]">
                {lang === 'en' ? 'NEXT PROJECT ->' : 'PROYEK BERIKUTNYA ->'}
              </p>
              <p className="mt-1 text-base font-extrabold text-[#111513] group-hover:text-[#1B4332]">
                {nextProject.shortName}
              </p>
            </div>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
