import { useInView } from 'motion/react'
import { memo, useMemo, useRef } from 'react'
import type { SceneName } from '../../data/games'
import { cn } from '../../lib/format'
import { injectSceneKeyframes, renderProp, renderScene, type PropName } from './scenes'

injectSceneKeyframes()

/** Анимированная иллюстрация игры. Вне экрана анимация ставится на паузу. */
export const Scene = memo(function Scene({ name, label, className }: { name: SceneName; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '160px' })
  const html = useMemo(() => ({ __html: renderScene(name, label) }), [name, label])
  return <div ref={ref} className={cn('scene-box', !inView && 'is-paused', className)} dangerouslySetInnerHTML={html} />
})

/** Маленький стикер-реквизит (яйцо, лист А4, машинка…) */
export const Prop = memo(function Prop({ name, className }: { name: PropName; className?: string }) {
  const html = useMemo(() => ({ __html: renderProp(name) }), [name])
  return <div className={cn('prop-box', className)} aria-hidden="true" dangerouslySetInnerHTML={html} />
})
