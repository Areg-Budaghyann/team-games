/* =========================================================
   Настройки сайта. Всё, что чаще всего меняют, — здесь.
   ========================================================= */
window.SITE_CONFIG = {
  // Название компании (логотип, заголовок вкладки, футер)
  brand: 'Huddle',

  // Язык по умолчанию и список языков.
  // Чтобы добавить язык: создайте assets/js/locales/<code>.js,
  // подключите его в index.html и добавьте строку сюда.
  defaultLang: 'ru',
  languages: [
    { code: 'ru', label: 'RU', name: 'Русский', locale: 'ru-RU' },
    { code: 'en', label: 'EN', name: 'English', locale: 'en-US' }
  ],

  // Валюта цен (ISO-код: USD, EUR, RUB, AMD, KZT, GEL …).
  // Сами цены — в assets/js/data/games.js
  currency: 'USD',

  // Контакты (подставьте свои)
  contacts: {
    phone: '+0 (000) 000-00-00',
    email: 'hello@example.com',
    telegram: 'https://t.me/your_username',
    whatsapp: 'https://wa.me/00000000000',
    instagram: 'https://instagram.com/your_account'
  },

  // Куда отправлять заявки из формы.
  // Пусто → откроется почтовый клиент с готовым письмом на contacts.email.
  // Можно указать адрес Formspree / Getform / своего бэкенда (POST JSON).
  form: {
    endpoint: ''
  }
};
