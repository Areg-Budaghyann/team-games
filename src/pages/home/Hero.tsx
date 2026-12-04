import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react'
import type { PointerEvent } from 'react'
import { Link } from 'react-router'
import { btn } from '../../components/ui/button'
import { CountUpText } from '../../components/ui/Counter'
import { RotatingBadge } from '../../components/ui/RotatingBadge'
import { Prop, Scene } from '../../components/scenes/Scene'
import { accentStyle, GAMES, type Game } from '../../data/games'
import { useI18n } from '../../i18n/context'
import { cn } from '../../lib/format'
import { useSectionNav } from '../../lib/useSectionNav'

const EASE = [0.16, 1, 0.3, 1] as const

/** Расположение карточек игр на первом экране: наклон, сдвиг, глубина параллакса */
const CARD_LAYOUT = [
  { rotate: -5, depth: 18, className: '' },
  { rotate: 4, depth: 30, className: 'translate-y-10' },
  { rotate: 3, depth: 26, className: '' },
  { rotate: -4, depth: 14, className: 'translate-y-10' },
  // пятая карточка — по центру под сеткой 2×2
  { rotate: 2, depth: 22, className: 'col-span-2 mx-auto mt-12 w-[calc(50%-0.375rem)] sm:w-[calc(50%-0.625rem)]' },
]

function HeroCard({ game, index, mx, my }: { game: Game; index: number; mx: MotionValue<number>; my: MotionValue<number> }) {
  const { game: text } = useI18n()
  const tx = text(game.id)
  const { rotate, depth, className } = CARD_LAYOUT[index % CARD_LAYOUT.length]
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)

  return (
    // Внешний слой — параллакс за курсором, внутренний — появление и наклон
    <motion.div style={{ x, y }} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 60, rotate: 0 }}
        animate={{ opacity: 1, y: 0, rotate }}
        transition={{ duration: 1.1, delay: 0.35 + index * 0.1, ease: EASE }}
      >
      <Link
        to={`/game/${game.id}`}
        // разная фаза «покачивания» у каждой карточки
        style={{ ...accentStyle(game), animationDelay: `${-index * 1.7}s` }}
        className="group block animate-float rounded-[1.6rem] bg-white p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/20 transition-[translate,scale] duration-500 ease-out-expo hover:-translate-y-2 hover:scale-[1.03] sm:p-2"
      >
        <div className="scene-grid aspect-[3/2] overflow-hidden rounded-[1.25rem]">
          <Scene name={game.scene} label={tx.name} />
        </div>
        <div className="flex items-center justify-between gap-2 px-2 pt-2 pb-1 text-ink sm:px-3 sm:pt-3 sm:pb-2">
          <span className="font-display text-[12px] leading-tight font-semibold sm:text-sm">{tx.name}</span>
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:rotate-45">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </Link>
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  const { L } = useI18n()
  const goTo = useSectionNav()

  // Параллакс за курсором (только для мыши)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 18 })
  const sy = useSpring(my, { stiffness: 50, damping: 18 })
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section onPointerMove={onMove} className="relative isolate overflow-hidden bg-ink pt-32 pb-28 text-white md:pt-40 lg:pb-32">
      {/* Фон: «северное сияние», сетка, зерно */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 size-[42rem] animate-aurora rounded-full bg-[#FF5A2C] opacity-35 blur-[120px]" />
        <div className="absolute top-20 -right-40 size-[38rem] animate-aurora rounded-full bg-[#7C5CFF] opacity-40 blur-[120px] [animation-delay:-6s]" />
        <div className="absolute -bottom-60 left-1/3 size-[36rem] animate-aurora rounded-full bg-[#2F6BFF] opacity-30 blur-[120px] [animation-delay:-11s]" />
        <div className="grid-dark absolute inset-0" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="wrap grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="glass inline-flex items-center gap-2.5 rounded-full py-2 pr-4 pl-3 text-sm font-medium text-white/85"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-mint" />
              <span className="relative size-2.5 rounded-full bg-mint" />
            </span>
            {L.hero.eyebrow}
          </motion.p>

          {/* Размер подобран так, чтобы самое длинное слово («невозможное.») помещалось в колонку от 320 px */}
          <h1 className="mt-7 font-display text-[clamp(2rem,9.4vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.035em] lg:text-[clamp(3rem,4.8vw,3.8rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease: EASE }}>
                {L.hero.title}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span className="text-gradient block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.22, ease: EASE }}>
                {L.hero.titleAccent}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl"
          >
            {L.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.52, ease: EASE }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <button type="button" onClick={() => goTo('games')} className={btn('primary', 'lg')}>
              {L.hero.ctaPrimary}
              <ArrowRight className="size-5 group-hover/btn:translate-x-1" />
            </button>
            <button type="button" onClick={() => goTo('contact')} className={btn('glass', 'lg')}>
              {L.hero.ctaSecondary}
            </button>
          </motion.div>
        </div>

        {/* Карточки игр с живыми иллюстрациями */}
        <div className="relative mx-auto w-full max-w-[600px] lg:mr-0">
          <nav aria-label={L.hero.cardsLabel} className="grid grid-cols-2 gap-3 pb-10 sm:gap-5">
            {GAMES.map((g, i) => (
              <HeroCard key={g.id} game={g} index={i} mx={sx} my={sy} />
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.9, ease: EASE }}
            className="pointer-events-none absolute -top-12 -right-3 z-10 size-24 sm:-top-14 sm:-right-8 sm:size-32"
          >
            <RotatingBadge text={L.hero.ring} className="size-full" />
          </motion.div>

          {/* Стикеры с подписями */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
            className="pointer-events-none absolute bottom-24 left-0 z-20 hidden flex-col items-start gap-1 sm:flex"
          >
            {/* рядом с карточкой «Спасите яйцо» */}
            <span className="glass rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap text-white">{L.hero.notes.egg}</span>
            <Prop name="egg" className="ml-4 size-20 -rotate-12 drop-shadow-xl" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.25, ease: EASE }}
            className="pointer-events-none absolute -right-2 -bottom-6 z-20 hidden items-end gap-1 sm:flex"
          >
            <span className="glass mb-4 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap text-white">{L.hero.notes.paper}</span>
            <Prop name="sheet" className="size-20 rotate-12 drop-shadow-xl" />
          </motion.div>
        </div>
      </div>

      {/* Цифры */}
      <div className="wrap mt-16 lg:mt-20">
        <motion.dl
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: EASE }}
          className="glass grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4"
        >
          {L.stats.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                'flex flex-col-reverse gap-1 p-5 md:p-7',
                i % 2 === 1 && 'border-l border-white/10',
                i >= 2 && 'border-t border-white/10 lg:border-t-0',
                i === 2 && 'lg:border-l',
              )}
            >
              <dt className="text-sm text-white/60 md:text-base">{s.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight md:text-5xl">
                <CountUpText value={s.value} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
