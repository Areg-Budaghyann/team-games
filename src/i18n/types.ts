/** Тексты одной игры на одном языке */
export interface GameText {
  name: string
  tagline: string
  short: string
  about: string[]
  weBring: string[]
  youProvide: string[]
  steps: { title: string; time: string; text: string }[]
  winner: string
  variations: string[]
  skills: string[]
}
