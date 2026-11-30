/* Иконки мессенджеров и соцсетей (в наборе Lucide брендовых иконок нет) */
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

const svg = ({ size = 20, ...rest }: P) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
  focusable: false,
  ...rest,
})

export function TelegramIcon(p: P) {
  return (
    <svg {...svg(p)} fill="currentColor">
      <path d="M21.9 4.3c.3-1.3-1-2.4-2.2-1.9L2.9 9c-1.3.5-1.2 2.4.1 2.8l4.2 1.3 1.6 5.1c.3 1 1.6 1.3 2.3.6l2.3-2.2 4.3 3.2c.9.7 2.2.2 2.5-.9l1.7-13.6zM9.6 13.9l7.6-6.8c.3-.3-.1-.6-.4-.4l-9.4 5.9 1.6 5 .6-3.7z" />
    </svg>
  )
}

export function WhatsAppIcon(p: P) {
  return (
    <svg {...svg(p)} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.6-.5-1-1.1-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5.3-.4v-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.6.6-.9 1.4-.9 2.2.1.9.4 1.8 1 2.6 1.1 1.6 2.5 2.9 4.3 3.7.5.2 1 .4 1.4.5.6.2 1.2.2 1.8.1.6-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1l-.5-.3z" />
    </svg>
  )
}

export function InstagramIcon(p: P) {
  return (
    <svg {...svg(p)} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  )
}

export function YouTubeIcon(p: P) {
  return (
    <svg {...svg(p)} fill="currentColor">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z" />
    </svg>
  )
}
