import { Sparkle } from 'lucide-react'
import { Fragment } from 'react'
import { cn } from '../../lib/format'

/** Бегущая строка. Содержимое дублируется, чтобы лента шла без разрыва. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <Fragment key={i}>
          <span className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap md:text-4xl">{it}</span>
          <Sparkle className="size-6 shrink-0 fill-current md:size-8" aria-hidden="true" />
        </Fragment>
      ))}
    </div>
  )
  return (
    <div className={cn('flex overflow-hidden', className)}>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
