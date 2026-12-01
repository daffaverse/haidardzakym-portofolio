/**
 * Scrolls so the section's first content line sits right under the sticky header
 * (the empty top padding of each section is tucked beneath the navbar automatically).
 */
export function scrollToSection(id: string, behavior: ScrollBehavior = 'smooth') {
  if (typeof window === 'undefined') return;

  if (id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const section = document.getElementById(id);
  if (!section) return;

  const anchor = (section.querySelector('[data-anchor]') as HTMLElement | null) ?? section;
  const header = document.querySelector('header');
  const headerH = header ? header.getBoundingClientRect().height : 72;
  let offset = 0;
  let node: HTMLElement | null = anchor;
  while (node) {
    offset += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  const y = offset - headerH - 18;

  window.scrollTo({ top: Math.max(0, y), behavior });
}
