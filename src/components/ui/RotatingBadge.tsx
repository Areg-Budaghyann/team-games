import { useEffect, useId, useRef } from 'react'
import { cn } from '../../lib/format'

/**
 * Круглый значок с вращающейся надписью и логотипом в центре.
 * Chrome и Safari растягивают текст по кругу атрибутом textLength, Firefox его не поддерживает —
 * там подгоняем межбуквенный интервал после загрузки шрифтов.
 */
export function RotatingBadge({ text, className }: { text: string; className?: string }) {
  const pathId = useId().replace(/:/g, '')
  const tpRef = useRef<SVGTextPathElement>(null)

  useEffect(() => {
    const fit = () => {
      const tp = tpRef.current
      if (!tp || typeof tp.getComputedTextLength !== 'function') return
      const textEl = tp.parentNode as SVGTextElement
      textEl.style.letterSpacing = ''
      const target = 448
      const length = tp.getComputedTextLength()
      const chars = tp.getNumberOfChars()
      if (!length || !chars) return
      const extra = (target - length) / chars
      if (Math.abs(extra) > 0.05) textEl.style.letterSpacing = `${extra.toFixed(2)}px`
    }
    fit()
    document.fonts?.ready.then(fit)
  }, [text])

  return (
    <div className={cn('relative', className)} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="size-full drop-shadow-[0_20px_40px_rgb(0_0_0/0.35)]">
        <defs>
          <path id={pathId} d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="#fff" />
        <circle cx="100" cy="100" r="52" fill="none" stroke="#1C1A33" strokeWidth="2" strokeDasharray="3 6" />
        <g className="origin-center animate-spin-slow [transform-box:view-box]">
          <text fontFamily="Unbounded Variable, Unbounded, sans-serif" fontWeight="700" fontSize="14" fill="#1C1A33">
            <textPath ref={tpRef} href={`#${pathId}`} textLength="448" lengthAdjust="spacing">{text}</textPath>
          </text>
        </g>
        <g transform="translate(70 70) scale(1.5)">
          <circle cx="14" cy="15" r="9.5" fill="#FFC23D" stroke="#1C1A33" strokeWidth="2.2" />
          <circle cx="26" cy="15" r="9.5" fill="#FF5A2C" stroke="#1C1A33" strokeWidth="2.2" />
          <circle cx="20" cy="26" r="9.5" fill="#2F6BFF" stroke="#1C1A33" strokeWidth="2.2" />
        </g>
      </svg>
    </div>
  )
}
