/* Ссылки на YouTube: обложки, просмотр, встраивание */

export type ThumbQuality = 'maxresdefault' | 'sddefault' | 'hqdefault' | 'mqdefault'

export const ytThumb = (id: string, q: ThumbQuality = 'hqdefault') =>
  `https://i.ytimg.com/vi/${encodeURIComponent(id)}/${q}.jpg`

export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`

/** Плеер без рекламных cookie; autoplay — запускается сразу после клика */
export const ytEmbed = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1&modestbranding=1`

/**
 * YouTube показывает «Ошибка 153», если у страницы нет адреса (открыта с диска, file://):
 * плеер требует, чтобы браузер передал адрес сайта. Встраиваем только по http(s).
 */
export const canEmbedYouTube = () => location.protocol === 'http:' || location.protocol === 'https:'
