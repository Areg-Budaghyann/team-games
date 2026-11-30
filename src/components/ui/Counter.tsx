import { animate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/scroll'

/** Число, которое «набегает» от 0, когда попадает на экран */
function Num({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || prefersReducedMotion()) return
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => { el.textContent = String(Math.round(v)) },
    })
    return () => controls.stop()
  }, [inView, to])

  return <span ref={ref}>{to}</span>
}

/** Текст вида «10–300» или «100%»: каждое число анимируется отдельно */
export function CountUpText({ value }: { value: string }) {
  const parts = value.split(/(\d+)/)
  return (
    <span className="tabular-nums" aria-label={value}>
      <span aria-hidden="true">
        {parts.map((p, i) => (/^\d+$/.test(p) ? <Num key={i} to={Number(p)} /> : <span key={i}>{p}</span>))}
      </span>
    </span>
  )
}
