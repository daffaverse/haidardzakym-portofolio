import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { usePortfolioLang } from '../../context/LanguageContext';
import { AdaptivePhotoFrame, RichBoldText, TechStackChip } from '../ui/PortfolioPrimitives';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ExperienceSection() {
  const { data } = usePortfolioLang();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const skipMotion =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        new URLSearchParams(window.location.search).get('print') === 'true';
      if (skipMotion) return;

      gsap.from('[data-exp-head]', {
        y: 32,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          toggleActions: 'play none none reverse',
        },
      });

      const cards = gsap.utils.toArray<HTMLElement>('[data-exp-card]');
      cards.forEach((card, idx) => {
        gsap.from(card, {
          y: 42,
          autoAlpha: 0,
          duration: 0.72,
          delay: idx * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-[#C5BEB0] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <p data-exp-head className="font-mono text-xs font-bold tracking-widest text-[#B25624]">
          {data.uiLabels.expSectionTag}
        </p>
        <h2
          data-exp-head
          className="poster-giant-text mt-2 text-5xl uppercase text-[#1B4332] sm:text-6xl"
        >
          {data.uiLabels.expHeading}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {data.experiences.map((exp, idx) => (
            <article
              key={exp.id}
              data-exp-card
              className={`flex flex-col justify-between rounded-md border bg-[#FAF8F4]/90 p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:p-8 ${
                idx === 0 ? 'border-[#1B4332]' : 'border-[#2D6A4F]'
              }`}
            >
              <div>
                {/* Company Logo + Header */}
                <div className="flex items-start gap-4 border-b border-[#C5BEB0] pb-4">
                  <img
                    src={exp.companyLogo}
                    alt={exp.company}
                    loading="lazy"
                    className="h-14 w-14 shrink-0 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] p-1 object-contain"
                  />
                  <div>
                    <h3 className="text-lg font-extrabold text-[#111513] sm:text-xl">
                      {exp.company}{' '}
                      <span className="font-semibold text-[#4A534E]">— {exp.location}</span>
                    </h3>
                    <p className="mt-1 font-mono text-xs font-bold uppercase tracking-wider text-[#B25624]">
                      {exp.role}  •  {exp.period}
                    </p>
                  </div>
                </div>

                {/* Assertive Bold Impact Bullets */}
                <ul className="mt-5 space-y-3">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-sm leading-relaxed sm:text-[15px]">
                      <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#C86D3B]" />
                      <RichBoldText text={bullet} />
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.techStack.map((tk) => (
                    <TechStackChip key={tk} techKey={tk} compact />
                  ))}
                </div>
              </div>

              {/* Variable-Aspect Documentation Photos */}
              <div className="mt-6 grid grid-cols-12 items-stretch gap-3">
                <div className="col-span-7">
                  <AdaptivePhotoFrame media={exp.documentation[0]} className="h-full" />
                </div>
                <div className="col-span-5">
                  <AdaptivePhotoFrame media={exp.documentation[1]} className="h-full" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
