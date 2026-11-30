import { useState } from 'react'
import { cn } from '../../lib/format'
import { ytThumb, type ThumbQuality } from '../../lib/youtube'

/**
 * Обложка ролика. Обложка в максимальном качестве есть не у всех роликов:
 * YouTube тогда отдаёт ошибку или серую заглушку 120×90 — подменяем на hqdefault.
 */
export function YouTubeThumb({ id, quality = 'hqdefault', className, eager }: { id: string; quality?: ThumbQuality; className?: string; eager?: boolean }) {
  const [q, setQ] = useState<ThumbQuality>(quality)
  const fallback = () => q !== 'hqdefault' && setQ('hqdefault')
  return (
    <img
      src={ytThumb(id, q)}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={fallback}
      onLoad={(e) => e.currentTarget.naturalWidth <= 120 && fallback()}
      className={cn('size-full object-cover', className)}
    />
  )
}
