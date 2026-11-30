import { Play } from 'lucide-react'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { Reveal } from '../../components/ui/Reveal'
import { YouTubeThumb } from '../../components/video/YouTubeThumb'
import type { Video } from '../../data/games'
import { useI18n } from '../../i18n/context'
import { cn, fmt } from '../../lib/format'

function VideoCard({ video, featured, onPlay }: { video: Video; featured?: boolean; onPlay: () => void }) {
  const { L } = useI18n()
  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`${L.video.play}: ${video.title}`}
      className={cn(
        'group relative block w-full overflow-hidden rounded-3xl bg-ink-3 text-left ring-1 ring-white/10',
        featured ? 'aspect-video lg:aspect-auto lg:h-full lg:min-h-[420px]' : 'aspect-video',
      )}
    >
      <YouTubeThumb
        id={video.id}
        quality={featured ? 'maxresdefault' : 'hqdefault'}
        className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <span className="absolute inset-0 grid place-items-center">
        <span className={cn('relative grid place-items-center rounded-full bg-white text-ink shadow-2xl transition-transform duration-500 group-hover:scale-110', featured ? 'size-20' : 'size-14')}>
          <span className="absolute inset-0 animate-ping-slow rounded-full bg-white/60" />
          <Play className={cn('relative translate-x-0.5 fill-current', featured ? 'size-7' : 'size-5')} />
        </span>
      </span>
      <span className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <span className={cn('block font-display font-semibold text-white', featured ? 'text-lg md:text-2xl' : 'line-clamp-2 text-sm md:text-base')}>
          {video.title}
        </span>
        <span className="mt-1 block text-sm text-white/60">{video.author}</span>
      </span>
    </button>
  )
}

/** Видео «как играют»: крупное первое и остальные рядом. Клик открывает плеер в модальном окне. */
export function GameVideos({ videos, onPlay }: { videos: readonly Video[]; onPlay: (i: number) => void }) {
  const { L } = useI18n()
  if (!videos.length) return null
  const [first, ...rest] = videos

  return (
    <section id="video" aria-labelledby="video-title" className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/4 size-[36rem] rounded-full bg-[var(--accent)] opacity-25 blur-[140px]" />
        <div className="noise absolute inset-0" />
      </div>
      <div className="wrap">
        <SectionHeading
          id="video-title"
          dark
          eyebrow={L.game.videoEyebrow}
          title={L.game.videoTitle}
          aside={<span className="glass self-start rounded-full px-4 py-2 text-sm font-semibold text-white/80 lg:self-auto">{fmt(L.video.count, { n: videos.length })}</span>}
        />
        <div className={cn('grid gap-5', rest.length > 0 && 'lg:grid-cols-[1.6fr_1fr]')}>
          <Reveal className="h-full">
            <VideoCard video={first} featured onPlay={() => onPlay(0)} />
          </Reveal>
          {rest.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {rest.map((v, i) => (
                <Reveal key={v.id} delay={0.1 * (i + 1)}>
                  <VideoCard video={v} onPlay={() => onPlay(i + 1)} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
        <p className="mt-6 text-sm text-white/45">{fmt(L.video.note, { author: [...new Set(videos.map((v) => v.author))].join(', ') })}</p>
      </div>
    </section>
  )
}
