import { ContactSection } from '../../components/ContactSection'
import { Marquee } from '../../components/ui/Marquee'
import { SITE } from '../../config/site'
import { useI18n } from '../../i18n/context'
import { fmt } from '../../lib/format'
import { useDocumentMeta } from '../../lib/useDocumentMeta'
import { Faq } from './Faq'
import { GamesSection } from './GamesSection'
import { Hero } from './Hero'
import { HowItWorks } from './HowItWorks'
import { Included } from './Included'

export function HomePage() {
  const { L } = useI18n()
  useDocumentMeta(fmt(L.meta.title, { brand: SITE.brand }), L.meta.description)

  return (
    <>
      <Hero />
      {/* Наклонная бегущая строка на стыке первого экрана и каталога */}
      <div className="relative z-10 -my-8 -rotate-2 py-2">
        <Marquee items={L.marquee} className="bg-brand-gradient py-4 text-ink shadow-[0_20px_50px_-20px_rgb(255_61_129/0.6)] md:py-5" />
      </div>
      <GamesSection />
      <HowItWorks />
      <Included />
      <Faq />
      <ContactSection />
    </>
  )
}
