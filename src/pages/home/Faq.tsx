import { ArrowRight, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { Prop } from '../../components/scenes/Scene'
import { btn } from '../../components/ui/button'
import { Reveal } from '../../components/ui/Reveal'
import { useI18n } from '../../i18n/context'
import { cn } from '../../lib/format'
import { useSectionNav } from '../../lib/useSectionNav'

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <div className={cn('rounded-3xl bg-white ring-1 transition-shadow duration-300', open ? 'shadow-[0_24px_50px_-30px_rgb(22_20_42/0.45)] ring-text/10' : 'ring-line')}>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 rounded-3xl px-6 py-5 text-left text-lg font-semibold text-text md:px-8 md:py-6"
        >
          {q}
          <span
            className={cn(
              'grid size-10 shrink-0 place-items-center rounded-full transition-all duration-300',
              open ? 'rotate-45 bg-ink text-white' : 'bg-paper text-text',
            )}
          >
            <Plus className="size-5" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-muted md:px-8 md:pb-7">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const { L } = useI18n()
  const goTo = useSectionNav()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-paper-2 py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{L.faq.eyebrow}</p>
          <h2 id="faq-title" className="h2 mt-4 text-text">{L.faq.title}</h2>
          <p className="mt-5 text-lg text-muted">{L.contact.text}</p>
          <button type="button" onClick={() => goTo('contact')} className={btn('dark', 'lg', 'mt-8')}>
            {L.nav.book}
            <ArrowRight className="size-5 group-hover/btn:translate-x-1" />
          </button>
          <Prop name="egg" className="mt-12 hidden size-32 -rotate-6 lg:block" />
        </Reveal>
        <div className="flex flex-col gap-3">
          {L.faq.items.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05} y={16}>
              <FaqItem q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
