/* =========================================================
   Настройки сайта. Всё, что чаще всего меняют, — здесь.
   ========================================================= */

export interface LanguageOption {
  code: string
  label: string
  name: string
  locale: string
}

export const SITE = {
  // Название компании (логотип, заголовок вкладки, футер).
  // Ещё встречается в index.html (<title>, og:*) и public/site.webmanifest.
  brand: 'Huddle',

  // Язык по умолчанию и список языков.
  // Чтобы добавить язык: создайте src/i18n/locales/<code>.ts,
  // зарегистрируйте его в src/i18n/locales/index.ts и добавьте строку сюда.
  defaultLang: 'ru',
  languages: [
    { code: 'ru', label: 'RU', name: 'Русский', locale: 'ru-RU' },
    { code: 'en', label: 'EN', name: 'English', locale: 'en-US' },
    { code: 'hy', label: 'HY', name: 'Հայերեն', locale: 'hy-AM' },
  ] satisfies LanguageOption[] as LanguageOption[],

  // Валюта цен (ISO-код: USD, EUR, RUB, AMD, KZT, GEL …). Сами цены — в src/data/games.ts
  currency: 'USD',

  // Контакты (подставьте свои). Пустая строка — пункт не показывается.
  contacts: {
    phone: '+0 (000) 000-00-00',
    email: 'hello@example.com',
    telegram: 'https://t.me/your_username',
    whatsapp: 'https://wa.me/00000000000',
    instagram: 'https://instagram.com/your_account',
  },

  // Куда отправлять заявки из формы.
  // Пусто → откроется почтовый клиент с готовым письмом на contacts.email.
  // Можно указать адрес Formspree / Getform / своего бэкенда (POST JSON).
  form: {
    endpoint: '',
  },
}
