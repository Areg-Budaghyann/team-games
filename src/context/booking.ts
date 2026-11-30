import { createContext, useContext } from 'react'

/** Какая игра выбрана в форме заявки ('' — «посоветуйте», 'bundle' — турнир) */
export interface Booking {
  game: string
  setGame: (id: string) => void
}

export const BookingContext = createContext<Booking>({ game: '', setGame: () => {} })

export const useBooking = () => useContext(BookingContext)
