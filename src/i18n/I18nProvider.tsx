import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { SITE } from '../config/site'
import { I18nContext, type I18n } from './context'
import { LOCALES } from './locales'
import type { GameText } from './types'

const STORAGE_KEY = 'site.lang'

function available(): string[] {
  return SITE.languages.map((l) => l.code).filter((c) => LOCALES[c])
}

/** Язык: ?lang=xx → сохранённый выбор → язык браузера → язык по умолчанию */
function detectLang(): string {
  const codes = available()
  const ok = (c: string | null | undefined): c is string => !!c && codes.includes(c)
  try {
    const fromUrl = new URLSearchParams(location.search).get('lang')
    if (ok(fromUrl)) return fromUrl
  } catch { /* ignore */ }
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (ok(saved)) return saved
  } catch { /* localStorage может быть недоступен */ }
  for (const l of navigator.languages ?? [navigator.language]) {
    const c = String(l).slice(0, 2).toLowerCase()
    if (ok(c)) return c
  }
  return ok(SITE.defaultLang) ? SITE.defaultLang : codes[0]
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState(detectLang)

  const setLang = useCallback((code: string) => {
    if (!LOCALES[code]) return
    setLangState(code)
    try { localStorage.setItem(STORAGE_KEY, code) } catch { /* ignore */ }
    try {
      const url = new URL(location.href)
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', code)
        history.replaceState(history.state, '', url)
      }
    } catch { /* ignore */ }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<I18n>(() => {
    const L = LOCALES[lang] ?? LOCALES[SITE.defaultLang]
    const fallback = LOCALES[SITE.defaultLang]
    const tag = SITE.languages.find((l) => l.code === lang)?.locale ?? lang
    let nf: Intl.NumberFormat | null = null
    try {
      nf = new Intl.NumberFormat(tag, { style: 'currency', currency: SITE.currency, maximumFractionDigits: 0 })
    } catch { /* неизвестная валюта — покажем код */ }
    return {
      lang,
      L,
      setLang,
      money: (n) => (nf ? nf.format(n) : `${n} ${SITE.currency}`),
      game: (id) => {
        const games = L.games as Record<string, GameText>
        const base = fallback.games as Record<string, GameText>
        return { ...base[id], ...games[id] }
      },
    }
  }, [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
