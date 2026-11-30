import { cn } from '../../lib/format'

export type ButtonVariant = 'primary' | 'light' | 'glass' | 'outline' | 'dark' | 'accent'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none ' +
  'transition-[transform,box-shadow,background-color,color,border-color] duration-300 ease-out-expo ' +
  'active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 ' +
  '[&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300'

const variants: Record<ButtonVariant, string> = {
  // Фирменный градиент со свечением
  primary:
    'text-white bg-[linear-gradient(100deg,#FF7A1A,#FF3D81_55%,#7C5CFF)] bg-[length:160%_100%] bg-left ' +
    'shadow-[0_10px_30px_-10px_rgb(255_61_129/0.7)] hover:bg-right hover:shadow-[0_14px_40px_-10px_rgb(255_61_129/0.85)] hover:-translate-y-0.5',
  light: 'bg-white text-ink shadow-[0_8px_24px_-12px_rgb(0_0_0/0.45)] hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-12px_rgb(0_0_0/0.5)]',
  glass: 'glass text-white hover:bg-white/12 hover:-translate-y-0.5',
  outline: 'border-[1.5px] border-text/15 bg-white/60 text-text hover:border-text/35 hover:bg-white hover:-translate-y-0.5',
  dark: 'bg-ink text-white shadow-[0_10px_30px_-14px_rgb(14_12_27/0.8)] hover:bg-ink-3 hover:-translate-y-0.5',
  accent:
    'bg-accent text-white shadow-[0_10px_30px_-10px_var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_var(--accent)]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-7 text-base',
}

/** Классы кнопки — подходят и для <button>, и для <a>, и для <Link> */
export function btn(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', extra?: string) {
  return cn(base, variants[variant], sizes[size], extra)
}

/** Круглая кнопка с одной иконкой */
export function iconBtn(variant: ButtonVariant = 'glass', extra?: string) {
  return cn(base, variants[variant], 'size-10 p-0', extra)
}
