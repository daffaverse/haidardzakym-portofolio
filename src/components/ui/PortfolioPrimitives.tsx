import { TECH_LOGOS, type MediaSlot, type TechKey } from '../../data/portfolioData';

interface RichBoldTextProps {
  text: string;
  className?: string;
  strongClassName?: string;
}

/**
 * Parses `**important words**` from `portfolioData.ts` into high-contrast assertive `<strong>` tags.
 */
export function RichBoldText({
  text,
  className = 'text-[#4A534E]',
  strongClassName = 'font-bold text-[#111513]',
}: RichBoldTextProps) {
  const segments = text.split(/(\*\*.*?\*\*)/g).filter(Boolean);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        const isBold = seg.startsWith('**') && seg.endsWith('**');
        if (isBold) {
          return (
            <strong key={idx} className={strongClassName}>
              {seg.slice(2, -2)}
            </strong>
          );
        }
        return <span key={idx}>{seg}</span>;
      })}
    </span>
  );
}

/**
 * Light / Translucent Tech Stack Chip with crisp boundary line & official SVG icon.
 */
export function TechStackChip({ techKey, compact = false }: { techKey: TechKey; compact?: boolean }) {
  const item = TECH_LOGOS[techKey];
  if (!item) return null;

  return (
    <span
      data-cursor-hover="true"
      className={`inline-flex items-center gap-2 rounded-md border border-[#C5BEB0] bg-[#FAF8F4]/80 font-sans font-semibold text-[#111513] shadow-[0_1px_2px_rgba(17,21,19,0.04)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1B4332] hover:bg-[#FAF8F4] ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs sm:text-[13px]'
      }`}
    >
      <img
        src={item.logo}
        alt={item.name}
        className={compact ? 'h-3.5 w-3.5 object-contain' : 'h-4 w-4 object-contain'}
      />
      <span>{item.name}</span>
    </span>
  );
}

/**
 * Variable-aspect documentation frame on a 100% light surface.
 * Landscape/contain slots are locked to 16:9; portrait 3:4; square 1:1 — images are never stretched.
 * Optional `href` turns the whole frame into an external link (opens in a new tab).
 */
export function AdaptivePhotoFrame({
  media,
  className = '',
  badge,
  href,
  cursorLabel,
  fill = false,
}: {
  media: MediaSlot;
  className?: string;
  badge?: string;
  href?: string;
  cursorLabel?: string;
  fill?: boolean;
}) {
  const aspectClass = fill
    ? 'h-full w-full'
    : media.aspectHint === 'portrait'
      ? 'aspect-[3/4]'
      : media.aspectHint === 'square'
        ? 'aspect-square'
        : 'aspect-video';

  const fitClass = media.aspectHint === 'contain' ? 'object-contain p-2' : 'object-cover object-center';

  const inner = (
    <>
      <img
        src={media.src}
        alt={media.alt}
        className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${fitClass}`}
      />
      {badge && (
        <figcaption className="pointer-events-none absolute bottom-2 left-2 rounded border border-[#C5BEB0]/80 bg-[#FAF8F4]/95 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1B4332]">
          {badge}
        </figcaption>
      )}
    </>
  );

  const frameClass = `group relative block overflow-hidden rounded-md border border-[#C5BEB0] bg-[#FAF8F4]/90 transition-all duration-300 hover:border-[#C86D3B] hover:shadow-md ${aspectClass} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        data-cursor-label={cursorLabel ?? 'OPEN ->'}
        className={frameClass}
      >
        <figure className="h-full w-full">{inner}</figure>
      </a>
    );
  }

  return (
    <figure data-cursor-hover="true" className={frameClass}>
      {inner}
    </figure>
  );
}
