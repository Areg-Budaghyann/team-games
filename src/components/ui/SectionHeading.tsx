import type { ReactNode } from 'react'
import { cn } from '../../lib/format'
import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: ReactNode
  text?: string
  /** Элемент справа от заголовка (фильтры, кнопка) */
  aside?: ReactNode
  center?: boolean
  dark?: boolean
  className?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, text, aside, center, dark, className, id }: Props) {
  return (
    <Reveal
      className={cn(
        'mb-10 flex flex-col gap-6 md:mb-14',
        center ? 'items-center text-center' : 'lg:flex-row lg:items-end lg:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-2xl', center && 'mx-auto')}>
        <p className={cn('eyebrow', dark && 'eyebrow--light')}>{eyebrow}</p>
        <h2 id={id} className={cn('h2 mt-4', dark ? 'text-white' : 'text-text')}>{title}</h2>
        {text && <p className={cn('mt-5 text-lg leading-relaxed', dark ? 'text-white/65' : 'text-muted')}>{text}</p>}
      </div>
      {aside}
    </Reveal>
  )
}
