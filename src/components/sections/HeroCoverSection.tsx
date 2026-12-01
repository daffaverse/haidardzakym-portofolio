import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight } from 'lucide-react';
import { usePortfolioLang } from '../../context/LanguageContext';
import { shouldSkipMotion } from '../../hooks/useScrollReveal';
import { RichBoldText } from '../ui/PortfolioPrimitives';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HeroCoverSection() {
  const { data } = usePortfolioLang();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (shouldSkipMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('[data-hero="kicker"]', { y: 18, autoAlpha: 0, duration: 0.55 })
        .from('[data-hero="giant"]', { yPercent: 16, autoAlpha: 0, duration: 0.78 }, '-=0.35')
        .from('[data-hero="portrait"]', { y: 40, scale: 0.97, autoAlpha: 0, duration: 0.8 }, '-=0.52')
        .from('[data-hero="card"]', { y: 24, autoAlpha: 0, duration: 0.6 }, '-=0.45')
        .from('[data-hero="meta"]', { y: 14, autoAlpha: 0, stagger: 0.1, duration: 0.45 }, '-=0.32');

      // Scroll parallax: giant word drifts up while the portrait stays planted
      gsap.to('[data-hero="giant"]', {
        y: -70,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
      gsap.to('[data-hero="portrait"]', {
        y: 36,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="home" ref={sectionRef} className="relative border-b border-[#C5BEB0]">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-8 sm:pt-5">
        <p
          data-hero="kicker"
          data-anchor
          className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#B25624] sm:text-xs"
        >
          {data.uiLabels.coverKicker}
        </p>

        {/* 16:9 Poster Stage — scales with width, never taller than the viewport */}
        <div
          className="relative mt-3 min-h-[540px] overflow-hidden rounded-md border border-[#C5BEB0]/80 bg-gradient-to-b from-[#ECE7DA]/65 via-[#F4F1EA] to-[#FAF8F4]/90 [container-type:inline-size] lg:aspect-[16/9] lg:min-h-[420px] lg:max-h-[calc(100svh-150px)]"
        >
          {/* Architectural bands */}
          <div className="pointer-events-none absolute inset-x-0 top-[12%] h-[40%] border-y border-[#C5BEB0]/70 bg-[#EAE5D9]/55" />
          <div className="pointer-events-none absolute left-5 top-[12%] h-[3px] w-28 bg-[#C86D3B] sm:left-10 sm:w-44" />

          {/* Giant background word */}
          <h1
            data-hero="giant"
            className="poster-giant-text pointer-events-none absolute inset-x-0 top-[9%] z-10 select-none text-center text-[19cqw] font-normal uppercase tracking-[0.03em] text-[#1B4332]"
          >
            {data.cover.giantTitle}
          </h1>

          {/* Cutout portrait anchored flush to the stage floor */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[90%] justify-center">
            <div data-hero="portrait" className="flex h-full items-end justify-center">
              <img
                src={data.cover.cutoutPortrait.src}
                alt={data.cover.cutoutPortrait.alt}
                className="h-full w-auto max-w-[78vw] object-contain object-bottom drop-shadow-[0_20px_32px_rgba(27,67,50,0.18)] sm:max-w-none"
              />
            </div>
          </div>

          {/* Light ivory name card with burnished copper border */}
          <div
            data-hero="card"
            className="absolute inset-x-0 bottom-[12%] z-30 mx-auto w-[92%] max-w-3xl rounded-md border-[1.5px] border-[#C86D3B] bg-[#FAF8F4]/98 px-4 py-3 text-center shadow-[0_12px_30px_rgba(17,21,19,0.08)] sm:px-8 sm:py-4"
          >
            <p className="font-sans text-lg font-extrabold tracking-[0.1em] text-[#111513] sm:text-2xl lg:text-[2.1cqw]">
              {data.cover.spacedName}
            </p>
            <div className="mt-1.5 text-xs sm:text-sm">
              <RichBoldText
                text={data.cover.roleTagline}
                className="text-[#4A534E]"
                strongClassName="font-bold text-[#1B4332]"
              />
            </div>
          </div>

          {/* Clean barless footer: email left, university right */}
          <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col items-center justify-between gap-1 px-5 pb-3 text-xs sm:flex-row sm:text-sm">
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
