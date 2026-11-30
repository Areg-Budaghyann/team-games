/* =========================================================
   Каталог игр — данные, которые не зависят от языка:
   цены, цвета, параметры, видео.
   Тексты (название, описание, правила) — в assets/js/locales/<язык>.js → games['<id>'].

   Как добавить игру:
   1) добавьте объект в этот массив (id — латиницей, без пробелов);
   2) добавьте блок текстов с тем же id в КАЖДЫЙ файл локали;
   3) scene — одна из иллюстраций в assets/js/scenes.js
      ('bridge' | 'tower' | 'pipeline' | 'domino') или ваша новая.
   ========================================================= */
window.GAMES = [
  {
    id: 'fragile-cargo',
    scene: 'bridge',
    accent: '#FF7A1A', accentSoft: '#FFE6D2', accentInk: '#B4410C',
    categories: ['creative', 'strategy'],
    players: { min: 10, max: 100 },   // всего участников
    teamSize: { min: 5, max: 8 },     // человек в одной команде
    duration: { min: 90, max: 120 },  // минут
    space: 40,                        // м² на группу до 20 человек
    price: { from: 600, groupUpTo: 20, perExtra: 20 },
    // Видео с YouTube (id из ссылки youtube.com/watch?v=<id>).
    // Сейчас это примеры формата от других организаторов — замените на свои, когда снимете.
    videos: [
      { id: 'OFk-n_raOqU', author: 'Trebound', title: 'Remoto Car Challenge — Team Building Activity' },
      { id: '34ugL7Nhs2U', author: 'NΞW LΞVΞL', title: 'Building the Bridge — Team Building Activity' },
      { id: 'xlwBmrf6240', author: 'StructurePlanet', title: 'Making a Popsicle Bridge & Testing It' }
    ]
  },
  {
    id: 'paper-skyscraper',
    scene: 'tower',
    accent: '#2F6BFF', accentSoft: '#DCE6FF', accentInk: '#1D47C9',
    categories: ['creative'],
    players: { min: 10, max: 150 },
    teamSize: { min: 4, max: 6 },
    duration: { min: 45, max: 60 },
    space: 30,
    price: { from: 300, groupUpTo: 20, perExtra: 10 },
    videos: [
      { id: 'Vxkkmnde9ps', author: 'Soft Skills Rock', title: 'Newspaper Tower — Team Building Activity' },
      { id: 'mjESSJkDn3Y', author: 'IKUSA TUBE', title: 'Paper Tower: 30 sheets of A4, 5 minutes' },
      { id: 'lk41Fe1WK6Q', author: 'UCD Teaching & Learning', title: 'Paper Tower Challenge' }
    ]
  },
  {
    id: 'human-pipeline',
    scene: 'pipeline',
    accent: '#12B886', accentSoft: '#D3F4E7', accentInk: '#08795A',
    categories: ['active', 'strategy'],
    players: { min: 10, max: 120 },
    teamSize: { min: 6, max: 12 },
    duration: { min: 45, max: 60 },
    space: 50,
    price: { from: 350, groupUpTo: 20, perExtra: 12 },
    videos: [
      { id: 'ZctYuv1GgPY', author: 'Sieger Group', title: 'Pipeline or Marble Run — Team Building Activity' },
      { id: 'ti1KSYaxES8', author: 'Uttarakhand YATRA', title: 'Pipeline Team Building Activity' }
    ]
  },
  {
    id: 'domino-effect',
    scene: 'domino',
    accent: '#8B5CF6', accentSoft: '#EAE1FF', accentInk: '#6234D6',
    categories: ['creative', 'strategy'],
    players: { min: 20, max: 300 },
    teamSize: { min: 5, max: 8 },
    duration: { min: 120, max: 180 },
    space: 60,
    price: { from: 900, groupUpTo: 30, perExtra: 20 },
    videos: [
      { id: 'ufwCJK-5dSc', author: 'Team building Thailand', title: 'Chain Reaction Domino Effect — indoor corporate event' },
      { id: 'NFPw9CKxOi0', author: 'Team building Thailand', title: 'Chain Reaction Domino Effect — Rayong Marriott' },
      { id: 'Dq2UR-gCsYM', author: 'Montee Teambuilding & Events', title: 'Domino Day — Mega Chain Reaction Team Event' }
    ]
  }
];
