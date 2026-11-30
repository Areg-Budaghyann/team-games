/* =========================================================
   Приложение сайта — без фреймворков и сборки.

   Маршруты (hash):  #/             — главная
                     #/game/<id>    — страница игры
   Язык:  ?lang=xx  →  сохранённый выбор  →  язык браузера  →  defaultLang

   Источники данных:
     SITE_CONFIG (config.js)   — бренд, контакты, валюта, языки, форма
     GAMES (data/games.js)     — цены, цвета, параметры, видео
     LOCALES (locales/*.js)    — все тексты
     SCENES / PROPS (scenes.js)— анимированные иллюстрации
   ========================================================= */
(function () {
  'use strict';

  const CFG = window.SITE_CONFIG;
  const GAMES = window.GAMES;
  const LOCALES = window.LOCALES;
  const SCENES = window.SCENES;
  const PROPS = window.PROPS;

  const LANG_KEY = 'site.lang';
  const IS_FILE = location.protocol === 'file:';
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const CATEGORIES = ['all', 'creative', 'strategy', 'active'];

  const state = {
    lang: detectLang(),
    filter: 'all',
    pendingScroll: null,
    pendingGame: null
  };

  const els = {
    header: document.getElementById('site-header'),
    main: document.getElementById('main'),
    footer: document.getElementById('site-footer')
  };

  /* =========================================================
     Переводы и форматирование
     ========================================================= */

  function availableLanguages() {
    return CFG.languages.filter((l) => LOCALES[l.code]);
  }

  function detectLang() {
    const codes = availableLanguages().map((l) => l.code);
    const ok = (c) => !!c && codes.indexOf(c) !== -1;
    let fromUrl = null;
    try { fromUrl = new URLSearchParams(location.search).get('lang'); } catch (e) { /* ignore */ }
    if (ok(fromUrl)) return fromUrl;
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (ok(saved)) return saved;
    } catch (e) { /* localStorage может быть недоступен */ }
    const browser = navigator.languages || [navigator.language || ''];
    for (const l of browser) {
      const c = String(l).slice(0, 2).toLowerCase();
      if (ok(c)) return c;
    }
    return ok(CFG.defaultLang) ? CFG.defaultLang : codes[0];
  }

  function lookup(obj, path) {
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
  }

  // t('game.priceGroup', { n: 20 }) → «за группу до 20 человек»
  function t(key, vars) {
    let v = lookup(LOCALES[state.lang], key);
    if (v === undefined) v = lookup(LOCALES[CFG.defaultLang], key);
    if (v === undefined) {
      console.warn('[i18n] нет перевода:', key);
      return key;
    }
    if (typeof v === 'string' && vars) {
      v = v.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    }
    return v;
  }

  // Тексты игры с подстраховкой: чего нет в текущем языке — берём из языка по умолчанию
  function gameText(id) {
    const base = (LOCALES[CFG.defaultLang].games || {})[id] || {};
    const cur = (LOCALES[state.lang].games || {})[id] || {};
    return Object.assign({}, base, cur);
  }

  function localeTag() {
    const l = CFG.languages.find((x) => x.code === state.lang);
    return (l && l.locale) || state.lang;
  }

  function money(n) {
    try {
      return new Intl.NumberFormat(localeTag(), {
        style: 'currency', currency: CFG.currency, minimumFractionDigits: 0, maximumFractionDigits: 0
      }).format(n);
    } catch (e) {
      return n + ' ' + CFG.currency;
    }
  }

  /* =========================================================
     Утилиты разметки
     ========================================================= */

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  const pad2 = (n) => String(n).padStart(2, '0');

  function accentVars(g) {
    return `--accent:${g.accent};--accent-soft:${g.accentSoft};--accent-ink:${g.accentInk}`;
  }

  const ICONS = {
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.6 14.3c2.5.3 4.2 2 4.9 4.9"/>',
    team: '<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.2"/><circle cx="19" cy="10" r="2.2"/><path d="M6.5 20c.6-3.4 2.8-5.3 5.5-5.3s4.9 1.9 5.5 5.3"/><path d="M1.8 18.5c.4-2.3 1.7-3.6 3.6-3.8M22.2 18.5c-.4-2.3-1.7-3.6-3.6-3.8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    area: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M8 3.5v3M3.5 8h3M16 20.5v-3M20.5 16h-3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    phone: '<path d="M6.6 3.5h2.6l1.4 4.2-2 1.4a12 12 0 0 0 6.3 6.3l1.4-2 4.2 1.4v2.6a2.1 2.1 0 0 1-2.1 2.1A15.9 15.9 0 0 1 4.5 5.6a2.1 2.1 0 0 1 2.1-2.1z"/>',
    send: '<path d="M21 3.5L3 10.8l6.8 2.4L12.2 20l3.1-5.2L21 3.5z"/><path d="M9.8 13.2L21 3.5"/>',
    chat: '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5z"/>',
    insta: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4z"/><path d="M8 6H4.5A3.5 3.5 0 0 0 8 10M16 6h3.5A3.5 3.5 0 0 1 16 10M12 13v4M8.5 20.5h7M10 17h4v3.5h-4z"/>',
    box: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
    venue: '<path d="M4 20.5V9l8-5 8 5v11.5"/><path d="M9.5 20.5v-6h5v6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
    gift: '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5"/><path d="M12 8c-1.5-3-5-3.5-5.5-1.5S9 8 12 8zm0 0c1.5-3 5-3.5 5.5-1.5S15 8 12 8z"/>',
    music: '<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    spark: '<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/>'
  };

  function icon(name, size = 20) {
    return `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;
  }

  function logoMark() {
    return `<svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="14" cy="15" r="9.5" fill="#FFC23D" stroke="#1C1A33" stroke-width="2.6"/>
      <circle cx="26" cy="15" r="9.5" fill="#FF5A2C" stroke="#1C1A33" stroke-width="2.6"/>
      <circle cx="20" cy="26" r="9.5" fill="#2F6BFF" stroke="#1C1A33" stroke-width="2.6"/>
    </svg>`;
  }

  function sectionHead(eyebrow, title, text, extra = '', center = false) {
    return `<div class="section-head${center ? ' section-head--center' : ''} reveal">
      <div class="section-head__main">
        <p class="eyebrow">${esc(eyebrow)}</p>
        <h2 class="h2">${esc(title)}</h2>
        ${text ? `<p class="section-head__text">${esc(text)}</p>` : ''}
      </div>${extra}
    </div>`;
  }

  function checkList(items, cls = '') {
    return `<ul class="check-list ${cls}">${(items || []).map((x) =>
      `<li><span class="check">${icon('check', 14)}</span><span>${esc(x)}</span></li>`).join('')}</ul>`;
  }

  /* =========================================================
     Шапка и подвал
     ========================================================= */

  function langSwitch(extraClass = '') {
    return `<div class="lang ${extraClass}" role="group" aria-label="${esc(t('nav.language'))}">${availableLanguages().map((l) =>
      `<button type="button" data-lang="${l.code}" aria-pressed="${l.code === state.lang}" title="${esc(l.name)}" lang="${l.code}">${esc(l.label)}</button>`
    ).join('')}</div>`;
  }

  function navLinks() {
    return [['games', 'nav.games'], ['how', 'nav.how'], ['faq', 'nav.faq'], ['contact', 'nav.contact']]
      .map(([id, key]) => `<a href="#/" data-scroll="${id}">${esc(t(key))}</a>`).join('');
  }

  function headerHTML() {
    return `
      <div class="container header__inner">
        <a class="logo" href="#/" aria-label="${esc(CFG.brand)} — ${esc(t('nav.home'))}">${logoMark()}<span class="logo__text">${esc(CFG.brand)}</span></a>
        <nav class="nav" aria-label="${esc(t('footer.nav'))}">${navLinks()}</nav>
        <div class="header__actions">
          ${langSwitch()}
          <a class="btn btn--primary btn--sm header__cta" href="#/" data-scroll="contact">${esc(t('nav.book'))}</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-panel" aria-label="${esc(t('nav.menu'))}">${icon('menu', 22)}</button>
        </div>
      </div>
      <div class="mobile-panel" id="mobile-panel">
        <div class="container mobile-panel__inner">
          <nav class="mobile-nav" aria-label="${esc(t('footer.nav'))}">${navLinks()}</nav>
          <a class="btn btn--primary btn--block btn--lg" href="#/" data-scroll="contact">${esc(t('nav.book'))}</a>
        </div>
      </div>`;
  }

  function footerHTML() {
    const c = CFG.contacts;
    const socials = [
      c.telegram && `<a href="${esc(c.telegram)}" target="_blank" rel="noopener" aria-label="Telegram">${icon('send', 18)}</a>`,
      c.whatsapp && `<a href="${esc(c.whatsapp)}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('chat', 18)}</a>`,
      c.instagram && `<a href="${esc(c.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${icon('insta', 18)}</a>`
    ].filter(Boolean).join('');
    return `
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <a class="logo logo--light" href="#/">${logoMark()}<span class="logo__text">${esc(CFG.brand)}</span></a>
            <p>${esc(t('footer.tagline'))}</p>
            ${langSwitch('lang--dark')}
          </div>
          <div>
            <p class="footer__title">${esc(t('nav.games'))}</p>
            <ul class="footer__list">${GAMES.map((g) => `<li><a href="#/game/${g.id}">${esc(gameText(g.id).name)}</a></li>`).join('')}</ul>
          </div>
          <div>
            <p class="footer__title">${esc(t('footer.nav'))}</p>
            <ul class="footer__list">${[['how', 'nav.how'], ['faq', 'nav.faq'], ['contact', 'nav.contact']]
              .map(([id, key]) => `<li><a href="#/" data-scroll="${id}">${esc(t(key))}</a></li>`).join('')}</ul>
          </div>
          <div>
            <p class="footer__title">${esc(t('footer.contacts'))}</p>
            <ul class="footer__list">
              ${c.phone ? `<li><a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a></li>` : ''}
              ${c.email ? `<li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>` : ''}
            </ul>
            <div class="footer__socials">${socials}</div>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} ${esc(CFG.brand)}. ${esc(t('footer.rights'))}</span>
        </div>
      </div>`;
  }

  /* =========================================================
     Главная страница
     ========================================================= */

  // Рукописная стрелка: 'up-right' или 'down'
  function noteArrow(dir) {
    if (dir === 'down') {
      return `<svg class="hero-note__arrow hero-note__arrow--down" viewBox="0 0 40 50" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 4 C6 20 12 34 28 43"/><path d="M16 44 L29 44 L26 31"/></svg>`;
    }
    return `<svg class="hero-note__arrow" viewBox="0 0 80 40" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 34 C28 34 50 28 66 10"/><path d="M53 11 L67 9 L68 23"/></svg>`;
  }

  // Вращающаяся надпись по кругу с логотипом в центре
  function heroRing() {
    return `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs><path id="hero-ring-path" d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0"/></defs>
      <circle cx="100" cy="100" r="95" fill="#fff" stroke="#1C1A33" stroke-width="3"/>
      <circle cx="100" cy="100" r="52" fill="none" stroke="#1C1A33" stroke-width="2" stroke-dasharray="3 6"/>
      <g class="hero__ring-text">
        <text font-family="Unbounded, Manrope, sans-serif" font-weight="700" font-size="14" fill="#1C1A33">
          <textPath href="#hero-ring-path" textLength="448" lengthAdjust="spacing">${esc(t('hero.ring'))}</textPath>
        </text>
      </g>
      <g transform="translate(70 70) scale(1.5)">
        <circle cx="14" cy="15" r="9.5" fill="#FFC23D" stroke="#1C1A33" stroke-width="2.2"/>
        <circle cx="26" cy="15" r="9.5" fill="#FF5A2C" stroke="#1C1A33" stroke-width="2.2"/>
        <circle cx="20" cy="26" r="9.5" fill="#2F6BFF" stroke="#1C1A33" stroke-width="2.2"/>
      </g>
    </svg>`;
  }

  function heroHTML() {
    return `
      <section class="hero">
        <div class="container hero__grid">
          <div class="hero__inner">
            <p class="hero__eyebrow"><span class="pulse-dot" aria-hidden="true"></span>${esc(t('hero.eyebrow'))}</p>
            <h1 class="hero__title"><span class="hero__line">${esc(t('hero.title'))}</span> <span class="mark">${esc(t('hero.titleAccent'))}</span></h1>
            <p class="hero__subtitle">${esc(t('hero.subtitle'))}</p>
            <div class="hero__cta">
              <a class="btn btn--primary btn--lg" href="#/" data-scroll="games">${esc(t('hero.ctaPrimary'))}${icon('arrowRight')}</a>
              <a class="btn btn--lg" href="#/" data-scroll="contact">${esc(t('hero.ctaSecondary'))}</a>
            </div>
          </div>
          <div class="hero__stage" aria-hidden="true">
            <div class="hero__blob"></div>
            <div class="hero__ring">${heroRing()}</div>
            <div class="sticker sticker--egg">${PROPS.egg()}</div>
            <div class="sticker sticker--sheet">${PROPS.sheet()}</div>
            <div class="sticker sticker--pipe">${PROPS.pipe()}</div>
            <div class="sticker sticker--car">${PROPS.car()}</div>
            <div class="sticker sticker--domino">${PROPS.domino()}</div>
            <span class="hero-note hero-note--egg"><span>${esc(t('hero.notes.egg'))}</span>${noteArrow('up-right')}</span>
            <span class="hero-note hero-note--paper"><span>${esc(t('hero.notes.paper'))}</span>${noteArrow('down')}</span>
          </div>
        </div>
        <div class="container">
          <dl class="stats">${t('stats').map((s) =>
            `<div class="stat"><dt class="stat__label">${esc(s.label)}</dt><dd class="stat__value">${esc(s.value)}</dd></div>`
          ).join('')}</dl>
        </div>
      </section>`;
  }

  function matchesFilter(g) {
    return state.filter === 'all' || g.categories.indexOf(state.filter) !== -1;
  }

  function gameCardHTML(g, i) {
    const tx = gameText(g.id);
    return `
      <div class="game-card-wrap reveal" data-cats="${g.categories.join(' ')}"${matchesFilter(g) ? '' : ' hidden'}>
        <article class="game-card" style="${accentVars(g)}">
          <div class="game-card__media scene-frame">
            ${SCENES.render(g.scene, esc(tx.name))}
            <span class="badge-num">${pad2(i + 1)}</span>
            <div class="game-card__tags">${g.categories.map((c) => `<span class="tag">${esc(t('categories.' + c))}</span>`).join('')}</div>
          </div>
          <div class="game-card__body">
            <h3 class="game-card__title"><a href="#/game/${g.id}">${esc(tx.name)}</a></h3>
            <p class="game-card__tagline">${esc(tx.tagline)}</p>
            <p class="game-card__text">${esc(tx.short)}</p>
            <ul class="meta">
              <li>${icon('users', 18)}${g.players.min}–${g.players.max} ${esc(t('units.people'))}</li>
              <li>${icon('clock', 18)}${g.duration.min}–${g.duration.max} ${esc(t('units.min'))}</li>
            </ul>
            <div class="game-card__foot">
              <p class="price-mini"><span>${esc(t('card.from'))}</span> <strong>${esc(money(g.price.from))}</strong> <small>${esc(t('card.upTo', { n: g.price.groupUpTo }))}</small></p>
              <span class="more" aria-hidden="true">${esc(t('card.more'))}${icon('arrowRight', 18)}</span>
            </div>
          </div>
        </article>
      </div>`;
  }

  function gamesSectionHTML() {
    const filters = `<div class="filters" role="group" aria-label="${esc(t('gamesSection.filterLabel'))}">${CATEGORIES.map((c) =>
      `<button type="button" class="chip" data-filter="${c}" aria-pressed="${state.filter === c}">${esc(t('categories.' + c))}</button>`
    ).join('')}</div>`;
    const anyVisible = GAMES.some(matchesFilter);
    return `
      <section class="section" id="games">
        <div class="container">
          ${sectionHead(t('gamesSection.eyebrow'), t('gamesSection.title'), t('gamesSection.text'), filters)}
          <div class="games-grid">${GAMES.map(gameCardHTML).join('')}</div>
          <p class="games-empty"${anyVisible ? ' hidden' : ''}>${esc(t('gamesSection.empty'))}</p>
          <div class="bundle reveal">
            <span class="bundle__icon">${icon('trophy', 30)}</span>
            <div class="bundle__text">
              <h3 class="h3">${esc(t('bundle.title'))}</h3>
              <p>${esc(t('bundle.text'))}</p>
            </div>
            <a class="btn btn--yolk btn--lg" href="#/" data-scroll="contact" data-game="bundle">${esc(t('bundle.cta'))}${icon('arrowRight')}</a>
          </div>
        </div>
      </section>`;
  }

  function howHTML() {
    return `
      <section class="section section--alt" id="how">
        <div class="container">
          ${sectionHead(t('how.eyebrow'), t('how.title'))}
          <ol class="how-steps">${t('how.steps').map((s, i) => `
            <li class="how-step reveal" style="transition-delay:${i * 80}ms">
              <span class="how-step__num">${pad2(i + 1)}</span>
              <h3 class="how-step__title">${esc(s.title)}</h3>
              <p>${esc(s.text)}</p>
            </li>`).join('')}
          </ol>
        </div>
      </section>`;
  }

  function includedHTML() {
    const icons = ['mic', 'box', 'gift', 'music'];
    return `
      <section class="section">
        <div class="container included">
          <div class="included__intro reveal">
            <p class="eyebrow">${esc(t('included.eyebrow'))}</p>
            <h2 class="h2">${esc(t('included.title'))}</h2>
            <p class="section-head__text">${esc(t('included.text'))}</p>
          </div>
          <ul class="included__grid">${t('included.items').map((it, i) => `
            <li class="inc-card reveal" style="transition-delay:${i * 70}ms">
              <span class="inc-card__icon">${icon(icons[i % icons.length], 24)}</span>
              <h3 class="inc-card__title">${esc(it.title)}</h3>
              <p>${esc(it.text)}</p>
            </li>`).join('')}
          </ul>
        </div>
      </section>`;
  }

  function faqHTML() {
    return `
      <section class="section section--alt" id="faq">
        <div class="container">
          ${sectionHead(t('faq.eyebrow'), t('faq.title'), '', '', true)}
          <div class="faq">${t('faq.items').map((f) => `
            <details class="faq__item reveal">
              <summary>${esc(f.q)}<span class="faq__plus">${icon('plus', 20)}</span></summary>
              <div class="faq__answer"><p>${esc(f.a)}</p></div>
            </details>`).join('')}
          </div>
        </div>
      </section>`;
  }

  /* =========================================================
     Форма заявки (общая для всех страниц)
     ========================================================= */

  function field(name, type, required) {
    const ph = lookup(LOCALES[state.lang], 'contact.placeholders.' + name);
    const attrs = [
      `id="f-${name}"`, `name="${name}"`, `type="${type}"`,
      required ? 'required aria-required="true"' : '',
      name === 'name' ? 'autocomplete="name"' : '',
      name === 'company' ? 'autocomplete="organization"' : '',
      type === 'number' ? 'min="1" inputmode="numeric"' : '',
      ph ? `placeholder="${esc(ph)}"` : ''
    ].filter(Boolean).join(' ');
    return `<div class="field">
      <label for="f-${name}">${esc(t('contact.fields.' + name))}${required ? '<span class="req" aria-hidden="true"> *</span>' : ''}</label>
      <input ${attrs}>
    </div>`;
  }

  function contactHTML(selected) {
    const c = CFG.contacts;
    const opt = (value, label) => `<option value="${esc(value)}"${value === selected ? ' selected' : ''}>${esc(label)}</option>`;
    const channels = [
      c.phone && `<a class="channel" href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${icon('phone')}<span>${esc(c.phone)}</span></a>`,
      c.email && `<a class="channel" href="mailto:${esc(c.email)}">${icon('mail')}<span>${esc(c.email)}</span></a>`,
      c.telegram && `<a class="channel" href="${esc(c.telegram)}" target="_blank" rel="noopener">${icon('send')}<span>Telegram</span></a>`,
      c.whatsapp && `<a class="channel" href="${esc(c.whatsapp)}" target="_blank" rel="noopener">${icon('chat')}<span>WhatsApp</span></a>`
    ].filter(Boolean).join('');

    return `
      <section class="section contact" id="contact">
        <div class="container contact__grid">
          <div class="contact__intro reveal">
            <p class="eyebrow">${esc(t('contact.eyebrow'))}</p>
            <h2 class="h2">${esc(t('contact.title'))}</h2>
            <p class="section-head__text">${esc(t('contact.text'))}</p>
            <p class="contact__channels-title">${esc(t('contact.channels'))}</p>
            <div class="channels">${channels}</div>
          </div>
          <form class="form reveal" data-form novalidate>
            ${field('name', 'text', true)}
            ${field('company', 'text', false)}
            ${field('contact', 'text', true)}
            ${field('date', 'date', false)}
            ${field('people', 'number', false)}
            <div class="field">
              <label for="f-game">${esc(t('contact.fields.game'))}</label>
              <select id="f-game" name="game">
                ${opt('', t('contact.gameAny'))}
                ${GAMES.map((g) => opt(g.id, gameText(g.id).name)).join('')}
                ${opt('bundle', t('contact.gameBundle'))}
              </select>
            </div>
            <div class="field field--full">
              <label for="f-message">${esc(t('contact.fields.message'))}</label>
              <textarea id="f-message" name="message" rows="4" placeholder="${esc(t('contact.placeholders.message'))}"></textarea>
            </div>
            <div class="form__foot">
              <button class="btn btn--primary btn--lg" type="submit">${esc(t('contact.submit'))}${icon('send')}</button>
              <p class="form__privacy">${esc(t('contact.privacy'))}</p>
            </div>
            <p class="form__status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </section>`;
  }

  /* =========================================================
     Страница игры
     ========================================================= */

  function thumb(id, quality) {
    return `https://i.ytimg.com/vi/${encodeURIComponent(id)}/${quality}.jpg`;
  }

  function facadeHTML(v) {
    return `<button type="button" class="video__facade" data-video-play="${esc(v.id)}" aria-label="${esc(t('game.videoPlay'))}: ${esc(v.title)}">
      <img src="${thumb(v.id, 'maxresdefault')}" data-fallback="${thumb(v.id, 'hqdefault')}" alt="" decoding="async">
      <span class="video__shade"></span>
      <span class="video__play">${icon('play', 34)}</span>
      <span class="video__caption">${esc(v.title)}</span>
    </button>`;
  }

  function videoNoteText(v) {
    return t('game.videoNote', { author: v.author }) + (IS_FILE ? ' · ' + t('game.videoFile') : '');
  }

  function gameHeroHTML(g, tx) {
    const idx = GAMES.indexOf(g);
    const facts = [
      ['users', t('game.facts.players'), t('game.playersValue', { min: g.players.min, max: g.players.max })],
      ['team', t('game.facts.team'), t('game.teamValue', { min: g.teamSize.min, max: g.teamSize.max })],
      ['clock', t('game.facts.duration'), t('game.durationValue', { min: g.duration.min, max: g.duration.max })],
      ['area', t('game.facts.space'), t('game.spaceValue', { n: g.space })]
    ];
    return `
      <section class="gp-hero">
        <div class="container">
          <a class="back-link" href="#/" data-scroll="games">${icon('arrowLeft', 18)}${esc(t('game.back'))}</a>
          <div class="gp-hero__grid">
            <div class="gp-hero__text">
              <div class="gp-tags">
                <span class="tag tag--ink">${pad2(idx + 1)}</span>
                ${g.categories.map((c) => `<span class="tag">${esc(t('categories.' + c))}</span>`).join('')}
              </div>
              <h1 class="gp-title">${esc(tx.name)}</h1>
              <p class="gp-tagline">${esc(tx.tagline)}</p>
              <p class="gp-lead">${esc(tx.short)}</p>
              <dl class="facts">${facts.map(([ic, label, value]) =>
                `<div class="fact"><dt>${icon(ic, 16)}${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}
              </dl>
              <div class="gp-actions">
                <a class="btn btn--primary btn--lg" href="#/" data-scroll="contact" data-game="${g.id}">${esc(t('game.book'))}${icon('arrowRight')}</a>
                ${g.videos && g.videos.length ? `<a class="btn btn--lg" href="#/" data-scroll="video">${icon('play', 16)}${esc(t('game.watch'))}</a>` : ''}
              </div>
            </div>
            <div class="gp-hero__media scene-frame">${SCENES.render(g.scene, esc(tx.name))}</div>
          </div>
        </div>
      </section>`;
  }

  function gameAboutHTML(g, tx) {
    return `
      <section class="section section--tight" id="about">
        <div class="container gp-about">
          <div class="gp-about__text reveal">
            <p class="eyebrow">${esc(t('game.aboutEyebrow'))}</p>
            <h2 class="h2">${esc(t('game.aboutTitle'))}</h2>
            <div class="prose">${(tx.about || []).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
            <h3 class="h3 gp-subtitle">${esc(t('game.skillsTitle'))}</h3>
            <ul class="skills">${(tx.skills || []).map((s) => `<li class="skill">${icon('spark', 16)}${esc(s)}</li>`).join('')}</ul>
          </div>
          <aside class="price-card reveal" aria-label="${esc(t('game.priceTitle'))}">
            <p class="price-card__label">${esc(t('game.priceTitle'))}</p>
            <p class="price-card__value"><span>${esc(t('game.priceFrom'))}</span> ${esc(money(g.price.from))}</p>
            <p class="price-card__sub">${esc(t('game.priceGroup', { n: g.price.groupUpTo }))}</p>
            <p class="price-card__extra">${esc(t('game.priceExtra', { price: money(g.price.perExtra) }))}</p>
            ${checkList(t('game.priceIncluded'), 'check-list--compact')}
            <a class="btn btn--primary btn--block btn--lg" href="#/" data-scroll="contact" data-game="${g.id}">${esc(t('game.book'))}${icon('arrowRight')}</a>
            <p class="price-card__note">${esc(t('game.priceNote'))}</p>
          </aside>
        </div>
      </section>`;
  }

  function gameVideoHTML(g) {
    if (!g.videos || !g.videos.length) return '';
    const first = g.videos[0];
    const list = g.videos.length > 1
      ? `<div class="video-list" role="group" aria-label="${esc(t('game.videoTitle'))}">${g.videos.map((v, i) => `
          <button type="button" class="video-thumb${i === 0 ? ' is-active' : ''}" data-video-select="${esc(v.id)}" aria-pressed="${i === 0}">
            <span class="video-thumb__img"><img src="${thumb(v.id, 'mqdefault')}" alt="" loading="lazy" decoding="async"><span class="video-thumb__play">${icon('play', 14)}</span></span>
            <span class="video-thumb__title">${esc(v.title)}</span>
          </button>`).join('')}
        </div>`
      : '';
    return `
      <section class="section section--tight" id="video">
        <div class="container">
          ${sectionHead(t('game.videoEyebrow'), t('game.videoTitle'))}
          <div class="video-block reveal">
            <div class="video" data-video-root>${facadeHTML(first)}</div>
            ${list}
            <p class="video-note" data-video-note>${esc(videoNoteText(first))}</p>
          </div>
        </div>
      </section>`;
  }

  function gameResourcesHTML(tx) {
    return `
      <section class="section section--tight">
        <div class="container">
          ${sectionHead(t('game.resourcesEyebrow'), t('game.resourcesTitle'))}
          <div class="res-grid">
            <div class="res-card res-card--accent reveal">
              <h3 class="res-card__title">${icon('box', 22)}${esc(t('game.weBring'))}</h3>
              ${checkList(tx.weBring)}
            </div>
            <div class="res-card reveal">
              <h3 class="res-card__title">${icon('venue', 22)}${esc(t('game.youProvide'))}</h3>
              ${checkList(tx.youProvide)}
            </div>
          </div>
        </div>
      </section>`;
  }

  function gameStepsHTML(tx) {
    return `
      <section class="section section--tight">
        <div class="container">
          ${sectionHead(t('game.stepsEyebrow'), t('game.stepsTitle'))}
          <ol class="steps">${(tx.steps || []).map((s, i) => `
            <li class="step reveal" style="transition-delay:${i * 70}ms">
              <div class="step__head"><span class="step__num">${i + 1}</span><span class="step__time">${icon('clock', 14)}${esc(s.time)}</span></div>
              <h3 class="step__title">${esc(s.title)}</h3>
              <p class="step__text">${esc(s.text)}</p>
            </li>`).join('')}
          </ol>
        </div>
      </section>`;
  }

  function gameWinnerHTML(tx) {
    return `
      <section class="section section--tight">
        <div class="container win-grid">
          <div class="win-card reveal">
            <span class="win-card__icon">${icon('trophy', 28)}</span>
            <h2 class="h3">${esc(t('game.winnerTitle'))}</h2>
            <p>${esc(tx.winner)}</p>
          </div>
          <div class="var-card reveal">
            <h2 class="h3">${esc(t('game.variationsTitle'))}</h2>
            <ul class="dash-list">${(tx.variations || []).map((v) => `<li>${esc(v)}</li>`).join('')}</ul>
          </div>
        </div>
      </section>`;
  }

  function gameCtaHTML(g, tx) {
    return `
      <section class="section section--tight">
        <div class="container">
          <div class="cta-band reveal">
            <div>
              <h2 class="h2">${esc(t('game.ctaTitle', { name: tx.name }))}</h2>
              <p>${esc(t('game.ctaText'))}</p>
            </div>
            <a class="btn btn--primary btn--lg" href="#/" data-scroll="contact" data-game="${g.id}">${esc(t('game.book'))}${icon('arrowRight')}</a>
          </div>
        </div>
      </section>`;
  }

  function gameOthersHTML(g) {
    const others = GAMES.filter((x) => x.id !== g.id);
    if (!others.length) return '';
    return `
      <section class="section section--tight">
        <div class="container">
          ${sectionHead(t('game.othersEyebrow'), t('game.othersTitle'))}
          <div class="others-grid">${others.map((o) => {
            const ox = gameText(o.id);
            return `
              <a class="mini-card reveal" href="#/game/${o.id}" style="${accentVars(o)}">
                <span class="mini-card__media scene-frame">${SCENES.render(o.scene, esc(ox.name))}</span>
                <span class="mini-card__body">
                  <span class="mini-card__title">${esc(ox.name)}</span>
                  <span class="mini-card__tagline">${esc(ox.tagline)}</span>
                  <span class="mini-card__price">${esc(t('card.from'))} ${esc(money(o.price.from))}${icon('arrowRight', 18)}</span>
                </span>
              </a>`;
          }).join('')}
          </div>
        </div>
      </section>`;
  }

  function gamePageHTML(g) {
    const tx = gameText(g.id);
    return `<div class="game-page" style="${accentVars(g)}">
      ${gameHeroHTML(g, tx)}
      ${gameAboutHTML(g, tx)}
      ${gameVideoHTML(g)}
      ${gameResourcesHTML(tx)}
      ${gameStepsHTML(tx)}
      ${gameWinnerHTML(tx)}
      ${gameCtaHTML(g, tx)}
      ${gameOthersHTML(g)}
    </div>`;
  }

  /* =========================================================
     Рендер и маршрутизация
     ========================================================= */

  function parseRoute() {
    const m = /^#\/game\/([\w-]+)\/?$/.exec(location.hash);
    return m ? { name: 'game', id: m[1] } : { name: 'home' };
  }

  function setMeta(name, content) {
    let m = document.querySelector(`meta[name="${name}"]`);
    if (!m) {
      m = document.createElement('meta');
      m.setAttribute('name', name);
      document.head.appendChild(m);
    }
    m.setAttribute('content', content);
  }

  function render(opts = {}) {
    const route = parseRoute();
    let game = null;
    if (route.name === 'game') {
      game = GAMES.find((x) => x.id === route.id);
      if (!game) { location.replace('#/'); return; }
    }

    document.documentElement.lang = state.lang;
    document.body.classList.toggle('no-intro', !!opts.instant);
    els.header.innerHTML = headerHTML();
    els.header.classList.remove('is-open');

    if (game) {
      els.main.innerHTML = gamePageHTML(game) + contactHTML(game.id);
      document.title = gameText(game.id).name + ' — ' + CFG.brand;
      setMeta('description', gameText(game.id).short);
    } else {
      els.main.innerHTML = heroHTML() + gamesSectionHTML() + howHTML() + includedHTML() + faqHTML() + contactHTML('');
      document.title = t('meta.title', { brand: CFG.brand });
      setMeta('description', t('meta.description'));
    }
    els.footer.innerHTML = footerHTML();

    const skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = t('nav.skip');

    observe(!!opts.instant);
    onScroll();
    fitRing();
  }

  /* Надпись по кругу на первом экране. Chrome и Safari растягивают её на весь круг
     атрибутом textLength, Firefox его не поддерживает — там подгоняем межбуквенный
     интервал. Где textLength работает, добавка выходит нулевой или её поглощает textLength. */
  function fitRing() {
    const tp = els.main.querySelector('.hero__ring textPath');
    if (!tp || typeof tp.getComputedTextLength !== 'function') return;
    const text = tp.parentNode;
    text.style.letterSpacing = '';
    const target = parseFloat(tp.getAttribute('textLength'));
    const length = tp.getComputedTextLength();
    const chars = tp.getNumberOfChars();
    if (!target || !length || !chars) return;
    const extra = (target - length) / chars;
    if (Math.abs(extra) > 0.05) text.style.letterSpacing = extra.toFixed(2) + 'px';
  }

  /* ---------- прокрутка ---------- */

  function instantScroll(top) {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, top);
    root.style.scrollBehavior = prev;
  }

  function scrollToEl(el, smooth) {
    const offset = els.header.offsetHeight + 12;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
    if (smooth && !reduceMotion) window.scrollTo({ top, behavior: 'smooth' });
    else instantScroll(top);
  }

  function applyPendingGame() {
    if (state.pendingGame == null) return;
    const select = document.querySelector('[data-form] select[name="game"]');
    if (select) select.value = state.pendingGame;
    state.pendingGame = null;
  }

  // Переход к секции: на текущей странице — плавно, иначе — через главную
  function goToSection(id, gameValue) {
    if (gameValue !== undefined) state.pendingGame = gameValue;
    const el = document.getElementById(id);
    if (el) {
      applyPendingGame();
      scrollToEl(el, true);
      return;
    }
    state.pendingScroll = id;
    location.hash = '#/';
  }

  function onRouteChange() {
    render();
    if (state.pendingScroll) {
      const el = document.getElementById(state.pendingScroll);
      state.pendingScroll = null;
      applyPendingGame();
      if (el) { scrollToEl(el, false); return; }
    }
    instantScroll(0);
  }

  /* ---------- язык ---------- */

  function setLang(code) {
    if (!LOCALES[code] || code === state.lang) return;
    state.lang = code;
    try { localStorage.setItem(LANG_KEY, code); } catch (e) { /* ignore */ }
    try {
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', code);
        history.replaceState(null, '', url.toString());
      }
    } catch (e) { /* ignore */ }
    const y = window.scrollY;
    render({ instant: true });
    instantScroll(y);
  }

  /* ---------- фильтр игр ---------- */

  function setFilter(cat) {
    state.filter = cat;
    document.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
    let visible = 0;
    document.querySelectorAll('.game-card-wrap').forEach((w) => {
      const show = cat === 'all' || w.dataset.cats.split(' ').indexOf(cat) !== -1;
      w.hidden = !show;
      if (show) { visible++; w.classList.add('is-visible'); }
    });
    const empty = document.querySelector('.games-empty');
    if (empty) empty.hidden = visible > 0;
  }

  /* ---------- видео ---------- */

  function playVideo(root, id) {
    if (!root || !id) return;
    // С file:// YouTube не встраивается (нет Referer) — открываем в новой вкладке
    if (IS_FILE) {
      window.open('https://www.youtube.com/watch?v=' + encodeURIComponent(id), '_blank', 'noopener');
      return;
    }
    root.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  }

  function selectVideo(btn) {
    const block = btn.closest('.video-block');
    const route = parseRoute();
    const game = GAMES.find((x) => x.id === route.id);
    const video = game && game.videos.find((v) => v.id === btn.dataset.videoSelect);
    if (!block || !video) return;
    block.querySelectorAll('[data-video-select]').forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const root = block.querySelector('[data-video-root]');
    root.innerHTML = facadeHTML(video);
    const note = block.querySelector('[data-video-note]');
    if (note) note.textContent = videoNoteText(video);
    if (!IS_FILE) playVideo(root, video.id);
  }

  // Обложка maxresdefault есть не у всех роликов — подменяем на hqdefault
  function useFallback(img) {
    const f = img.dataset.fallback;
    if (!f) return;
    delete img.dataset.fallback;
    img.src = f;
  }
  document.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG') useFallback(e.target);
  }, true);
  document.addEventListener('load', (e) => {
    const img = e.target;
    if (img && img.tagName === 'IMG' && img.dataset.fallback && img.naturalWidth > 0 && img.naturalWidth <= 120) useFallback(img);
  }, true);

  /* ---------- форма ---------- */

  function setStatus(el, text, kind) {
    el.textContent = text;
    el.className = 'form__status' + (kind ? ' is-' + kind : '');
  }

  async function submitForm(form) {
    const status = form.querySelector('.form__status');
    const data = {};
    new FormData(form).forEach((v, k) => { data[k] = String(v).trim(); });

    let firstInvalid = null;
    form.querySelectorAll('[required]').forEach((input) => {
      const bad = !input.value.trim();
      input.closest('.field').classList.toggle('is-invalid', bad);
      input.setAttribute('aria-invalid', String(bad));
      if (bad && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      setStatus(status, t('contact.required'), 'err');
      firstInvalid.focus();
      return;
    }

    const gameLabel = data.game === 'bundle'
      ? t('contact.gameBundle')
      : (data.game ? gameText(data.game).name : t('contact.gameAny'));
    const lines = [
      [t('contact.fields.name'), data.name],
      [t('contact.fields.company'), data.company],
      [t('contact.fields.contact'), data.contact],
      [t('contact.fields.date'), data.date],
      [t('contact.fields.people'), data.people],
      [t('contact.fields.game'), gameLabel],
      [t('contact.fields.message'), data.message]
    ].filter(([, v]) => v);

    const endpoint = CFG.form && CFG.form.endpoint;
    if (endpoint) {
      const btn = form.querySelector('[type="submit"]');
      btn.disabled = true;
      setStatus(status, t('contact.sending'), '');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.assign({}, data, { gameLabel, lang: state.lang, page: location.href }))
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        setStatus(status, t('contact.success'), 'ok');
      } catch (err) {
        setStatus(status, t('contact.error', { email: CFG.contacts.email }), 'err');
      } finally {
        btn.disabled = false;
      }
      return;
    }

    // Без бэкенда: готовое письмо в почтовом клиенте
    const subject = t('contact.mailSubject', { name: data.name });
    const body = lines.map(([k, v]) => k + ': ' + v).join('\n');
    window.location.href = 'mailto:' + CFG.contacts.email +
      '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setStatus(status, t('contact.mailto', { email: CFG.contacts.email }), 'ok');
  }

  /* ---------- меню ---------- */

  function toggleMenu(force) {
    const open = force !== undefined ? force : !els.header.classList.contains('is-open');
    els.header.classList.toggle('is-open', open);
    const btn = els.header.querySelector('.menu-toggle');
    if (btn) {
      btn.setAttribute('aria-expanded', String(open));
      btn.innerHTML = icon(open ? 'close' : 'menu', 22);
    }
  }

  function closeMenu() {
    if (els.header.classList.contains('is-open')) toggleMenu(false);
  }

  /* ---------- появление блоков и пауза анимаций вне экрана ---------- */

  let revealObserver = null;
  let sceneObserver = null;

  function observe(instant) {
    const reveals = document.querySelectorAll('.reveal');
    if (revealObserver) revealObserver.disconnect();
    if (instant || reduceMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
    } else {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            revealObserver.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      reveals.forEach((el) => revealObserver.observe(el));
    }

    if ('IntersectionObserver' in window) {
      if (sceneObserver) sceneObserver.disconnect();
      sceneObserver = new IntersectionObserver((entries) => {
        entries.forEach((en) => en.target.classList.toggle('is-paused', !en.isIntersecting));
      }, { rootMargin: '120px' });
      document.querySelectorAll('.scene, .sticker').forEach((el) => sceneObserver.observe(el));
    }
  }

  function onScroll() {
    els.header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  /* =========================================================
     События
     ========================================================= */

  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    if (target.closest('.skip-link')) {
      e.preventDefault();
      els.main.focus();
      return;
    }

    const lang = target.closest('[data-lang]');
    if (lang) { setLang(lang.dataset.lang); return; }

    const toSection = target.closest('[data-scroll]');
    if (toSection) {
      e.preventDefault();
      closeMenu();
      goToSection(toSection.dataset.scroll, toSection.dataset.game);
      return;
    }

    const filter = target.closest('[data-filter]');
    if (filter) { setFilter(filter.dataset.filter); return; }

    const play = target.closest('[data-video-play]');
    if (play) { playVideo(play.closest('[data-video-root]'), play.dataset.videoPlay); return; }

    const pick = target.closest('[data-video-select]');
    if (pick) { selectVideo(pick); return; }

    if (target.closest('.menu-toggle')) { toggleMenu(); return; }

    // Ссылка «на главную», когда мы уже на главной, — просто наверх
    const home = target.closest('a[href="#/"]');
    if (home && parseRoute().name === 'home' && (location.hash === '#/' || location.hash === '')) {
      e.preventDefault();
      closeMenu();
      if (reduceMotion) instantScroll(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target.closest('a[href^="#/"]')) closeMenu();
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest && e.target.closest('[data-form]');
    if (!form) return;
    e.preventDefault();
    submitForm(form);
  });

  document.addEventListener('input', (e) => {
    const fieldEl = e.target.closest && e.target.closest('.field.is-invalid');
    if (fieldEl && String(e.target.value).trim()) {
      fieldEl.classList.remove('is-invalid');
      e.target.setAttribute('aria-invalid', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('hashchange', onRouteChange);
  window.addEventListener('scroll', onScroll, { passive: true });
  // iOS Safari включает стили :active (эффект нажатия) только при наличии touch-обработчика
  document.addEventListener('touchstart', () => {}, { passive: true });

  /* ---------- старт ---------- */
  document.documentElement.classList.add('js');
  render();
  // Ширина надписи зависит от шрифта: пересчитываем, когда веб-шрифты догрузятся
  if (document.fonts) {
    document.fonts.ready.then(fitRing);
    document.fonts.addEventListener('loadingdone', fitRing);
  }
})();
