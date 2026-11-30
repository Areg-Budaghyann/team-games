import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState, type MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'
import { SITE } from '../../config/site'
import { useI18n } from '../../i18n/context'
import { cn } from '../../lib/format'
import { scrollToTop } from '../../lib/scroll'
import { useSectionNav } from '../../lib/useSectionNav'
import { btn } from '../ui/button'
import { Logo } from '../ui/Logo'
import { LangSwitch } from './LangSwitch'

const NAV = [
  ['games', 'games'],
  ['how', 'how'],
  ['faq', 'faq'],
  ['contact', 'contact'],
] as const

export function Header() {
  const { L } = useI18n()
  const goTo = useSectionNav()
  const location = useLocation()
  // Меню помнит, на какой странице его открыли: при переходе на другую страницу оно само закрыто
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === location.pathname
  const setOpen = (v: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof v === 'function' ? v(open) : v
    setOpenOn(next ? location.pathname : null)
  }
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12))

  // Escape закрывает меню; пока меню открыто — страница не прокручивается
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const onLogo = (e: MouseEvent) => {
    setOpen(false)
    if (location.pathname === '/') {
      e.preventDefault()
      scrollToTop()
    }
  }

  const go = (id: string) => {
    setOpen(false)
    // даём меню закрыться, чтобы прокрутка не конфликтовала с блокировкой страницы
    requestAnimationFrame(() => goTo(id))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[max(12px,env(safe-area-inset-top))]">
      <div className="wrap">
        <div
          className={cn(
            'relative flex h-16 items-center gap-3 rounded-full border pr-2 pl-5 text-white transition-[background-color,box-shadow,border-color] duration-500',
            scrolled || open
              ? 'border-white/10 bg-ink/80 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl'
              : 'border-white/8 bg-ink/40 backdrop-blur-md',
          )}
        >
          <Link to="/" onClick={onLogo} className="group mr-auto shrink-0 rounded-full" aria-label={`${SITE.brand} — ${L.nav.home}`}>
            <Logo brand={SITE.brand} />
          </Link>

          <nav aria-label={L.footer.nav} className="hidden items-center gap-1 lg:flex">
            {NAV.map(([id, key]) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                className="rounded-full px-4 py-2 text-[15px] font-medium text-white/75 transition-colors hover:bg-white/8 hover:text-white"
              >
                {L.nav[key]}
              </button>
            ))}
          </nav>

          <LangSwitch className="max-sm:hidden" />
          <button type="button" onClick={() => go('contact')} className={btn('primary', 'sm', 'max-sm:hidden')}>
            {L.nav.book}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? L.nav.close : L.nav.menu}
            className="grid size-12 place-items-center rounded-full bg-white/8 transition-colors hover:bg-white/15 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 -z-10 overflow-y-auto bg-ink/96 backdrop-blur-xl lg:hidden"
          >
            <div className="wrap flex min-h-full flex-col pt-28 pb-10">
              <nav aria-label={L.footer.nav} className="flex flex-col">
                {NAV.map(([id, key], i) => (
                  <motion.button
                    key={id}
                    type="button"
                    onClick={() => go(id)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-between border-b border-white/10 py-5 text-left font-display text-3xl font-semibold text-white"
                  >
                    {L.nav[key]}
                    <span className="text-sm font-sans font-medium text-white/35">0{i + 1}</span>
                  </motion.button>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mt-auto flex flex-col gap-4 pt-10"
              >
                <LangSwitch className="self-start" />
                <button type="button" onClick={() => go('contact')} className={btn('primary', 'lg', 'w-full')}>
                  {L.nav.book}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
