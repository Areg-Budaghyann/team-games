/* Все языки сайта. Чтобы добавить язык:
   1) скопируйте en.ts → hy.ts и переведите тексты (тип Locale подскажет, если что-то пропущено);
   2) добавьте его сюда;
   3) добавьте строку в SITE.languages (src/config/site.ts). */
import { en } from './en'
import { ru, type Locale } from './ru'

export type { Locale }

export const LOCALES: Record<string, Locale> = { ru, en }
