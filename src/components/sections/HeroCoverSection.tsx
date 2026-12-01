import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight } from 'lucide-react';
import { usePortfolioLang } from '../../context/LanguageContext';
import { RichBoldText } from '../ui/PortfolioPrimitives';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HeroCoverSection() {
  const { data } = usePortfolioLang();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const skipMotion =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        new URLSearchParams(window.location.search).get('print') === 'true';
      if (skipMotion) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('[data-hero="kicker"]', { y: 18, autoAlpha: 0, duration: 0.55 })
        .from('[data-hero="giant"]', { yPercent: 18, autoAlpha: 0, duration: 0.78 }, '-=0.35')
        .from('[data-hero="portrait"]', { y: 36, scale: 0.96, autoAlpha: 0, duration: 0.8 }, '-=0.52')
        .from('[data-hero="card"]', { y: 24, autoAlpha: 0, duration: 0.6 }, '-=0.45')
        .from('[data-hero="meta"]', { y: 14, autoAlpha: 0, stagger: 0.1, duration: 0.45 }, '-=0.32');

      // Scroll parallax between giant background word and foreground portrait
      gsap.to('[data-hero="giant"]', {
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to('[data-hero="portrait"]', {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#C5BEB0] pt-6 sm:pt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Engineering Kicker */}
        <p
          data-hero="kicker"
          className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B25624] sm:text-xs"
        >
          {data.uiLabels.coverKicker}
        </p>

        {/* Poster Stage (16:9 Editorial Composition) */}
        <div className="relative mt-4 flex min-h-[540px] flex-col items-center justify-end overflow-hidden rounded-md border border-[#C5BEB0]/80 bg-gradient-to-b from-[#ECE7DA]/65 via-[#F4F1EA] to-[#FAF8F4]/90 px-4 pt-10 sm:min-h-[640px] lg:min-h-[680px]">
          {/* Subtle Horizontal Architectural Bands */}
          <div className="pointer-events-none absolute inset-x-0 top-[18%] h-44 border-y border-[#C5BEB0]/70 bg-[#EAE5D9]/55 sm:h-60" />
          <div className="pointer-events-none absolute left-6 top-[18%] h-[3px] w-36 bg-[#C86D3B] sm:left-12 sm:w-52" />

          {/* Giant Full-Bleed Background Word: PORTFOLIO */}
          <h1
            data-hero="giant"
            className="poster-giant-text pointer-events-none absolute top-[15%] z-10 w-full select-none text-center text-[18vw] font-normal uppercase tracking-[0.04em] text-[#1B4332] sm:top-[13%] sm:text-[15.5vw] xl:text-[196px]"
          >
            {data.cover.giantTitle}
          </h1>

          {/* Foreground Cutout Portrait Anchored Flush to Stage Floor */}
          <div
            data-hero="portrait"
            className="relative z-20 mx-auto flex w-[270px] items-end justify-center sm:w-[360px] lg:w-[410px]"
          >
            <img
              src={data.cover.cutoutPortrait.src}
              alt={data.cover.cutoutPortrait.alt}
              className="h-auto max-h-[430px] w-full object-contain object-bottom drop-shadow-[0_20px_32px_rgba(27,67,50,0.18)] sm:max-h-[510px]"
            />
          </div>

          {/* Floating Translucent Light Ivory Name Card with Crisp Burnished Copper Border */}
          <div
            data-hero="card"
            className="relative z-30 -mt-20 mb-14 w-full max-w-3xl rounded-md border-[1.5px] border-[#C86D3B] bg-[#FAF8F4]/92 px-5 py-4 text-center shadow-[0_12px_30px_rgba(17,21,19,0.08)] backdrop-blur-md sm:-mt-24 sm:mb-16 sm:px-8 sm:py-5"
          >
            <p className="font-sans text-sm font-extrabold tracking-[0.22em] text-[#111513] sm:text-xl sm:tracking-[0.28em]">
              {data.cover.spacedName}
            </p>
            <div className="mt-2 text-xs sm:text-sm">
              <RichBoldText
                text={data.cover.roleTagline}
                className="text-[#4A534E]"
                strongClassName="font-bold text-[#1B4332]"
              />
            </div>
          </div>

          {/* Clean Barless Cover Footer (Left: Email, Right: University — matching liked previous style!) */}
          <div className="relative z-30 flex w-full flex-col items-center justify-between gap-2 pb-5 pt-1 text-xs sm:flex-row sm:px-6 sm:text-sm">
            <a
              data-hero="meta"
              href={`mailto:${data.cover.email}`}
              className="group inline-flex items-center gap-1.5 font-semibold text-[#111513] underline decoration-[#C86D3B] decoration-2 underline-offset-4 transition-colors hover:text-[#B25624]"
            >
              <span>{data.cover.email}</span>
              <ArrowDownRight className="h-3.5 w-3.5 text-[#C86D3B] transition-transform group-hover:translate-x-0.5" />
            </a>

            <span data-hero="meta" className="font-bold tracking-wide text-[#1B4332]">
              {data.cover.university}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
