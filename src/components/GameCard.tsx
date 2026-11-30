import { ArrowUpRight, Clock, Ruler, Users } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'
import { accentStyle, type Game } from '../data/games'
import { useI18n } from '../i18n/context'
import { fmt, pad2 } from '../lib/format'
import { Scene } from './scenes/Scene'

/** Большая карточка игры в каталоге. Вся карточка кликабельна. */
export function GameCard({ game: g, number }: { game: Game; number: number }) {
  const { L, game, money } = useI18n()
  const tx = game(g.id)

  const meta = [
    { Icon: Users, text: `${g.players.min}–${g.players.max} ${L.units.people}` },
    { Icon: Clock, text: `${g.duration.min}–${g.duration.max} ${L.units.min}` },
    { Icon: Ruler, text: fmt(L.game.spaceValue, { n: g.space }) },
  ]

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={accentStyle(g)}
      className="group hover-lift relative flex flex-col rounded-4xl bg-white p-2 shadow-[0_1px_0_rgb(0_0_0/0.04),0_20px_50px_-30px_rgb(22_20_42/0.35)] ring-1 ring-line transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_var(--accent)]"
    >
      <div className="scene-grid relative aspect-[3/2] overflow-hidden rounded-[1.6rem]">
        <Scene name={g.scene} label={tx.name} className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]" />
        <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 font-display text-sm font-bold text-ink shadow-sm">
          {pad2(number)}
        </span>
        <div className="absolute top-4 right-4 flex flex-wrap justify-end gap-1.5">
          {g.categories.map((c) => (
            <span key={c} className="rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ink backdrop-blur">
              {L.categories[c]}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pt-6 pb-4 md:px-6 md:pt-7 md:pb-5">
        <h3 className="font-display text-2xl font-bold tracking-tight text-text md:text-[1.75rem]">
          {/* растягиваем ссылку на всю карточку */}
          <Link to={`/game/${g.id}`} className="outline-none after:absolute after:inset-0 after:rounded-4xl focus-visible:after:ring-4 focus-visible:after:ring-sky">
            {tx.name}
          </Link>
        </h3>
        <p className="mt-2 font-semibold text-accent-ink">{tx.tagline}</p>
        <p className="mt-3 text-muted">{tx.short}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {meta.map(({ Icon, text }) => (
            <li key={text} className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-sm font-medium text-text/80">
              <Icon className="size-4 text-accent-ink" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <p className="leading-tight">
            <span className="text-sm text-muted">{L.card.from} </span>
            <strong className="font-display text-2xl font-bold text-text">{money(g.price.from)}</strong>
            <span className="mt-1 block text-sm text-muted">{fmt(L.card.upTo, { n: g.price.groupUpTo })}</span>
          </p>
          <span
            aria-hidden="true"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink pr-2 pl-5 text-sm font-semibold text-white transition-colors duration-300 group-hover:bg-accent"
          >
            {L.card.more}
            <span className="grid size-8 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
          </span>
        </div>
      </div>
    </motion.article>
  )
}
