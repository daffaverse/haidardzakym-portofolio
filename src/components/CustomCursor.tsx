import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

/**
 * Kinetic Architectural Custom Cursor (GSAP quickTo — 120fps GPU transforms)
 * - Velocity-reactive stretch & angle when moving across the canvas
 * - Expands into an interactive Burnished Copper halo + action label over links & project thumbnails
 * - Automatically disabled on touch devices and prefers-reduced-motion
 */
function detectDesktopCursorSupport(): boolean {
  if (typeof window === 'undefined') return false;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const printMode = new URLSearchParams(window.location.search).get('print') === 'true';
  return finePointer && !reducedMotion && !printMode;
}

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const [enabled] = useState<boolean>(detectDesktopCursorSupport);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add('custom-cursor-ready');

    return () => {
      document.body.classList.remove('custom-cursor-ready');
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current || !haloRef.current) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const halo = haloRef.current;

    gsap.set([dot, ring, halo], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.07, ease: 'power3' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.07, ease: 'power3' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3' });
    const haloX = gsap.quickTo(halo, 'x', { duration: 0.55, ease: 'power3' });
    const haloY = gsap.quickTo(halo, 'y', { duration: 0.55, ease: 'power3' });

    let prevX = window.innerWidth / 2;
    let prevY = window.innerHeight / 2;
    let visible = false;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    let hoveringInteractive = false;

    const handleMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, ring, halo], { autoAlpha: 1, duration: 0.25 });
      }

      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      haloX(e.clientX);
      haloY(e.clientY);

      // Kinetic velocity stretch when moving briskly (while not locked onto a label badge)
      const speed = Math.hypot(dx, dy);
      if (!hoveringInteractive && speed > 2) {
        const stretch = Math.min(0.36, speed * 0.009);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        gsap.to(ring, {
          rotation: angle,
          scaleX: 1 + stretch,
          scaleY: 1 - stretch * 0.55,
          duration: 0.14,
          overwrite: 'auto',
        });

        if (settleTimer) clearTimeout(settleTimer);
        settleTimer = setTimeout(() => {
          if (!hoveringInteractive) {
            gsap.to(ring, {
              scaleX: 1,
              scaleY: 1,
              rotation: 0,
              duration: 0.35,
              ease: 'elastic.out(1, 0.5)',
              overwrite: 'auto',
            });
          }
        }, 70);
      }

      const target = e.target as HTMLElement | null;
      const labeledEl = target?.closest('[data-cursor-label]') as HTMLElement | null;
      const interactiveEl = target?.closest(
        'a, button, [role="button"], [data-cursor-hover="true"]'
      ) as HTMLElement | null;

      if (labeledEl) {
        const nextLabel = labeledEl.getAttribute('data-cursor-label') || '';
        hoveringInteractive = true;
        setIsHovering(true);
        setCursorLabel(nextLabel);
        gsap.to(ring, {
          scaleX: 2.05,
          scaleY: 2.05,
          rotation: 0,
          duration: 0.28,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        gsap.to(dot, { scale: 0.3, duration: 0.2, overwrite: 'auto' });
      } else if (interactiveEl) {
        hoveringInteractive = true;
        setIsHovering(true);
        setCursorLabel('');
        gsap.to(ring, {
          scaleX: 1.45,
          scaleY: 1.45,
          rotation: 45,
          duration: 0.25,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        gsap.to(dot, { scale: 1.35, duration: 0.2, overwrite: 'auto' });
      } else if (hoveringInteractive) {
        hoveringInteractive = false;
        setIsHovering(false);
        setCursorLabel('');
        gsap.to(ring, {
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          duration: 0.3,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        gsap.to(dot, { scale: 1, duration: 0.2, overwrite: 'auto' });
      }
    };

    const handleDown = () => {
      gsap.fromTo(
        halo,
        { scale: 0.7, opacity: 0.65 },
        { scale: 2.2, opacity: 0, duration: 0.48, ease: 'power2.out', overwrite: 'auto' }
      );
      gsap.to(dot, { scale: 0.65, duration: 0.1 });
    };

    const handleUp = () => {
      gsap.to(dot, { scale: hoveringInteractive ? 1.2 : 1, duration: 0.2 });
    };

    const handleLeave = () => {
      visible = false;
      gsap.to([dot, ring, halo], { autoAlpha: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      if (settleTimer) clearTimeout(settleTimer);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden" aria-hidden="true">
      {/* Soft Trailing Ambient Copper Halo */}
      <div
        ref={haloRef}
        className="fixed left-0 top-0 h-14 w-14 rounded-full border border-[#C86D3B]/35 bg-[#C86D3B]/10 opacity-0"
      />

      {/* Kinetic Architectural Outer Ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 ${
          cursorLabel
            ? 'border-[#C86D3B] bg-[#1B4332]/92 shadow-lg'
            : isHovering
              ? 'border-[#C86D3B] bg-[#C86D3B]/12'
              : 'border-[#1B4332]/75 bg-[#FAF8F4]/25 backdrop-blur-[1px]'
        }`}
      >
        {/* Subtle crosshair ticks when idle */}
        {!cursorLabel && (
          <>
            <span className="absolute -top-1 h-1.5 w-[1.5px] bg-[#C86D3B]" />
            <span className="absolute -bottom-1 h-1.5 w-[1.5px] bg-[#C86D3B]" />
            <span className="absolute -left-1 h-[1.5px] w-1.5 bg-[#C86D3B]" />
            <span className="absolute -right-1 h-[1.5px] w-1.5 bg-[#C86D3B]" />
          </>
        )}

        {cursorLabel && (
          <span className=" scale-50 whitespace-nowrap font-mono text-[9px] font-bold tracking-wider text-[#FAF8F4]">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Precision Inner Copper Core */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2.5 w-2.5 rotate-45 rounded-[1px] bg-[#C86D3B] shadow-[0_0_8px_rgba(200,109,59,0.55)]"
      />
    </div>
  );
}
