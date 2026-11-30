import { motion } from 'motion/react'
import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'
import { useI18n } from '../../i18n/context'
import { scrollToElement } from '../../lib/scroll'
import type { NavState } from '../../lib/useSectionNav'
import { Footer } from './Footer'
import { Header } from './Header'

/** При переходе между страницами: наверх, либо к секции, о которой попросили (state.scrollTo) */
function useScrollManager() {
  const location = useLocation()
  const navigate = useNavigate()
  // true — следующий переход сделали мы сами (очистка state), прокрутку не трогаем
  const skipNext = useRef(false)

  useLayoutEffect(() => {
    if (skipNext.current) {
      skipNext.current = false
      return
    }
    const target = (location.state as NavState | null)?.scrollTo
    const el = target ? document.getElementById(target) : null
    if (el) {
      scrollToElement(el, false)
      // убираем state, чтобы при обновлении страницы не прыгать к секции снова
      skipNext.current = true
      navigate(location.pathname + location.search, { replace: true, state: null })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key])
}

export function Layout() {
  const { L } = useI18n()
  const location = useLocation()
  useScrollManager()

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold text-ink shadow-lg transition-transform focus:translate-y-0"
      >
        {L.nav.skip}
      </a>
      <Header />
      <motion.main
        id="main"
        tabIndex={-1}
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="overflow-x-clip outline-none"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </>
  )
}
