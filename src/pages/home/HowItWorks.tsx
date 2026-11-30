import { motion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from '../../components/ui/Reveal'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { useI18n } from '../../i18n/context'
import { pad2 } from '../../lib/format'

export function HowItWorks() {
  const { L } = useI18n()
  const ref = useRef<HTMLOListElement>(null)
  // Линия между шагами «прорисовывается» по мере прокрутки
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })

  return (
    <section id="how" aria-labelledby="how-title" className="relative bg-paper-2 py-24 md:py-32">
      <div className="wrap">
        <SectionHeading id="how-title" eyebrow={L.how.eyebrow} title={L.how.title} />
        <ol ref={ref} className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div aria-hidden="true" className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 rounded-full bg-text/10 lg:block">
            <motion.div style={{ scaleX: scrollYProgress }} className="bg-brand-gradient h-full origin-left rounded-full" />
          </div>
          {L.how.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="relative flex flex-col items-start lg:items-center lg:text-center">
              <span className="relative z-10 grid size-14 place-items-center rounded-full bg-ink font-display text-lg font-bold text-white shadow-[0_10px_30px_-10px_rgb(14_12_27/0.6)] ring-8 ring-paper-2">
                {pad2(i + 1)}
              </span>
              <h3 className="h3 mt-6 text-text">{s.title}</h3>
              <p className="mt-3 max-w-xs text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
