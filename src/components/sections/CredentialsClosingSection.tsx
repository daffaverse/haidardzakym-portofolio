import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolioLang } from '../../context/LanguageContext';
import { TECH_LOGOS } from '../../data/portfolioData';
import { AdaptivePhotoFrame, RichBoldText, TechStackChip } from '../ui/PortfolioPrimitives';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CredentialsClosingSection() {
  const { data } = usePortfolioLang();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { achievementsAndTraining, certifications, closing, profile, uiLabels } = data;

  useGSAP(
    () => {
      const skipMotion =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        new URLSearchParams(window.location.search).get('print') === 'true';
      if (skipMotion) return;

      const sections = gsap.utils.toArray<HTMLElement>('[data-cred-section]');
      sections.forEach((sec) => {
        const items = sec.querySelectorAll('[data-c-anim]');
        gsap.from(items, {
          y: 36,
          autoAlpha: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      gsap.to('[data-closing-giant]', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-closing-stage]',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    },
    { scope: wrapperRef }
  );

  const contactDirectory = [
    {
      prefix: 'IN //',
      text: `linkedin.com/in/${profile.contacts.linkedinLabel}`,
      url: profile.contacts.linkedinUrl,
    },
    {
      prefix: 'EM //',
      text: profile.contacts.email,
      url: `mailto:${profile.contacts.email}`,
    },
    {
      prefix: 'GH //',
      text: `github.com/${profile.contacts.githubLabel}`,
      url: profile.contacts.githubUrl,
    },
    {
      prefix: 'WA //',
      text: profile.contacts.phone,
      url: profile.contacts.whatsappUrl,
    },
  ];

  return (
    <div ref={wrapperRef}>
      {/* =====================================================================
          BAGIAN 5: ACHIEVEMENT & NON-FORMAL TRAINING
         ===================================================================== */}
      <section
        id="achievements"
        data-cred-section
        className="border-b border-[#C5BEB0] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p data-c-anim className="font-mono text-xs font-bold tracking-widest text-[#B25624]">
            {uiLabels.achievementsSectionTag}
          </p>
          <h2
            data-c-anim
            className="poster-giant-text mt-2 text-4xl uppercase text-[#1B4332] sm:text-6xl"
          >
            {uiLabels.achievementsHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {achievementsAndTraining.map((item, idx) => (
              <article
                key={item.id}
                data-c-anim
                className={`flex flex-col justify-between rounded-md border bg-[#FAF8F4]/90 p-6 shadow-sm transition-all duration-300 hover:shadow-md sm:p-8 ${
                  idx === 0 ? 'border-[#C86D3B]' : 'border-[#1B4332]'
                }`}
              >
                <div>
                  <div className="flex items-start gap-4">
                    <img
                      src={item.organizerLogo}
                      alt={item.organizer}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] p-1 object-contain"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="inline-block rounded border border-[#2D6A4F] bg-[#EDF2EE] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#B25624]">
                        {item.roleOrBadge}  •  {item.period}
                      </span>
                      <h3 className="mt-2 text-lg font-extrabold text-[#111513] sm:text-xl">
                        {item.program}
                      </h3>
                      <p className="text-xs font-semibold text-[#4A534E] sm:text-sm">
                        {item.organizer}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-sm leading-relaxed sm:text-[15px]">
                        <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#C86D3B]" />
                        <RichBoldText text={bullet} />
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.techStack.map((tk) => (
                      <TechStackChip key={tk} techKey={tk} compact />
                    ))}
                  </div>
                </div>

                {/* Variable-Aspect Documentation Frames */}
                <div className="mt-6">
                  {item.documentation.length === 1 ? (
                    <AdaptivePhotoFrame media={item.documentation[0]} />
                  ) : (
                    <div className="grid grid-cols-12 gap-3">
                      <div className="col-span-6">
                        <AdaptivePhotoFrame media={item.documentation[0]} className="h-full" />
                      </div>
                      <div className="col-span-6">
                        <AdaptivePhotoFrame media={item.documentation[1]} className="h-full" />
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAGIAN 6.1: OFFICIAL CERTIFICATIONS & CREDENTIALS
         ===================================================================== */}
      <section
        id="certifications"
        data-cred-section
        className="border-b border-[#C5BEB0] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <p data-c-anim className="font-mono text-xs font-bold tracking-widest text-[#B25624]">
            {uiLabels.certsSectionTag}
          </p>
          <h2
            data-c-anim
            className="poster-giant-text mt-2 text-4xl uppercase text-[#1B4332] sm:text-6xl"
          >
            {uiLabels.certsHeading}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <article
                key={cert.id}
                data-c-anim
                className={`grid grid-cols-1 gap-5 rounded-md border bg-[#FAF8F4]/92 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:grid-cols-12 ${
                  idx === 0 ? 'border-[#C86D3B]' : 'border-[#C5BEB0]'
                }`}
              >
                <div className="sm:col-span-5">
                  <AdaptivePhotoFrame media={cert.certificateImage} className="h-full" />
                </div>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <img
                        src={cert.issuerLogo}
                        alt={cert.issuer}
                        loading="lazy"
                        className="h-7 w-7 rounded border border-[#C5BEB0] bg-[#FAF8F4] p-0.5 object-contain"
                      />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#B25624]">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-extrabold text-[#111513] sm:text-lg">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#4A534E] sm:text-sm">
                      {cert.issuer}
                    </p>

                    {/* Light Bordered Mini Tech Stack Icons */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {cert.techStack.map((tk) => {
                        const tObj = TECH_LOGOS[tk];
                        if (!tObj) return null;
                        return (
                          <span
                            key={tk}
                            title={tObj.name}
                            className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#C5BEB0] bg-[#F4F1EA]"
                          >
                            <img src={tObj.logo} alt={tObj.name} loading="lazy" className="h-4 w-4 object-contain" />
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 pt-2">
                    <a
                      href={cert.verifyUrl.startsWith('http') ? cert.verifyUrl : profile.contacts.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#1B4332] underline decoration-[#C86D3B] decoration-2 underline-offset-4 transition-colors hover:text-[#B25624]"
                    >
                      <span>{cert.verifyLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C86D3B]" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAGIAN 6.2: THANK YOU / LET'S WORK TOGETHER CLOSING POSTER STAGE
         ===================================================================== */}
      <section data-cred-section data-closing-stage className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="relative overflow-hidden rounded-md border border-[#C5BEB0] bg-gradient-to-b from-[#ECE7DA]/65 via-[#F4F1EA] to-[#FAF8F4] px-6 pb-8 pt-12 sm:px-10 sm:pt-16">
            {/* Giant Full-Bleed THANK YOU */}
            <h2
              data-closing-giant
              data-c-anim
              className="poster-giant-text pointer-events-none select-none text-center text-[17vw] uppercase text-[#1B4332] sm:text-[14vw] xl:text-[178px]"
            >
              {closing.giantTitle}
            </h2>

            <div className="relative z-10 -mt-6 grid grid-cols-1 items-end gap-8 sm:-mt-14 lg:grid-cols-12">
              {/* Bottom Left Direct Contact Directory */}
              <div data-c-anim className="space-y-2.5 lg:col-span-4">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B25624]">
                  {uiLabels.closingConnectLabel}
                </p>
                {contactDirectory.map((fc) => (
                  <div key={fc.prefix} className="flex items-center gap-2.5 text-xs sm:text-sm">
                    <span className="w-12 shrink-0 font-mono font-bold text-[#B25624]">{fc.prefix}</span>
                    <a
                      href={fc.url}
                      target={fc.url.startsWith('mailto:') ? undefined : '_blank'}
                      rel={fc.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      className="truncate font-semibold text-[#111513] underline decoration-[#C86D3B] underline-offset-4 transition-colors hover:text-[#1B4332]"
                    >
                      {fc.text}
                    </a>
                  </div>
                ))}
              </div>

              {/* Center Closing Cutout Portrait */}
              <div data-c-anim className="mx-auto flex max-w-[270px] justify-center lg:col-span-4">
                <img
                  src={closing.cutoutPortrait.src}
                  alt={closing.cutoutPortrait.alt}
                  loading="lazy"
                  className="max-h-[360px] w-auto object-contain drop-shadow-[0_16px_28px_rgba(27,67,50,0.14)]"
                />
              </div>

              {/* Bottom Right CTA Headline */}
              <div data-c-anim className="text-left lg:col-span-4 lg:text-right">
                <p className="poster-giant-text whitespace-pre-line text-4xl uppercase text-[#1B4332] sm:text-5xl">
                  {closing.ctaHeadline}
                </p>
                <p className="mt-3 text-xs leading-relaxed sm:text-sm">
                  <RichBoldText text={closing.ctaSubtext} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
