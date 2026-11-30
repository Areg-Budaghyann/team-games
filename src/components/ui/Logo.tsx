import { cn } from '../../lib/format'

/** Три круга — знак бренда */
export function LogoMark({ className, stroke = '#1C1A33' }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <circle cx="14" cy="15" r="9.5" fill="#FFC23D" stroke={stroke} strokeWidth="2.6" />
      <circle cx="26" cy="15" r="9.5" fill="#FF5A2C" stroke={stroke} strokeWidth="2.6" />
      <circle cx="20" cy="26" r="9.5" fill="#2F6BFF" stroke={stroke} strokeWidth="2.6" />
    </svg>
  )
}

export function Logo({ brand, className }: { brand: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="size-8 transition-transform duration-500 ease-out-expo group-hover:rotate-[-18deg]" />
      <span className="font-display text-[1.15rem] font-bold tracking-tight">{brand}</span>
    </span>
  )
}
