import { ArrowRight, Trophy } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { GameCard } from '../../components/GameCard'
import { Prop } from '../../components/scenes/Scene'
import { btn } from '../../components/ui/button'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { CATEGORIES, GAMES, type CategoryFilter } from '../../data/games'
import { useI18n } from '../../i18n/context'
import { cn } from '../../lib/format'
import { useSectionNav } from '../../lib/useSectionNav'

/** Показываем только категории, в которых есть хотя бы одна игра */
const FILTERS = CATEGORIES.filter((c) => c === 'all' || GAMES.some((g) => (g.categories as readonly string[]).includes(c)))

function Filters({ value, onChange }: { value: CategoryFilter; onChange: (c: CategoryFilter) => void }) {
  const { L } = useI18n()
  return (
    <div role="group" aria-label={L.gamesSection.filterLabel} className="flex flex-wrap gap-1 self-start rounded-full bg-white p-1.5 ring-1 ring-line lg:self-auto">
      {FILTERS.map((c) => {
        const active = c === value
        return (
          <button
            key={c}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(c)}
            className={cn('relative rounded-full px-4 py-2 text-sm font-semibold transition-colors', active ? 'text-white' : 'text-muted hover:text-text')}
          >
            {active && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 450, damping: 36 }} />
            )}
            <span className="relative">{L.categories[c]}</span>
          </button>
        )
      })}
    </div>
  )
}

export function GamesSection() {
  const { L } = useI18n()
  const goTo = useSectionNav()
  const [filter, setFilter] = useState<CategoryFilter>('all')
  const visible = GAMES.filter((g) => filter === 'all' || (g.categories as readonly string[]).includes(filter))

  return (
    <section id="games" aria-labelledby="games-title" className="relative bg-paper pt-28 pb-24 md:pt-36 md:pb-32">
      <div aria-hidden="true" className="dots absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]" />
      <div className="wrap relative">
        <SectionHeading
          id="games-title"
          eyebrow={L.gamesSection.eyebrow}
          title={L.gamesSection.title}
          text={L.gamesSection.text}
          aside={<Filters value={filter} onChange={setFilter} />}
        />

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:gap-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((g) => (
              <GameCard key={g.id} game={g} number={GAMES.indexOf(g) + 1} />
            ))}
          </AnimatePresence>
        </motion.div>
        {!visible.length && <p className="py-12 text-center text-muted">{L.gamesSection.empty}</p>}

        {/* Турнир из нескольких игр */}
        <Reveal className="relative mt-10 overflow-hidden rounded-4xl bg-ink p-8 text-white md:mt-14 md:p-12">
          <div aria-hidden="true" className="absolute -top-24 -right-24 size-80 rounded-full bg-[#FF3D81] opacity-40 blur-[90px]" />
          <div aria-hidden="true" className="absolute -bottom-32 left-10 size-80 rounded-full bg-[#7C5CFF] opacity-40 blur-[90px]" />
          <div aria-hidden="true" className="noise absolute inset-0" />
          <Prop name="domino" className="pointer-events-none absolute -right-2 -bottom-4 hidden size-40 rotate-6 opacity-95 md:block lg:right-[18rem]" />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
            <span className="bg-brand-gradient grid size-16 shrink-0 place-items-center rounded-2xl shadow-lg">
              <Trophy className="size-8" aria-hidden="true" />
            </span>
            <div className="max-w-xl flex-1">
              <h3 className="h3 text-2xl md:text-3xl">{L.bundle.title}</h3>
              <p className="mt-2 text-white/70">{L.bundle.text}</p>
            </div>
            <button type="button" onClick={() => goTo('contact', { game: 'bundle' })} className={btn('light', 'lg', 'relative self-start md:self-center')}>
              {L.bundle.cta}
              <ArrowRight className="size-5 group-hover/btn:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
