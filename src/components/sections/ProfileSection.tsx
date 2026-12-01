import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ExternalLink, Mail, Phone } from 'lucide-react';
import { usePortfolioLang } from '../../context/LanguageContext';
import { TECH_LOGOS } from '../../data/portfolioData';
import { AdaptivePhotoFrame, RichBoldText, TechStackChip } from '../ui/PortfolioPrimitives';
import { shouldSkipMotion, useScrollReveal } from '../../hooks/useScrollReveal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProfileSection() {
  const { data } = usePortfolioLang();
  const containerRef = useRef<HTMLElement>(null);
  const { profile, uiLabels } = data;
  const { education, skills } = profile;

  useScrollReveal(containerRef, [{ container: '[data-profile-block]', items: '[data-anim]' }]);

  useGSAP(
    () => {
      if (shouldSkipMotion()) return;

      gsap.to('[data-profile-ring]', {
        rotation: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section id="profile" ref={containerRef} className="border-b border-[#C5BEB0]">
      {/* =====================================================================
          SUB-SLIDE 2.1: ABOUT ME & BIODATA
         ===================================================================== */}
      <div
        data-profile-block
        className="mx-auto max-w-7xl border-b border-[#C5BEB0]/75 px-4 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-14"
      >
        <p data-anim data-anchor className="font-mono text-xs font-bold tracking-widest text-[#B25624]">
          {uiLabels.aboutSectionTag}
        </p>

        <div className="mt-4 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Bio Copy */}
          <div className="lg:col-span-7">
            <h2
              data-anim
              className="poster-giant-text whitespace-pre-line text-5xl uppercase text-[#1B4332] sm:text-7xl"
            >
              {profile.greetingHeadline}
            </h2>

            <div data-anim className="mt-4 h-1.5 w-24 bg-[#C86D3B]" />

            <p data-anim className="mt-6 text-base leading-relaxed sm:text-lg">
              <RichBoldText text={profile.summaryParagraph} />
            </p>

            {/* Quick Biodata Rows (100% Light Bordered Cards) */}
            <div className="mt-7 space-y-2.5">
              {profile.biodataQuickFacts.map((fact) => (
                <div
                  key={fact.label}
                  data-anim
                  className="flex flex-col gap-1 rounded-md border border-[#C5BEB0] bg-[#FAF8F4]/85 px-4 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                >
                  <span className="w-40 shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-[#B25624]">
                    {fact.label}
                  </span>
                  <span className="text-sm">
                    <RichBoldText text={fact.value} />
                  </span>
                </div>
              ))}
            </div>

            {/* Contact Pill Links */}
            <div data-anim className="mt-7 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <a
                href={profile.contacts.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#1B4332] bg-[#FAF8F4] px-3.5 py-2 font-semibold text-[#1B4332] transition-all hover:-translate-y-0.5 hover:bg-[#1B4332] hover:text-[#FAF8F4]"
              >
                <span>in/{profile.contacts.linkedinLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.contacts.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] px-3.5 py-2 font-semibold text-[#111513] transition-all hover:-translate-y-0.5 hover:border-[#C86D3B]"
              >
                <span>github/{profile.contacts.githubLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#C86D3B]" />
              </a>
              <a
                href={`mailto:${profile.contacts.email}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] px-3.5 py-2 font-semibold text-[#111513] transition-all hover:-translate-y-0.5 hover:border-[#C86D3B]"
              >
                <Mail className="h-3.5 w-3.5 text-[#C86D3B]" />
                <span>{profile.contacts.email}</span>
              </a>
              <a
                href={profile.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] px-3.5 py-2 font-semibold text-[#111513] transition-all hover:-translate-y-0.5 hover:border-[#C86D3B]"
              >
                <Phone className="h-3.5 w-3.5 text-[#1B4332]" />
                <span>{profile.contacts.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Cutout Portrait with Light Architectural Rings */}
          <div data-anim className="relative mx-auto flex max-w-sm items-center justify-center lg:col-span-5">
            <div
              data-profile-ring
              className="pointer-events-none absolute h-72 w-72 rounded-full border-2 border-dashed border-[#1B4332]/45 bg-[#EDF2EE]/80 sm:h-80 sm:w-80"
            />
            <div className="pointer-events-none absolute h-60 w-60 rounded-full border border-[#C86D3B] bg-[#FAF8F4]/60 sm:h-64 sm:w-64" />
            <img
              src={profile.aboutCutout.src}
              alt={profile.aboutCutout.alt}
              className="relative z-10 max-h-[430px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(27,67,50,0.14)]"
            />
          </div>
        </div>
      </div>

      {/* =====================================================================
          SUB-SLIDE 2.2: FORMAL EDUCATION (UNS ONLY — NO SMA)
         ===================================================================== */}
      <div
        data-profile-block
        className="mx-auto max-w-7xl border-b border-[#C5BEB0]/75 px-4 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-14"
      >
        <p data-anim className="font-mono text-xs font-bold tracking-widest text-[#B25624]">
          {uiLabels.eduSectionTag}
        </p>

        <div className="mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Variable-Aspect Documentation Bento Collage */}
          <div data-anim className="grid grid-cols-2 gap-3.5 lg:col-span-5">
            <div className="col-span-2">
              <AdaptivePhotoFrame media={education.documentation[0]} badge="UNS // CAMPUS" />
            </div>
            <AdaptivePhotoFrame
              media={education.documentation[1]}
              badge="PUBLICATION ->"
              href={education.publicationUrl}
              cursorLabel="READ PAPER"
            />
            <div className="flex flex-col gap-3.5">
              <AdaptivePhotoFrame media={education.documentation[2]} badge="INFORMATICS" />
              <AdaptivePhotoFrame media={education.documentation[3]} badge="THESIS" />
            </div>
          </div>

          {/* Right University Details */}
          <div className="lg:col-span-7">
            <h2 data-anim className="poster-giant-text text-5xl uppercase text-[#1B4332] sm:text-7xl">
              {uiLabels.eduHeading}
            </h2>

            <div data-anim className="mt-6 flex items-start gap-4 border-b-2 border-[#1B4332] pb-4">
              <img
                src={education.logo}
                alt={education.institution}
                className="h-16 w-16 shrink-0 rounded-md border border-[#C5BEB0] bg-[#FAF8F4] p-1.5 object-contain"
              />
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-[#111513] sm:text-2xl">
                  {education.institution}
                </h3>
                <p className="mt-0.5 text-sm sm:text-base">
                  <RichBoldText
                    text={`**${education.degree}**  |  ${education.gpaLabel} **${education.gpa}**`}
                  />
                </p>
                <p className="mt-1 font-mono text-xs font-bold text-[#B25624]">{education.period}</p>
              </div>
            </div>

            {/* Featured Scientific Publication Callout (Light Sage-Ivory Card + Copper Left Accent) */}
            <a
              data-anim
              href={education.publicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label="READ PAPER"
              className="group mt-6 block rounded-md border border-[#2D6A4F] border-l-4 border-l-[#C86D3B] bg-[#EDF2EE]/85 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1B4332] hover:shadow-md"
            >
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#B25624]">
                {uiLabels.eduPublicationBadge}
              </p>
              <p className="mt-1.5 flex items-start justify-between gap-3 text-base font-bold text-[#1B4332] sm:text-lg">
                <span>{education.publicationTitle}</span>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[#C86D3B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </p>
            </a>

            {/* Bullet Highlights */}
            <ul className="mt-6 space-y-3">
              {education.highlights.map((item, idx) => (
                <li key={idx} data-anim className="flex items-start gap-3 text-sm sm:text-base">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#C86D3B]" />
                  <RichBoldText text={item} />
                </li>
              ))}
            </ul>

            {/* Core Academic & Research Tools (Light Translucent Bordered Tech Chips!) */}
            <div data-anim className="mt-7">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4A534E]">
                {uiLabels.eduToolsLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {education.techStack.map((tk) => (
                  <TechStackChip key={tk} techKey={tk} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SUB-SLIDE 2.3: PERSONAL & TECHNICAL SKILLS + 15 TECH LOGO GRID
         ===================================================================== */}
      <div data-profile-block className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-14">
        <div className="text-center">
          <p data-anim className="font-mono text-xs font-bold tracking-widest text-[#B25624]">
            {uiLabels.skillsSectionTag}
          </p>
          <h2 data-anim className="poster-giant-text mt-2 text-4xl uppercase text-[#1B4332] sm:text-6xl">
            {uiLabels.skillsHeading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Cutout Portrait */}
          <div data-anim className="mx-auto flex max-w-[260px] justify-center lg:col-span-3">
            <img
              src={skills.cutoutPortrait.src}
              alt={skills.cutoutPortrait.alt}
              className="max-h-[420px] w-auto object-contain drop-shadow-[0_14px_24px_rgba(27,67,50,0.12)]"
            />
          </div>

          {/* Center 3x5 Official Tech Stack Logo Grid (Light Translucent Bordered Cards) */}
          <div data-anim className="lg:col-span-4">
            <h3 className="mb-4 text-center font-mono text-xs font-bold uppercase tracking-widest text-[#B25624]">
              {uiLabels.toolsGridHeading}
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
              {skills.featuredToolKeys.map((key) => {
                const tech = TECH_LOGOS[key];
                return (
                  <div
                    key={key}
                    data-cursor-hover="true"
                    className="group flex flex-col items-center justify-center rounded-md border border-[#C5BEB0] bg-[#FAF8F4]/85 p-3 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#1B4332] hover:bg-[#FAF8F4] hover:shadow-sm"
                  >
                    <img
                      src={tech.logo}
                      alt={tech.name}
                      className="h-8 w-8 object-contain transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="mt-2 font-sans text-[11px] font-bold text-[#111513]">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Technical & Soft Skills Light Cards */}
          <div className="space-y-5 lg:col-span-5">
            <div
              data-anim
              className="rounded-md border border-[#1B4332] bg-[#EDF2EE]/80 p-6 shadow-[0_2px_10px_rgba(27,67,50,0.04)]"
            >
              <h3 className="font-sans text-sm font-extrabold uppercase tracking-widest text-[#1B4332]">
                {uiLabels.techSkillsCardHeading}
              </h3>
              <div className="mt-4 space-y-3.5">
                {skills.technicalGroups.map((grp) => (
                  <div key={grp.group} className="border-l-2 border-[#C86D3B] pl-3">
                    <p className="font-mono text-xs font-bold uppercase text-[#111513]">{grp.group}</p>
                    <p className="mt-0.5 text-xs leading-relaxed sm:text-sm">
                      <RichBoldText text={grp.items.join('  •  ')} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-anim
              className="rounded-md border border-[#C86D3B] bg-[#FAF8F4]/90 p-6 shadow-[0_2px_10px_rgba(17,21,19,0.03)]"
            >
              <h3 className="font-sans text-sm font-extrabold uppercase tracking-widest text-[#B25624]">
                {uiLabels.softSkillsCardHeading}
              </h3>
              <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {skills.softSkills.map((sk, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#1B4332]" />
                    <RichBoldText text={sk} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
