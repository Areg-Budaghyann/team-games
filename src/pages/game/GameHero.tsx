import { ArrowLeft, ArrowRight, Clock, Play, Ruler, Users, UsersRound } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'
import { Scene } from '../../components/scenes/Scene'
import { btn } from '../../components/ui/button'
import { YouTubeThumb } from '../../components/video/YouTubeThumb'
import { GAMES, type Game } from '../../data/games'
import type { GameText } from '../../i18n/types'
import { useI18n } from '../../i18n/context'
import { fmt, pad2 } from '../../lib/format'

const EASE = [0.16, 1, 0.3, 1] as const

interface Props {
  game: Game
  tx: GameText
  onBook: () => void
  onWatch: () => void
}

export function GameHero({ game: g, tx, onBook, onWatch }: Props) {
  const { L } = useI18n()
  const number = GAMES.findIndex((x) => x.id === g.id) + 1
  const hasVideo = g.videos.length > 0

  const facts = [
    { Icon: Users, label: L.game.facts.players, value: fmt(L.game.playersValue, g.players) },
    { Icon: UsersRound, label: L.game.facts.team, value: fmt(L.game.teamValue, g.teamSize) },
    { Icon: Clock, label: L.game.facts.duration, value: fmt(L.game.durationValue, g.duration) },
    { Icon: Ruler, label: L.game.facts.space, value: fmt(L.game.spaceValue, { n: g.space }) },
  ]

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  })

  return (
    <section className="relative isolate overflow-hidden bg-ink pt-28 pb-20 text-white md:pt-36 md:pb-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-32 right-[-10%] size-[44rem] animate-aurora rounded-full bg-[var(--accent)] opacity-40 blur-[130px]" />
        <div className="absolute bottom-[-30%] -left-40 size-[32rem] animate-aurora rounded-full bg-[#7C5CFF] opacity-25 blur-[120px] [animation-delay:-8s]" />
        <div className="grid-dark absolute inset-0" />
        <div className="noise absolute inset-0" />
      </div>

      <div className="wrap">
        <motion.div {...rise(0)}>
          <Link to="/" state={{ scrollTo: 'games' }} className="group inline-flex items-center gap-2 rounded-full py-1 text-sm font-semibold text-white/60 transition-colors hover:text-white">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            {L.game.back}
          </Link>
        </motion.div>

        <div className="mt-8 grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div>
            <motion.div {...rise(0.05)} className="flex flex-wrap gap-2">
              <span className="rounded-full bg-accent px-3 py-1 font-display text-sm font-bold text-white">{pad2(number)}</span>
              {g.categories.map((c) => (
                <span key={c} className="glass rounded-full px-3 py-1 text-sm font-medium text-white/85">{L.categories[c]}</span>
              ))}
            </motion.div>

            {/* Размер подобран так, чтобы слово до 11 букв (например, «трубопровод») помещалось в колонку от 320 px */}
            <h1 className="mt-6 overflow-hidden pb-[0.1em] font-display text-[clamp(2rem,9.6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.035em] lg:text-[clamp(3rem,5.1vw,4.25rem)]">
              <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease: EASE }}>
                {tx.name}
              </motion.span>
            </h1>
            <motion.p {...rise(0.25)} className="mt-4 text-xl font-semibold text-accent-glow md:text-2xl">{tx.tagline}</motion.p>
            <motion.p {...rise(0.32)} className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{tx.short}</motion.p>

            <motion.dl {...rise(0.4)} className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {facts.map(({ Icon, label, value }) => (
                <div key={label} className="glass rounded-2xl p-4">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/55 uppercase">
                    <Icon className="size-3.5 text-accent-glow" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1.5 font-display text-lg font-semibold whitespace-nowrap">{value}</dd>
                </div>
              ))}
            </motion.dl>

            <motion.div {...rise(0.48)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={onBook} className={btn('accent', 'lg')}>
                {L.game.book}
                <ArrowRight className="size-5 group-hover/btn:translate-x-1" />
              </button>
              {hasVideo && (
                <button type="button" onClick={onWatch} className={btn('glass', 'lg')}>
                  <Play className="size-4 fill-current" />
                  {L.game.watch}
                </button>
              )}
            </motion.div>
          </div>

          {/* Иллюстрация и превью видео */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: 1.5 }}
            transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
            className="relative pb-14 sm:pb-10"
          >
            <div className="rounded-[2rem] bg-white p-2 shadow-[0_40px_120px_-30px_var(--accent)]">
              <div className="scene-grid aspect-[3/2] overflow-hidden rounded-[1.6rem]">
                <Scene name={g.scene} label={tx.name} />
              </div>
            </div>

            {hasVideo && (
              <motion.button
                type="button"
                onClick={onWatch}
                initial={{ opacity: 0, y: 20, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: -4 }}
                transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
                aria-label={`${L.video.play}: ${g.videos[0].title}`}
                className="group absolute bottom-0 left-4 w-52 overflow-hidden rounded-2xl bg-ink p-1.5 text-left shadow-[0_24px_60px_-16px_rgb(0_0_0/0.8)] ring-1 ring-white/15 transition-transform duration-500 hover:scale-105 sm:-left-6 sm:w-60"
              >
                <span className="relative block aspect-video overflow-hidden rounded-xl">
                  <YouTubeThumb id={g.videos[0].id} quality="mqdefault" eager className="transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 grid place-items-center bg-black/25">
                    <span className="relative grid size-11 place-items-center rounded-full bg-white text-ink">
                      <span className="absolute inset-0 animate-ping-slow rounded-full bg-white/70" />
                      <Play className="relative size-4 translate-x-px fill-current" />
                    </span>
                  </span>
                </span>
                <span className="flex items-center justify-between gap-2 px-2 pt-2 pb-1 text-xs font-semibold text-white/80">
                  {L.game.watch}
                  <span className="text-white/45">{fmt(L.video.count, { n: g.videos.length })}</span>
                </span>
              </motion.button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
