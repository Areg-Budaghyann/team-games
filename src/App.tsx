import { MotionConfig } from 'motion/react'
import { HashRouter, Navigate, Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import { BookingProvider } from './context/BookingProvider'
import { I18nProvider } from './i18n/I18nProvider'
import { GamePage } from './pages/game/GamePage'
import { HomePage } from './pages/home/HomePage'

/*
  Маршруты (в адресе после #, чтобы сайт работал на любом статическом хостинге без настройки сервера):
    #/             — главная
    #/game/<id>    — страница игры
*/
export default function App() {
  return (
    // reducedMotion="user": если в системе включено «Уменьшить движение», анимации сдвига отключаются
    <MotionConfig reducedMotion="user">
      <I18nProvider>
        <BookingProvider>
          <HashRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="game/:id" element={<GamePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </HashRouter>
        </BookingProvider>
      </I18nProvider>
    </MotionConfig>
  )
}
