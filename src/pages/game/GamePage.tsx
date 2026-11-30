import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { ContactSection } from '../../components/ContactSection'
import { VideoLightbox } from '../../components/video/VideoLightbox'
import { SITE } from '../../config/site'
import { useBooking } from '../../context/booking'
import { accentStyle, findGame } from '../../data/games'
import { useI18n } from '../../i18n/context'
import { useDocumentMeta } from '../../lib/useDocumentMeta'
import { useSectionNav } from '../../lib/useSectionNav'
import { GameHero } from './GameHero'
import { GameAbout, GameCta, GameOthers, GameResources, GameSteps, GameWinner } from './GameSections'
import { GameVideos } from './GameVideos'

export function GamePage() {
  const { id } = useParams()
  const game = findGame(id)
  if (!game) return <Navigate to="/" replace />
  return <GamePageInner key={game.id} gameId={game.id} />
}

function GamePageInner({ gameId }: { gameId: string }) {
  const g = findGame(gameId)!
  const { game } = useI18n()
  const tx = game(g.id)
  const { setGame } = useBooking()
  const goTo = useSectionNav()
  // Открытое видео: номер ролика или null
  const [video, setVideo] = useState<number | null>(null)

  useDocumentMeta(`${tx.name} — ${SITE.brand}`, tx.short)

  // В форме заявки сразу выбрана эта игра
  useEffect(() => {
    setGame(g.id)
    return () => setGame('')
  }, [g.id, setGame])

  const book = () => goTo('contact', { game: g.id })

  return (
    // Цвет игры (--accent) действует на всю страницу, включая форму
    <div style={accentStyle(g)}>
      <GameHero game={g} tx={tx} onBook={book} onWatch={() => setVideo(0)} />
      <GameAbout game={g} tx={tx} onBook={book} />
      <GameVideos videos={g.videos} onPlay={setVideo} />
      <GameResources tx={tx} />
      <GameSteps tx={tx} />
      <GameWinner tx={tx} />
      <GameCta tx={tx} onBook={book} />
      <GameOthers game={g} />
      <ContactSection />
      <VideoLightbox videos={g.videos} index={video} onChange={setVideo} />
    </div>
  )
}
