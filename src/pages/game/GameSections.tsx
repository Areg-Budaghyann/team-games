import { ArrowRight, ArrowUpRight, Building, Check, Clock, Package, Sparkles, Trophy } from 'lucide-react'
import { motion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { Scene } from '../../components/scenes/Scene'
import { btn } from '../../components/ui/button'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { accentStyle, GAMES, type Game } from '../../data/games'
import { useI18n } from '../../i18n/context'
import type { GameText } from '../../i18n/types'
import { cn, fmt, pad2 } from '../../lib/format'

function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('space-y-3', className)}>
      {items.map((x) => (
        <li key={x} className="flex gap-3">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-white">
            <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  )
}

/* ---------- Суть игры + цена ---------- */

export function GameAbout({ game: g, tx, onBook }: { game: Game; tx: GameText; onBook: () => void }) {
  const { L, money } = useI18n()
  return (
    <section id="about" className="bg-paper py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">{L.game.aboutEyebrow}</p>
          <h2 className="h2 mt-4 text-text">{L.game.aboutTitle}</h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-text/80">
            {tx.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <h3 className="h3 mt-12 text-text">{L.game.skillsTitle}</h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {tx.skills.map((s) => (
              <li key={s} className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-2 font-semibold text-accent-ink">
                <Sparkles className="size-4" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} as="aside" aria-label={L.game.priceTitle} className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative overflow-hidden rounded-4xl bg-white p-7 shadow-[0_30px_80px_-40px_rgb(22_20_42/0.5)] ring-1 ring-line md:p-9">
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-accent" />
            <p className="text-sm font-bold tracking-[0.14em] text-muted uppercase">{L.game.priceTitle}</p>
            <p className="mt-3 font-display text-5xl font-bold tracking-tight text-text">
              <span className="mr-2 align-middle font-sans text-lg font-medium text-muted">{L.game.priceFrom}</span>
              {money(g.price.from)}
            </p>
            <p className="mt-2 text-muted">{fmt(L.game.priceGroup, { n: g.price.groupUpTo })}</p>
            <p className="mt-4 inline-flex rounded-full bg-paper px-3 py-1.5 text-sm font-semibold text-text/80">
              {fmt(L.game.priceExtra, { price: money(g.price.perExtra) })}
            </p>
            <CheckList items={L.game.priceIncluded} className="mt-7 border-t border-line pt-7 text-text/85" />
            <button type="button" onClick={onBook} className={btn('accent', 'lg', 'mt-8 w-full')}>
              {L.game.book}
              <ArrowRight className="size-5 group-hover/btn:translate-x-1" />
            </button>
            <p className="mt-4 text-center text-sm text-muted">{L.game.priceNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Реквизит ---------- */

export function GameResources({ tx }: { tx: GameText }) {
  const { L } = useI18n()
  return (
    <section className="bg-paper pt-24 md:pt-32">
      <div className="wrap">
        <SectionHeading eyebrow={L.game.resourcesEyebrow} title={L.game.resourcesTitle} />
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="scene-grid rounded-4xl p-7 md:p-10">
            <h3 className="h3 flex items-center gap-3 text-text">
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-accent-ink shadow-sm"><Package className="size-6" aria-hidden="true" /></span>
              {L.game.weBring}
            </h3>
            <CheckList items={tx.weBring} className="mt-7 text-text/85" />
          </Reveal>
          <Reveal delay={0.1} className="rounded-4xl bg-white p-7 ring-1 ring-line md:p-10">
            <h3 className="h3 flex items-center gap-3 text-text">
              <span className="grid size-12 place-items-center rounded-2xl bg-paper text-text"><Building className="size-6" aria-hidden="true" /></span>
              {L.game.youProvide}
            </h3>
            <CheckList items={tx.youProvide} className="mt-7 text-text/85" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Шаги игры: вертикальная шкала, которая заполняется при прокрутке ---------- */

export function GameSteps({ tx }: { tx: GameText }) {
  const { L } = useI18n()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={L.game.stepsEyebrow} title={L.game.stepsTitle} className="mb-0 md:mb-0" />
        </div>
        <ol ref={ref} className="relative space-y-5">
          <div aria-hidden="true" className="absolute top-6 bottom-6 left-[27px] w-0.5 rounded-full bg-text/10">
            <motion.div style={{ scaleY: scrollYProgress }} className="h-full origin-top rounded-full bg-accent" />
          </div>
          {tx.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="relative flex gap-5">
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-white font-display text-lg font-bold text-accent-ink shadow-sm ring-4 ring-paper">
                {i + 1}
              </span>
              <div className="flex-1 rounded-3xl bg-white p-6 ring-1 ring-line md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="h3 text-text">{s.title}</h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-ink">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {s.time}
                  </span>
                </div>
                <p className="mt-3 text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Кто побеждает + варианты ---------- */

export function GameWinner({ tx }: { tx: GameText }) {
  const { L } = useI18n()
  return (
    <section className="bg-paper pb-24 md:pb-32">
      <div className="wrap grid gap-5 lg:grid-cols-2">
        <Reveal className="relative overflow-hidden rounded-4xl bg-ink p-8 text-white md:p-10">
          <div aria-hidden="true" className="absolute -top-20 -right-20 size-72 rounded-full bg-[var(--accent)] opacity-40 blur-[90px]" />
          <div aria-hidden="true" className="noise absolute inset-0" />
          <div className="relative">
            <span className="bg-brand-gradient grid size-14 place-items-center rounded-2xl"><Trophy className="size-7" aria-hidden="true" /></span>
            <h2 className="h3 mt-6 text-2xl md:text-3xl">{L.game.winnerTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">{tx.winner}</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="rounded-4xl bg-white p-8 ring-1 ring-line md:p-10">
          <h2 className="h3 text-2xl text-text md:text-3xl">{L.game.variationsTitle}</h2>
          <ol className="mt-6 space-y-4">
            {tx.variations.map((v, i) => (
              <li key={v} className="flex gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                <span className="font-display text-sm font-bold text-accent-ink">{pad2(i + 1)}</span>
                <span className="text-text/85">{v}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Призыв забронировать ---------- */

export function GameCta({ tx, onBook }: { tx: GameText; onBook: () => void }) {
  const { L } = useI18n()
  return (
    <section className="bg-paper pb-24 md:pb-32">
      <div className="wrap">
        <Reveal className="relative overflow-hidden rounded-5xl bg-accent px-6 py-12 text-white md:px-14 md:py-16">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgb(255_255_255/0.28),transparent_45%),radial-gradient(circle_at_10%_110%,rgb(0_0_0/0.25),transparent_50%)]" />
          <div aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgb(255_255_255/0.6)_1px,transparent_1.4px)] [background-size:20px_20px]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="h2 text-[clamp(1.5rem,6.8vw,3.25rem)]">{fmt(L.game.ctaTitle, { name: tx.name })}</h2>
              <p className="mt-4 text-lg text-white/85">{L.game.ctaText}</p>
            </div>
            <button type="button" onClick={onBook} className={btn('light', 'lg', 'self-start lg:self-center')}>
              {L.game.book}
              <ArrowRight className="size-5 group-hover/btn:translate-x-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Другие игры ---------- */

export function GameOthers({ game: g }: { game: Game }) {
  const { L, game, money } = useI18n()
  const others = GAMES.filter((x) => x.id !== g.id)
  if (!others.length) return null
  return (
    <section className="bg-paper-2 py-24 md:py-32">
      <div className="wrap">
        <SectionHeading eyebrow={L.game.othersEyebrow} title={L.game.othersTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o, i) => {
            const ox = game(o.id)
            return (
              <Reveal key={o.id} delay={i * 0.08}>
                <Link
                  to={`/game/${o.id}`}
                  style={accentStyle(o)}
                  className="group hover-lift flex h-full flex-col rounded-4xl bg-white p-2 ring-1 ring-line transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_var(--accent)]"
                >
                  <span className="scene-grid block aspect-[3/2] overflow-hidden rounded-[1.6rem]">
                    <Scene name={o.scene} label={ox.name} className="transition-transform duration-700 group-hover:scale-105" />
                  </span>
                  <span className="flex flex-1 flex-col px-4 pt-5 pb-4">
                    <span className="font-display text-xl font-bold text-text">{ox.name}</span>
                    <span className="mt-1.5 text-sm text-muted">{ox.tagline}</span>
                    <span className="mt-auto flex items-center justify-between pt-5">
                      <span className="font-semibold text-text">{L.card.from} {money(o.price.from)}</span>
                      <span className="grid size-10 place-items-center rounded-full bg-ink text-white transition duration-300 group-hover:rotate-45 group-hover:bg-accent">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
