import { ChevronLeft, ChevronRight, ExternalLink, Play, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Video } from '../../data/games'
import { useI18n } from '../../i18n/context'
import { cn, fmt } from '../../lib/format'
import { canEmbedYouTube, ytEmbed, ytWatch } from '../../lib/youtube'
import { YouTubeIcon } from '../ui/BrandIcons'
import { btn, iconBtn } from '../ui/button'
import { YouTubeThumb } from './YouTubeThumb'

interface Props {
  videos: readonly Video[]
  /** Какое видео открыто; null — окно закрыто */
  index: number | null
  onChange: (index: number | null) => void
}

/**
 * Видеоплеер в модальном окне.
 * Плеер YouTube встраивается по http(s); если сайт открыт с диска или ролик нельзя встроить,
 * всегда остаётся обычная ссылка «Открыть на YouTube» — её браузер не блокирует.
 */
export function VideoLightbox({ videos, index, onChange }: Props) {
  return createPortal(
    <AnimatePresence>
      {index !== null && videos[index] && (
        <LightboxDialog key="lightbox" videos={videos} index={index} onChange={onChange} />
      )}
    </AnimatePresence>,
    document.body,
  )
}

function LightboxDialog({ videos, index, onChange }: { videos: readonly Video[]; index: number; onChange: (i: number | null) => void }) {
  const { L } = useI18n()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [loaded, setLoaded] = useState(false)
  const video = videos[index]
  const many = videos.length > 1
  const embed = canEmbedYouTube()

  const close = () => onChange(null)
  const step = (d: number) => {
    setLoaded(false)
    onChange((index + d + videos.length) % videos.length)
  }

  // Блокируем прокрутку страницы, ставим фокус на «Закрыть», по закрытию возвращаем фокус обратно
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const prevOverflow = html.style.overflow
    html.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      html.style.overflow = prevOverflow
      prevFocus?.focus?.({ preventScroll: true })
    }
  }, [])

  // Клавиатура: Esc — закрыть, ←/→ — соседние ролики, Tab — не выходим за пределы окна
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      else if (many && e.key === 'ArrowRight') { setLoaded(false); onChange((index + 1) % videos.length) }
      else if (many && e.key === 'ArrowLeft') { setLoaded(false); onChange((index - 1 + videos.length) % videos.length) }
      else if (e.key === 'Tab' && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], iframe')
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [index, many, onChange, videos.length])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button type="button" aria-label={L.video.close} tabIndex={-1} onClick={close} className="absolute inset-0 cursor-default bg-ink/85 backdrop-blur-md" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        className="relative w-full max-w-5xl"
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Верхняя панель */}
        <div className="mb-3 flex items-center gap-3 text-white">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-semibold sm:text-base">{video.title}</p>
            <p className="truncate text-xs text-white/55 sm:text-sm">{fmt(L.video.note, { author: video.author })}</p>
          </div>
          {many && (
            <span className="hidden shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tabular-nums text-white/70 sm:inline">
              {fmt(L.video.counter, { i: index + 1, n: videos.length })}
            </span>
          )}
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label={L.video.close}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white hover:text-ink"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Плеер 16:9 */}
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_40px_120px_-20px_rgb(0_0_0/0.8)] ring-1 ring-white/10 sm:rounded-3xl">
          {embed ? (
            <>
              <AnimatePresence>
                {!loaded && (
                  <motion.div key={'poster-' + video.id} className="absolute inset-0" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                    <YouTubeThumb key={video.id} id={video.id} quality="maxresdefault" eager className="opacity-60" />
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="size-14 animate-spin rounded-full border-4 border-white/25 border-t-white" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <iframe
                key={video.id}
                src={ytEmbed(video.id)}
                title={video.title}
                onLoad={() => setLoaded(true)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 size-full"
              />
            </>
          ) : (
            // Сайт открыт с диска: YouTube не встраивается — показываем обложку и прямую ссылку
            <a href={ytWatch(video.id)} target="_blank" rel="noopener" className="group absolute inset-0 block">
              <YouTubeThumb key={video.id} id={video.id} quality="maxresdefault" eager />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-white">
                <span className="grid size-20 place-items-center rounded-full bg-[#FF0033] shadow-xl transition-transform group-hover:scale-110">
                  <Play className="size-8 translate-x-0.5 fill-current" />
                </span>
                <span className="max-w-md text-sm text-white/80">{L.video.fileNote}</span>
              </span>
            </a>
          )}
        </div>

        {/* Нижняя панель: навигация и ссылка на YouTube */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {many && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label={L.video.prev} className={iconBtn('glass')}>
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label={L.video.next} className={iconBtn('glass')}>
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
          <a href={ytWatch(video.id)} target="_blank" rel="noopener" className={btn('glass', 'sm', 'ml-auto')}>
            <YouTubeIcon size={18} className="text-[#FF0033]" />
            {L.video.openYoutube}
            <ExternalLink className="size-4 opacity-60" />
          </a>
        </div>

        {/* Лента миниатюр */}
        {many && (
          <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-1" role="group" aria-label={L.video.list}>
            {videos.map((v, i) => (
              <button
                key={v.id}
                type="button"
                onClick={() => { if (i !== index) { setLoaded(false); onChange(i) } }}
                aria-pressed={i === index}
                aria-label={`${L.video.play}: ${v.title}`}
                className={cn(
                  'relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl ring-2 transition sm:w-40',
                  i === index ? 'ring-white' : 'opacity-55 ring-transparent hover:opacity-100',
                )}
              >
                <YouTubeThumb id={v.id} quality="mqdefault" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
