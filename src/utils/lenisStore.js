export const lenisRef = { current: null };

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToSection(id, options = {}) {
  const el = document.getElementById(id);
  if (!el) return;

  const { updateHash = true } = options;
  const reduced = prefersReducedMotion();

  if (lenisRef.current && !reduced) {
    // scroll-padding-top on <html> is already subtracted by Lenis internally
    lenisRef.current.scrollTo(el, {
      offset: 0,
      duration: 0.9,
      lock: false,
    });
  } else {
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }

  if (updateHash && typeof window !== 'undefined' && window.history?.replaceState) {
    const nextHash = id === 'hero' ? window.location.pathname + window.location.search : `#${id}`;
    window.history.replaceState(null, '', nextHash);
  }
}
