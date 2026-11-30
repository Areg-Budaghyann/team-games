import { motion } from 'motion/react'
import { useId } from 'react'
import { SITE } from '../../config/site'
import { useI18n } from '../../i18n/context'
import { LOCALES } from '../../i18n/locales'
import { cn } from '../../lib/format'

/** Переключатель языка с «плавающей» подложкой */
export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, L } = useI18n()
  const id = useId()
  const langs = SITE.languages.filter((l) => LOCALES[l.code])
  if (langs.length < 2) return null

  return (
    <div role="group" aria-label={L.nav.language} className={cn('relative flex rounded-full bg-white/8 p-1 ring-1 ring-white/10', className)}>
      {langs.map((l) => {
        const active = l.code === lang
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            title={l.name}
            aria-pressed={active}
            onClick={() => setLang(l.code)}
            className={cn(
              'relative z-10 h-8 min-w-10 rounded-full px-2.5 text-xs font-bold tracking-wider transition-colors',
              active ? 'text-ink' : 'text-white/70 hover:text-white',
            )}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${id}`}
                className="absolute inset-0 -z-10 rounded-full bg-white"
                transition={{ type: 'spring', stiffness: 500, damping: 38 }}
              />
            )}
            {l.label}
          </button>
        )
      })}
    </div>
  )
}
