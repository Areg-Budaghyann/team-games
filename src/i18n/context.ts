import { createContext, useContext } from 'react'
import type { GameText } from './types'
import type { Locale } from './locales'

export interface I18n {
  /** Код текущего языка: 'ru', 'en' … */
  lang: string
  /** Все тексты текущего языка (типизированы — редактор подсказывает ключи) */
  L: Locale
  setLang: (code: string) => void
  /** Цена в валюте сайта: money(600) → «600 $» / «$600» */
  money: (n: number) => string
  /** Тексты игры по id */
  game: (id: string) => GameText
}

export const I18nContext = createContext<I18n | null>(null)

export function useI18n(): I18n {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n() вызван вне <I18nProvider>')
  return ctx
}
