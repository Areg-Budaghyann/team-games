import { EighthNotes, Gift, Mic, Package } from 'lucide-react'
import { Prop } from '../../components/scenes/Scene'
import { Reveal } from '../../components/ui/Reveal'
import { useI18n } from '../../i18n/context'

const ITEMS = [
  { Icon: Mic, color: '#FF5A2C', soft: '#FFE3D8' },
  { Icon: Package, color: '#2F6BFF', soft: '#DCE6FF' },
  { Icon: Gift, color: '#12B886', soft: '#D3F4E7' },
  { Icon: EighthNotes, color: '#8B5CF6', soft: '#EAE1FF' },
]

export function Included() {
  const { L } = useI18n()
  return (
    <section aria-labelledby="included-title" className="bg-paper py-24 md:py-32">
      <div className="wrap grid gap-5 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr] lg:grid-rows-2">
        <Reveal className="relative overflow-hidden rounded-4xl bg-ink p-8 text-white md:col-span-2 md:p-10 lg:col-span-1 lg:row-span-2">
          <div aria-hidden="true" className="absolute -right-24 -bottom-24 size-80 rounded-full bg-[#FF7A1A] opacity-35 blur-[90px]" />
          <div aria-hidden="true" className="noise absolute inset-0" />
          <div className="relative flex h-full flex-col">
            <p className="eyebrow eyebrow--light">{L.included.eyebrow}</p>
            <h2 id="included-title" className="h2 mt-4 lg:text-[clamp(1.9rem,2.6vw,2.6rem)]">{L.included.title}</h2>
            <p className="mt-5 text-lg text-white/65">{L.included.text}</p>
            <div className="mt-10 flex items-end gap-3 lg:mt-auto">
              <Prop name="car" className="size-28 drop-shadow-xl" />
              <Prop name="pipe" className="size-24 -rotate-6 drop-shadow-xl" />
            </div>
          </div>
        </Reveal>

        {L.included.items.map((it, i) => {
          const { Icon, color, soft } = ITEMS[i % ITEMS.length]
          return (
            <Reveal
              key={it.title}
              delay={0.08 * i}
              className="group hover-lift rounded-4xl bg-white p-7 ring-1 ring-line transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgb(22_20_42/0.4)] md:p-8"
            >
              <span className="grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6" style={{ background: soft, color }}>
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="h3 mt-6 text-text">{it.title}</h3>
              <p className="mt-2 text-muted">{it.text}</p>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
