import { ArrowUp, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { SITE } from '../../config/site'
import { GAMES } from '../../data/games'
import { useI18n } from '../../i18n/context'
import { scrollToTop } from '../../lib/scroll'
import { useSectionNav } from '../../lib/useSectionNav'
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from '../ui/BrandIcons'
import { Logo } from '../ui/Logo'
import { LangSwitch } from './LangSwitch'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { L, game } = useI18n()
  const goTo = useSectionNav()
  const c = SITE.contacts
  const socials = [
    c.telegram && { href: c.telegram, label: 'Telegram', Icon: TelegramIcon },
    c.whatsapp && { href: c.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon },
    c.instagram && { href: c.instagram, label: 'Instagram', Icon: InstagramIcon },
  ].filter((x) => !!x)

  const linkCls = 'text-white/60 transition-colors hover:text-white'
  const titleCls = 'mb-4 text-xs font-bold tracking-[0.16em] text-white/40 uppercase'

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="noise absolute inset-0" />
      <div className="wrap relative pt-20 pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div className="max-w-sm">
            <Link to="/" className="group inline-flex rounded-full" onClick={() => scrollToTop(false)}>
              <Logo brand={SITE.brand} />
            </Link>
            <p className="mt-5 text-white/60">{L.footer.tagline}</p>
            <LangSwitch className="mt-6 w-fit" />
          </div>

          <div>
            <p className={titleCls}>{L.nav.games}</p>
            <ul className="space-y-3">
              {GAMES.map((g) => (
                <li key={g.id}>
                  <Link to={`/game/${g.id}`} className={linkCls}>{game(g.id).name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={titleCls}>{L.footer.nav}</p>
            <ul className="space-y-3">
              {(['how', 'faq', 'contact'] as const).map((id) => (
                <li key={id}>
                  <button type="button" onClick={() => goTo(id)} className={linkCls}>{L.nav[id]}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={titleCls}>{L.footer.contacts}</p>
            <ul className="space-y-3">
              {c.phone && (
                <li>
                  <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className={`${linkCls} inline-flex items-center gap-2`}>
                    <Phone className="size-4" aria-hidden="true" />{c.phone}
                  </a>
                </li>
              )}
              {c.email && (
                <li>
                  <a href={`mailto:${c.email}`} className={`${linkCls} inline-flex items-center gap-2`}>
                    <Mail className="size-4" aria-hidden="true" />{c.email}
                  </a>
                </li>
              )}
            </ul>
            <div className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full bg-white/8 text-white/80 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white hover:text-ink"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center">
          <span>© {YEAR} {SITE.brand}. {L.footer.rights}</span>
          <button type="button" onClick={() => scrollToTop()} className="inline-flex items-center gap-2 transition-colors hover:text-white">
            {L.footer.top}
            <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Огромный логотип-надпись по низу */}
      <div aria-hidden="true" className="pointer-events-none relative -mb-[0.22em] text-center font-display text-[clamp(3rem,22vw,20rem)] leading-none font-bold tracking-tighter whitespace-nowrap select-none">
        <span className="text-gradient opacity-90">{SITE.brand}</span>
      </div>
    </footer>
  )
}
