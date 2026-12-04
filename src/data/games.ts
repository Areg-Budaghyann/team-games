/* =========================================================
   Каталог игр — данные, которые не зависят от языка:
   цены, цвета, параметры, видео.
   Тексты (название, описание, правила) — в src/i18n/locales/<язык>.ts → games['<id>'].

   Как добавить игру:
   1) добавьте объект в массив GAMES (id — латиницей, без пробелов);
   2) добавьте блок текстов с тем же id в КАЖДЫЙ файл локали
      (TypeScript подскажет, если где-то забыли);
   3) scene — одна из иллюстраций в src/components/scenes/scenes.ts
      ('bridge' | 'tower' | 'pipeline' | 'domino' | 'eggdrop') или ваша новая.
   ========================================================= */

import type { CSSProperties } from 'react'

export type Category = 'creative' | 'strategy' | 'active'
export type SceneName = 'bridge' | 'tower' | 'pipeline' | 'domino' | 'eggdrop'

export interface Video {
  /** id из ссылки youtube.com/watch?v=<id> */
  id: string
  author: string
  title: string
}

export interface Game {
  id: string
  scene: SceneName
  /** Основной цвет игры, светлый фон, тёмный оттенок для текста и светлый — для текста на тёмном */
  accent: string
  accentSoft: string
  accentInk: string
  accentGlow: string
  categories: readonly Category[]
  /** Всего участников */
  players: { min: number; max: number }
  /** Человек в одной команде */
  teamSize: { min: number; max: number }
  /** Минут */
  duration: { min: number; max: number }
  /** м² на группу до 20 человек */
  space: number
  price: { from: number; groupUpTo: number; perExtra: number }
  videos: readonly Video[]
}

export const GAMES = [
  {
    id: 'strong-bridge',
    scene: 'bridge',
    accent: '#FF7A1A', accentSoft: '#FFE6D2', accentInk: '#B4410C', accentGlow: '#FFA866',
    categories: ['creative', 'strategy'],
    players: { min: 10, max: 100 },
    teamSize: { min: 5, max: 8 },
    duration: { min: 90, max: 120 },
    space: 40,
    price: { from: 600, groupUpTo: 20, perExtra: 20 },
    // Сейчас это примеры формата от других организаторов — замените на свои, когда снимете.
    videos: [
      { id: 'OFk-n_raOqU', author: 'Trebound', title: 'Remoto Car Challenge — Team Building Activity' },
      { id: '34ugL7Nhs2U', author: 'NΞW LΞVΞL', title: 'Building the Bridge — Team Building Activity' },
      { id: 'xlwBmrf6240', author: 'StructurePlanet', title: 'Making a Popsicle Bridge & Testing It' },
    ],
  },
  {
    id: 'paper-skyscraper',
    scene: 'tower',
    accent: '#2F6BFF', accentSoft: '#DCE6FF', accentInk: '#1D47C9', accentGlow: '#86A8FF',
    categories: ['creative'],
    players: { min: 10, max: 150 },
    teamSize: { min: 4, max: 6 },
    duration: { min: 45, max: 60 },
    space: 30,
    price: { from: 300, groupUpTo: 20, perExtra: 10 },
    videos: [
      { id: 'Vxkkmnde9ps', author: 'Soft Skills Rock', title: 'Newspaper Tower — Team Building Activity' },
      { id: 'mjESSJkDn3Y', author: 'IKUSA TUBE', title: 'Paper Tower: 30 sheets of A4, 5 minutes' },
      { id: 'lk41Fe1WK6Q', author: 'UCD Teaching & Learning', title: 'Paper Tower Challenge' },
    ],
  },
  {
    id: 'human-pipeline',
    scene: 'pipeline',
    accent: '#12B886', accentSoft: '#D3F4E7', accentInk: '#08795A', accentGlow: '#5BE0B3',
    categories: ['active', 'strategy'],
    players: { min: 10, max: 120 },
    teamSize: { min: 6, max: 12 },
    duration: { min: 45, max: 60 },
    space: 50,
    price: { from: 350, groupUpTo: 20, perExtra: 12 },
    videos: [
      { id: 'ZctYuv1GgPY', author: 'Sieger Group', title: 'Pipeline or Marble Run — Team Building Activity' },
      { id: 'ti1KSYaxES8', author: 'Uttarakhand YATRA', title: 'Pipeline Team Building Activity' },
    ],
  },
  {
    id: 'domino-effect',
    scene: 'domino',
    accent: '#8B5CF6', accentSoft: '#EAE1FF', accentInk: '#6234D6', accentGlow: '#B89CFF',
    categories: ['creative', 'strategy'],
    players: { min: 20, max: 300 },
    teamSize: { min: 5, max: 8 },
    duration: { min: 120, max: 180 },
    space: 60,
    price: { from: 900, groupUpTo: 30, perExtra: 20 },
    videos: [
      { id: 'ufwCJK-5dSc', author: 'Team building Thailand', title: 'Chain Reaction Domino Effect — indoor corporate event' },
      { id: 'NFPw9CKxOi0', author: 'Team building Thailand', title: 'Chain Reaction Domino Effect — Rayong Marriott' },
      { id: 'Dq2UR-gCsYM', author: 'Montee Teambuilding & Events', title: 'Domino Day — Mega Chain Reaction Team Event' },
    ],
  },
  {
    id: 'egg-drop',
    scene: 'eggdrop',
    accent: '#F0407A', accentSoft: '#FFE0EA', accentInk: '#B81D55', accentGlow: '#FF8DB2',
    categories: ['creative', 'strategy'],
    players: { min: 10, max: 150 },
    teamSize: { min: 4, max: 6 },
    duration: { min: 60, max: 90 },
    space: 40,
    price: { from: 500, groupUpTo: 20, perExtra: 15 },
    // Примеры формата Egg Drop от других организаторов — замените на свои, когда снимете.
    videos: [
      { id: 'FJ35g0_UIEM', author: 'Sydney Corporate Training', title: 'Team building — the Egg Drop' },
      { id: 'X1grMufcYYY', author: 'YouTube', title: 'Egg Drop Challenge: Team Building' },
      { id: '6c4LFAfz9PU', author: 'YouTube', title: 'Egg Drop Team Building Game' },
    ],
  },
] as const satisfies readonly Game[]

export type GameId = (typeof GAMES)[number]['id']

export const CATEGORIES = ['all', 'creative', 'strategy', 'active'] as const
export type CategoryFilter = (typeof CATEGORIES)[number]

/** Старые адреса игр → новые, чтобы ранее разосланные ссылки продолжали работать */
const LEGACY_IDS: Record<string, string> = { 'fragile-cargo': 'strong-bridge' }

export function findGame(id: string | undefined): Game | undefined {
  const real = (id && LEGACY_IDS[id]) || id
  return (GAMES as readonly Game[]).find((g) => g.id === real)
}

/** CSS-переменные акцента для блока игры */
export function accentStyle(g: Game): CSSProperties {
  return {
    '--accent': g.accent,
    '--accent-soft': g.accentSoft,
    '--accent-ink': g.accentInk,
    '--accent-glow': g.accentGlow,
  } as CSSProperties
}
