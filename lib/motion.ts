// Shared motion rules for scroll-triggered reveals.
// Content must be readable the moment it enters the screen, so a reveal starts
// on the first visible pixel, waits at most `maxDelay`, runs at most
// `maxDuration`, and a word-by-word reveal spreads its words over at most
// `maxSpread` in total.

export const SCROLL_REVEAL = { maxDelay: 120, maxDuration: 450, maxSpread: 150 } as const;

export function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Fires `onEnter` once, the first time any pixel of `el` is on screen. */
export function onFirstView(el: Element, onEnter: () => void) {
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      io.disconnect();
      onEnter();
    }
  });
  io.observe(el);
  return () => io.disconnect();
}
