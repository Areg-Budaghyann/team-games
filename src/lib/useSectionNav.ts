import { useCallback } from 'react'
import { useNavigate } from 'react-router'
import { useBooking } from '../context/booking'
import { scrollToElement } from './scroll'

export interface NavState {
  scrollTo?: string
}

/**
 * Переход к секции по id. Если секция есть на текущей странице — плавная прокрутка,
 * иначе — переход на главную и прокрутка там (см. ScrollManager в Layout).
 * game — какую игру подставить в форму заявки.
 */
export function useSectionNav() {
  const navigate = useNavigate()
  const { setGame } = useBooking()
  return useCallback(
    (id: string, opts?: { game?: string }) => {
      if (opts?.game !== undefined) setGame(opts.game)
      const el = document.getElementById(id)
      if (el) {
        scrollToElement(el, true)
        return
      }
      navigate('/', { state: { scrollTo: id } satisfies NavState })
    },
    [navigate, setGame],
  )
}
