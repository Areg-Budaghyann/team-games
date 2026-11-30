export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** Высота плавающей шапки + небольшой отступ */
const HEADER_OFFSET = 96

export function scrollToElement(el: Element, smooth = true) {
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET)
  window.scrollTo({ top, behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'instant' })
}

export function scrollToTop(smooth = true) {
  window.scrollTo({ top: 0, behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'instant' })
}
