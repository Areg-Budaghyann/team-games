import { useMemo, useState, type ReactNode } from 'react'
import { BookingContext } from './booking'

export function BookingProvider({ children }: { children: ReactNode }) {
  const [game, setGame] = useState('')
  const value = useMemo(() => ({ game, setGame }), [game])
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}
