/* =========================================================
   Анимированные иллюстрации игр — оригинальная SVG-графика, без внешних файлов.

   renderScene(name, label) → строка <svg> для карточек и страниц игр
     name: 'bridge' | 'tower' | 'pipeline' | 'domino' | 'eggdrop'
   renderProp(name) → небольшие «стикеры» для первого экрана
     egg | sheet | car | domino | pipe

   Анимации: простые — в src/styles/scenes.css,
   пошаговые (башня, домино, конфетти) генерируются ниже один раз.
   Все сцены — viewBox 480×320 (3:2). Цвет игры берётся из CSS-переменной --accent.

   SVG собирается строкой: так рисунки проще править, а React вставляет готовую разметку
   (все данные внутри — наши, подпись экранируется).
   ========================================================= */
import type { SceneName } from '../../data/games'
import { escapeHtml } from '../../lib/format'

const INK = '#1C1A33'
const WOOD = '#F0BE84'
const WOOD_D = '#C98A4B'
const PAPER = '#FFFFFF'
const PAPER_S = '#E9EEF8'
const BALL = '#FF5A2C'

type Pt = [number, number]
type Seg = [number, number, number, number]

/* ---------- общие детали ---------- */

function wrap(name: string, label: string, inner: string) {
  return `<svg class="scene scene--${name}" viewBox="0 0 480 320" role="img" aria-label="${escapeHtml(label)}" focusable="false" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`
}

function floorLine(x1: number, x2: number, y: number) {
  return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".16"/>`
}

// Палочка/шпажка с контуром
function stick(x1: number, y1: number, x2: number, y2: number, w = 3.8, color = WOOD_D) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="${w + 3.6}" stroke-linecap="round"/>` +
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

// Мерцающие звёздочки: [x, y, масштаб, задержка]
function sparkles(list: [number, number, number?, number?][]) {
  return list.map(([x, y, s = 1, d = 0]) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path class="sc-spark f-accent" style="animation-delay:${d}s" d="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2 Z" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></g>`,
  ).join('')
}

// Конфетти: [dx, dy, цвет, прямоугольник?]
const CONFETTI: [number, number, string, number][] = [
  [-46, -58, '#FF5A2C', 0], [-18, -86, '#FFC23D', 1], [14, -80, '#2F6BFF', 0], [40, -56, '#12B886', 1],
  [-62, -22, '#FF6B9A', 1], [30, -98, '#8B5CF6', 0], [-36, -100, '#12B886', 0], [46, -20, '#FFC23D', 1],
]

function confetti(prefix: string, cx: number, cy: number, count: number) {
  return CONFETTI.slice(0, count).map(([, , color, rect], i) => {
    const shape = rect
      ? `<rect x="-3" y="-5" width="6" height="10" rx="1.5" fill="${color}" stroke="${INK}" stroke-width="1.5"/>`
      : `<circle r="4" fill="${color}" stroke="${INK}" stroke-width="1.5"/>`
    return `<g transform="translate(${cx} ${cy})"><g class="${prefix}-conf" style="animation-name:${prefix}-conf-${i}">${shape}</g></g>`
  }).join('')
}

/* ---------- пошаговые keyframes (создаются один раз) ---------- */

const TOWER_STARTS = [4, 11, 18, 25, 32, 39, 46, 53] // % цикла 8 с
const TOWER_TOPS = [-58, -66, -116, -123, -173, -213, -248, -278] // высота верхушки от пола
const DOMINO_COLORS = ['#8B5CF6', '#FFC23D', '#FF6B9A', '#2F6BFF', '#12B886', '#FF7A1A', '#8B5CF6']

function confettiKeyframes(prefix: string, start: number, peak: number, end: number, dxScale = 1, dxShift = 0) {
  return CONFETTI.map(([dx0, dy, , rect], i) => {
    const dx = Math.round(dx0 * dxScale + dxShift)
    const r1 = rect ? 200 : 140
    const r2 = rect ? 260 : 180
    return `@keyframes ${prefix}-conf-${i}{0%,${start}%{opacity:0;transform:translate(0px,0px) rotate(0deg) scale(.3)}` +
      `${start + 2}%{opacity:1}` +
      `${peak}%{opacity:1;transform:translate(${dx}px,${dy}px) rotate(${r1}deg) scale(1)}` +
      `${end}%,100%{opacity:0;transform:translate(${dx}px,${dy + 18}px) rotate(${r2}deg) scale(1)}}`
  }).join('')
}

let keyframesInjected = false

export function injectSceneKeyframes() {
  if (keyframesInjected || typeof document === 'undefined') return
  keyframesInjected = true
  let css = ''

  // Башня: сегменты падают сверху по очереди
  TOWER_STARTS.forEach((s, i) => {
    css += `@keyframes tw-seg-${i}{0%,${s}%{opacity:0;transform:translateY(-28px)}` +
      `${s + 3}%{opacity:1;transform:translateY(3px)}${s + 5}%{opacity:1;transform:translateY(0)}` +
      `90%{opacity:1;transform:translateY(0)}95%,100%{opacity:0;transform:translateY(0)}}`
  })
  // Маркер рулетки поднимается вместе с башней
  const top = TOWER_TOPS[TOWER_TOPS.length - 1]
  css += `@keyframes tw-marker{0%,${TOWER_STARTS[0]}%{transform:translateY(0);opacity:0}`
  TOWER_STARTS.forEach((s, i) => { css += `${s + 3}%{transform:translateY(${TOWER_TOPS[i]}px);opacity:1}` })
  css += `90%{transform:translateY(${top}px);opacity:1}95%,100%{transform:translateY(${top}px);opacity:0}}`

  // Домино: костяшки падают одна за другой
  DOMINO_COLORS.forEach((_, i) => {
    const s = 6 + i * 4
    const end = i === DOMINO_COLORS.length - 1 ? 74 : 64
    css += `@keyframes dm-fall-${i}{0%,${s}%{transform:rotate(0deg);opacity:1;animation-timing-function:cubic-bezier(.55,0,.85,.45)}` +
      `${s + 4}%{transform:rotate(${end}deg);opacity:1}86%{transform:rotate(${end}deg);opacity:1}` +
      `91%{transform:rotate(${end}deg);opacity:0}92%{transform:rotate(0deg);opacity:0}100%{transform:rotate(0deg);opacity:1}}`
  })

  css += confettiKeyframes('dm', 50, 66, 74)
  css += confettiKeyframes('pl', 66, 80, 88, 0.7, -14)
  css += confettiKeyframes('ed', 64, 76, 86)

  const style = document.createElement('style')
  style.id = 'scene-keyframes'
  style.textContent = css
  document.head.appendChild(style)
}

/* =========================================================
   Сцена 1 — «Крепкий мост»: мост между столами и машинка с грузом
   ========================================================= */

function table(x1: number, x2: number) {
  const y = 196
  return `
    <ellipse cx="${x1 + 18}" cy="301" rx="15" ry="3" fill="${INK}" opacity=".1"/>
    <ellipse cx="${x2 - 18}" cy="301" rx="15" ry="3" fill="${INK}" opacity=".1"/>
    <rect x="${x1 + 12}" y="${y + 12}" width="12" height="${300 - y - 12}" rx="3" fill="${WOOD_D}" stroke="${INK}" stroke-width="3"/>
    <rect x="${x2 - 24}" y="${y + 12}" width="12" height="${300 - y - 12}" rx="3" fill="${WOOD_D}" stroke="${INK}" stroke-width="3"/>
    <rect x="${x1}" y="${y}" width="${x2 - x1}" height="16" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>`
}

function wheel(x: number, cls: string) {
  return `<g transform="translate(${x} -10)"><g class="${cls}">
    <circle r="10" fill="#2E2B4F" stroke="${INK}" stroke-width="3"/>
    <circle r="4.2" fill="#D5D9E6"/>
    <path d="M0 -7.6 V-4.6 M0 4.6 V7.6 M-7.6 0 H-4.6 M4.6 0 H7.6" stroke="#D5D9E6" stroke-width="2" stroke-linecap="round"/>
  </g></g>`
}

// Машинка в локальных координатах: (0,0) — середина низа колёс
function carParts(moving: boolean) {
  const wheelCls = moving ? 'br-wheel' : 'pr-wheel'
  return `
    ${moving ? `<g class="br-lines" stroke="${INK}" stroke-width="3" stroke-linecap="round">
      <line x1="-58" y1="-24" x2="-44" y2="-24"/><line x1="-64" y1="-13" x2="-46" y2="-13"/>
    </g>` : ''}
    <line x1="20" y1="-32" x2="30" y2="-60" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <circle class="f-accent" cx="30" cy="-61" r="4.5" stroke="${INK}" stroke-width="2.5"/>
    <g class="br-signal" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round">
      <path d="M36.4 -68.7 A10 10 0 0 1 39.4 -57.6"/>
      <path d="M40.9 -74 A17 17 0 0 1 46 -55.2"/>
    </g>
    <path class="f-accent" d="M-34 -10 V-26 Q-34 -32 -28 -32 H-15 L-9 -41 H15 L22 -32 H28 Q34 -32 34 -26 V-10 Z" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-8 -38 H14 L18 -33.5 H-11 Z" fill="#BFE3FF" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="-30" y="-23" width="60" height="4" rx="2" fill="${INK}" opacity=".18"/>
    <circle cx="30" cy="-19" r="3" fill="#FFE58A" stroke="${INK}" stroke-width="2"/>
    ${wheel(-19, wheelCls)}${wheel(19, wheelCls)}
    <g class="br-cargo">
      <rect x="-14" y="-60" width="28" height="20" rx="3" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>
      <path d="M-14 -50 H14 M-5 -60 V-40 M5 -60 V-40" stroke="${WOOD_D}" stroke-width="2.4"/>
      <rect x="-9" y="-75" width="18" height="15" rx="4" fill="#5B5F7A" stroke="${INK}" stroke-width="3"/>
      <path d="M-4 -75 V-80 Q0 -84 4 -80 V-75" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
      <text x="0" y="-64" text-anchor="middle" font-family="Unbounded Variable, Unbounded, sans-serif" font-size="7" font-weight="700" fill="#fff">kg</text>
    </g>`
}

function bridge(label: string) {
  const truss = '150,196 165,234 180,196 195,234 210,196 225,234 240,196 255,234 270,196 285,234 300,196 315,234 330,196'
  let ticks = ''
  for (let x = 138; x <= 342; x += 17) ticks += `M${x} 187.5 V193.5 `
  return wrap('bridge', label, `
    ${floorLine(10, 470, 300)}
    <g opacity=".35" stroke="${INK}" stroke-width="2" stroke-linecap="round" fill="none">
      <line x1="160" y1="276" x2="320" y2="276" stroke-dasharray="1 7"/>
      <path d="M165 270 L157 276 L165 282 M315 270 L323 276 L315 282"/>
    </g>
    ${table(16, 150)}
    ${table(330, 464)}
    <g stroke="${INK}" stroke-width="1.6" opacity=".5">
      <line x1="140" y1="110" x2="178" y2="186"/><line x1="140" y1="110" x2="210" y2="186"/><line x1="140" y1="110" x2="236" y2="186"/>
      <line x1="340" y1="110" x2="302" y2="186"/><line x1="340" y1="110" x2="270" y2="186"/><line x1="340" y1="110" x2="244" y2="186"/>
    </g>
    ${stick(140, 197, 140, 106, 5)}
    ${stick(340, 197, 340, 106, 5)}
    <g class="br-sag">
      <polyline points="${truss}" fill="none" stroke="${INK}" stroke-width="7.4" stroke-linejoin="round" stroke-linecap="round"/>
      <polyline points="${truss}" fill="none" stroke="${WOOD_D}" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"/>
      ${stick(165, 234, 315, 234)}
      <path d="M104 196 L128 184 L352 184 L376 196 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="${ticks}" stroke="${INK}" stroke-width="1.5" opacity=".16"/>
    </g>
    ${sparkles([[64, 64, 1, 0], [420, 62, 0.8, 0.9], [244, 40, 0.7, 1.7]])}
    <g class="br-car">${carParts(true)}</g>
  `)
}

/* =========================================================
   Сцена 2 — «Бумажный небоскрёб»: башня из листов А4 растёт под рулеткой
   ========================================================= */

function a4Sheet() {
  return `<path d="M-19 -26 H9 L19 -16 V26 H-19 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M9 -26 V-16 H19" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
    <text x="0" y="7" text-anchor="middle" font-family="Unbounded Variable, Unbounded, sans-serif" font-size="12" font-weight="700" fill="${INK}">A4</text>`
}

function paperStack(x: number, floorY: number) {
  let s = ''
  for (let i = 0; i < 5; i++) {
    const y = floorY - 6 - i * 5
    const dx = (i % 2) * 3
    s += `<path d="M${x + dx} ${y + 6} L${x + 12 + dx} ${y} H${x + 86 + dx} L${x + 74 + dx} ${y + 6} Z" fill="${PAPER}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`
  }
  return s
}

function stopwatch() {
  return `<rect x="-5" y="-33" width="10" height="7" rx="2" fill="${INK}"/>
    <path d="M17 -20 L22 -25" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <circle r="24" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <path d="M0 -19 V-15 M19 0 H15 M0 19 V15 M-19 0 H-15" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    <g class="tw-hand"><circle r="17" fill="transparent"/><line class="s-accent" x1="0" y1="2" x2="0" y2="-15" stroke-width="3" stroke-linecap="round"/></g>
    <circle r="3.2" fill="${INK}"/>`
}

function tapeMeasure(x: number) {
  let ticks = ''
  for (let y = 270, i = 0; y >= 42; y -= 12, i++) ticks += `M${x + 1.5} ${y} H${x + (i % 4 === 0 ? 10 : 6)} `
  return `<rect x="${x}" y="34" width="14" height="236" fill="#FFE39A" stroke="${INK}" stroke-width="2.5"/>
    <path d="${ticks}" stroke="${INK}" stroke-width="1.6"/>
    <rect x="${x - 4}" y="29" width="22" height="7" rx="2" fill="${INK}"/>
    <rect x="${x - 14}" y="258" width="44" height="36" rx="9" fill="#FFC23D" stroke="${INK}" stroke-width="3"/>
    <circle cx="${x + 8}" cy="276" r="8" fill="#FFF3CF" stroke="${INK}" stroke-width="2.5"/>`
}

function tower(label: string) {
  const tube = (x: number, y: number, w: number, h: number) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>` +
    `<path d="M${x + 5} ${y + 7} L${x + w - 5} ${y + h - 7}" stroke="${INK}" stroke-width="1.5" opacity=".22"/>`
  const slab = (x: number, y: number, w: number, h: number) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="${PAPER_S}" stroke="${INK}" stroke-width="3"/>`
  const seg = (i: number, inner: string) => `<g class="tw-seg" style="animation-name:tw-seg-${i}">${inner}</g>`
  const column =
    `<rect x="226" y="121" width="28" height="50" rx="2" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>` +
    `<rect x="241" y="122.5" width="11.5" height="47" fill="${PAPER_S}"/>` +
    `<path d="M228 133.5 H252 M228 146 H252 M228 158.5 H252" stroke="${INK}" stroke-width="1.5" opacity=".25"/>`

  return wrap('tower', label, `
    ${floorLine(36, 444, 294)}
    ${paperStack(62, 294)}
    <g transform="translate(116 132)"><g class="tw-fly">${a4Sheet()}</g></g>
    <g transform="translate(64 72)">${stopwatch()}</g>
    ${tapeMeasure(352)}
    <g class="tw-tower">
      ${seg(0, tube(203, 236, 24, 58) + tube(228, 236, 24, 58) + tube(253, 236, 24, 58))}
      ${seg(1, slab(196, 228, 88, 8))}
      ${seg(2, tube(214, 178, 24, 50) + tube(242, 178, 24, 50))}
      ${seg(3, slab(207, 171, 66, 7))}
      ${seg(4, column)}
      ${seg(5, tube(232, 81, 16, 40))}
      ${seg(6, `<path d="M240 46 L251 81 H229 Z" fill="${PAPER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`)}
      ${seg(7, `<line x1="240" y1="48" x2="240" y2="16" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` +
        `<path class="tw-flag f-accent" d="M241.5 17 L266 24 L241.5 31 Z" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`)}
    </g>
    <g class="tw-marker">
      <line x1="288" y1="294" x2="340" y2="294" stroke="${INK}" stroke-width="2" stroke-dasharray="4 5" opacity=".55"/>
      <path d="M349 294 L339 288 V300 Z" fill="${INK}"/>
    </g>
    <g transform="translate(290 48)"><g class="tw-check">
      <circle r="13" fill="#12B886" stroke="${INK}" stroke-width="2.5"/>
      <path d="M-5.5 0.5 L-1.5 4.5 L6 -4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g></g>
    ${sparkles([[160, 54, 0.8, 0.4], [420, 120, 0.7, 1.3], [128, 214, 0.6, 2]])}
  `)
}

/* =========================================================
   Сцена 3 — «Живой трубопровод»: шарик бежит по желобам в ведро
   ========================================================= */

interface Person { x: number; skin: string; hair: string; pipe: Seg; d: number }

const PEOPLE: Person[] = [
  { x: 78, skin: '#F2C7A5', hair: '#2E2B4F', pipe: [30, 200, 126, 210], d: 0 },
  { x: 182, skin: '#C68B63', hair: '#1C1A33', pipe: [134, 216, 230, 226], d: -0.5 },
  { x: 286, skin: '#F6D5BD', hair: '#D49A35', pipe: [238, 232, 334, 242], d: -1 },
  { x: 390, skin: '#8A5A3C', hair: '#1C1A33', pipe: [342, 248, 438, 258], d: -1.5 },
]

function along([x1, y1, x2, y2]: Seg, t: number): Pt {
  return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]
}

function arm(sx: number, sy: number, [hx, hy]: Pt) {
  return `<line x1="${sx}" y1="${sy}" x2="${hx}" y2="${hy}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` +
    `<line class="s-accent" x1="${sx}" y1="${sy}" x2="${hx}" y2="${hy}" stroke-width="7" stroke-linecap="round"/>`
}

function personBody(p: Person) {
  const x = p.x
  return `
    <ellipse cx="${x}" cy="302" rx="30" ry="4" fill="${INK}" opacity=".1"/>
    <rect x="${x - 14}" y="246" width="12" height="54" rx="6" fill="#2E2B4F" stroke="${INK}" stroke-width="3"/>
    <rect x="${x + 2}" y="246" width="12" height="54" rx="6" fill="#2E2B4F" stroke="${INK}" stroke-width="3"/>
    <rect class="f-accent" x="${x - 25}" y="186" width="50" height="70" rx="20" stroke="${INK}" stroke-width="3"/>
    ${arm(x - 17, 203, along(p.pipe, 0.27))}${arm(x + 17, 203, along(p.pipe, 0.73))}
    <g class="pl-head" style="animation-delay:${p.d}s">
      <circle cx="${x}" cy="161" r="17" fill="${p.skin}" stroke="${INK}" stroke-width="3"/>
      <path d="M${x - 17} 159 A17 17 0 0 1 ${x + 17} 159 C${x + 9} 150 ${x - 4} 148 ${x - 17} 159 Z" fill="${p.hair}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="${x - 6}" cy="165" r="2" fill="${INK}"/><circle cx="${x + 6}" cy="165" r="2" fill="${INK}"/>
      <path d="M${x - 5} 171 Q${x} 175 ${x + 5} 171" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    </g>`
}

function pipe([x1, y1, x2, y2]: Seg) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
    <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#F1F3F8" stroke-width="10.5" stroke-linecap="round"/>
    <line x1="${x1 + 2}" y1="${y1 - 2.5}" x2="${x2 - 2}" y2="${y2 - 2.5}" stroke="#C5CDDB" stroke-width="3.5" stroke-linecap="round"/>`
}

function hands(p: Person) {
  return [0.27, 0.73].map((t) => {
    const [hx, hy] = along(p.pipe, t)
    return `<circle cx="${hx}" cy="${hy}" r="6.5" fill="${p.skin}" stroke="${INK}" stroke-width="2.5"/>`
  }).join('')
}

function pipeline(label: string) {
  return wrap('pipeline', label, `
    ${floorLine(10, 470, 302)}
    ${PEOPLE.map(personBody).join('')}
    ${PEOPLE.map((p) => pipe(p.pipe)).join('')}
    ${PEOPLE.map(hands).join('')}
    <g class="pl-ball">
      <circle r="7.5" fill="${BALL}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="-2.4" cy="-2.6" r="2.2" fill="#fff" opacity=".85"/>
    </g>
    <ellipse cx="459" cy="302" rx="20" ry="3.5" fill="${INK}" opacity=".1"/>
    <path d="M443 272 H475 L471 300 H447 Z" fill="#FFC23D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M446 284 H472" stroke="${INK}" stroke-width="2" opacity=".22"/>
    <rect x="440" y="268" width="38" height="7" rx="3.5" fill="#FFD86E" stroke="${INK}" stroke-width="3"/>
    ${confetti('pl', 459, 264, 6)}
    ${sparkles([[40, 70, 0.9, 0], [250, 56, 0.7, 1.1], [440, 96, 0.8, 1.9]])}
  `)
}

/* =========================================================
   Сцена 4 — «Эффект домино»: костяшки → шарик → рампа → колокол
   ========================================================= */

function domino(label: string) {
  const pieces = DOMINO_COLORS.map((color, i) => {
    const x = 44 + i * 34
    return `<g class="dm-piece" style="animation-name:dm-fall-${i}">
      <rect x="${x}" y="108" width="14" height="52" rx="3" fill="${color}" stroke="${INK}" stroke-width="3"/>
      <path d="M${x + 3} 134 H${x + 11}" stroke="${INK}" stroke-width="2" opacity=".45"/>
      <circle cx="${x + 7}" cy="121" r="2" fill="#fff"/>
      <circle cx="${x + 7}" cy="142" r="2" fill="#fff"/>
      <circle cx="${x + 7}" cy="151" r="2" fill="#fff"/>
    </g>`
  }).join('')

  return wrap('domino', label, `
    ${floorLine(10, 470, 300)}
    <ellipse cx="46" cy="301" rx="14" ry="3" fill="${INK}" opacity=".1"/>
    <ellipse cx="278" cy="301" rx="14" ry="3" fill="${INK}" opacity=".1"/>
    <rect x="40" y="168" width="11" height="132" rx="3" fill="${WOOD_D}" stroke="${INK}" stroke-width="3"/>
    <rect x="272" y="168" width="11" height="132" rx="3" fill="${WOOD_D}" stroke="${INK}" stroke-width="3"/>
    <rect x="24" y="160" width="276" height="12" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>
    ${stick(340, 205, 340, 300, 4)}
    ${stick(384, 252, 384, 300, 4)}
    <line x1="300" y1="161" x2="396" y2="263" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
    <line x1="300" y1="161" x2="396" y2="263" stroke="#E7BE86" stroke-width="6" stroke-linecap="round"/>
    <line x1="431" y1="-4" x2="431" y2="208" stroke="${INK}" stroke-width="2.5"/>
    <g class="dm-arcs" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round">
      <path d="M455 221 q7 9 0 18"/><path d="M463 214 q11 16 0 32"/>
      <path d="M407 216 q-7 9 0 18"/><path d="M399 208 q-10 15 0 30"/>
    </g>
    <g class="dm-bell">
      <circle cx="431" cy="212" r="4" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <path d="M431 216 C424.5 216 421.5 221 421.5 228 L420 239 Q418 243 415 245 H447 Q444 243 442 239 L440.5 228 C440.5 221 437.5 216 431 216 Z" fill="#FFC23D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M426 224 Q424.5 230 425 236" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".85"/>
      <circle cx="431" cy="249.5" r="4" fill="${INK}"/>
    </g>
    ${pieces}
    <g class="dm-ball">
      <circle r="11" fill="${BALL}" stroke="${INK}" stroke-width="3"/>
      <circle cx="-3.5" cy="-3.5" r="3" fill="#fff" opacity=".85"/>
    </g>
    ${confetti('dm', 431, 226, 8)}
    ${sparkles([[56, 56, 0.9, 0.2], [190, 40, 0.7, 1], [330, 92, 0.8, 1.8]])}
  `)
}


/* =========================================================
   Сцена 5 — «Спасите яйцо»: капсула с яйцом падает с 3 метров,
   раскрывает парашют и мягко садится на мишень
   ========================================================= */

function eggdrop(label: string) {
  // Рулетка-шкала высоты слева
  let ticks = ''
  for (let y = 292, i = 0; y >= 50; y -= 11, i++) ticks += `M56 ${y} H${i % 4 === 0 ? 68 : 63} `
  // Каркас капсулы из трубочек: локальные координаты, (0,0) — середина низа
  const cage = [
    stick(-22, 0, 22, 0, 3), stick(-22, -44, 22, -44, 3),
    stick(-22, 0, -22, -44, 3), stick(22, 0, 22, -44, 3),
    stick(-22, -22, -14, -22, 2.4, WOOD), stick(14, -22, 22, -22, 2.4, WOOD),
  ].join('')
  return wrap('eggdrop', label, `
    ${floorLine(10, 470, 300)}
    <rect x="50" y="44" width="22" height="252" rx="3" fill="#FFE39A" stroke="${INK}" stroke-width="2.5"/>
    <path d="${ticks}" stroke="${INK}" stroke-width="1.6"/>
    <g transform="translate(26 160)">
      <rect x="-22" y="-14" width="44" height="28" rx="14" fill="${INK}"/>
      <text x="0" y="5" text-anchor="middle" font-family="Unbounded Variable, Unbounded, sans-serif" font-size="13" font-weight="700" fill="#fff">3 m</text>
    </g>
    ${stick(61, 36, 290, 36, 5)}
    <rect x="252" y="30" width="16" height="16" rx="4" class="f-accent" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="260" cy="300" rx="78" ry="11" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>
    <ellipse class="f-accent" cx="260" cy="300" rx="50" ry="7" opacity=".35"/>
    <ellipse class="f-accent" cx="260" cy="300" rx="22" ry="3.5" stroke="${INK}" stroke-width="2"/>
    <g transform="translate(402 296)">
      ${stick(-30, -2, 34, -10, 3)}${stick(-26, -10, 38, -4, 3, WOOD)}
      <circle cx="44" cy="-14" r="12" fill="#9AA3BF" stroke="${INK}" stroke-width="3"/>
      <circle cx="44" cy="-14" r="5" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/>
    </g>
    <g class="ed-drop">
      <g class="ed-lines" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity="0">
        <line x1="-34" y1="-70" x2="-34" y2="-50"/><line x1="34" y1="-78" x2="34" y2="-54"/><line x1="-40" y1="-34" x2="-40" y2="-20"/>
      </g>
      <g class="ed-chute">
        <path d="M-22 -44 L-48 -96 M-8 -44 L-18 -100 M8 -44 L18 -100 M22 -44 L48 -96" stroke="${INK}" stroke-width="1.8" fill="none"/>
        <path class="f-accent" d="M-52 -96 Q-50 -138 0 -140 Q50 -138 52 -96 Q39 -104 26 -96 Q13 -104 0 -96 Q-13 -104 -26 -96 Q-39 -104 -52 -96 Z" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M-26 -97 Q-24 -128 0 -139 M26 -97 Q24 -128 0 -139" fill="none" stroke="${INK}" stroke-width="2" opacity=".35"/>
      </g>
      <g class="ed-pack">
        <rect x="-11" y="-56" width="22" height="13" rx="5" class="f-accent" stroke="${INK}" stroke-width="2.5"/>
      </g>
      <g class="ed-capsule">
        <ellipse cx="0" cy="-21" rx="11" ry="15" fill="#FFF8EC" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="-4" cy="-27" rx="2.6" ry="4.4" fill="#fff"/>
        <circle cx="-4" cy="-19" r="1.8" fill="${INK}"/><circle cx="4" cy="-19" r="1.8" fill="${INK}"/>
        ${cage}
      </g>
    </g>
    <g transform="translate(330 236)">
      <g class="ed-ok">
        <circle r="17" fill="#12B886" stroke="${INK}" stroke-width="3"/>
        <path d="M-7.5 0.5 L-2 6 L8 -5.5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
    ${confetti('ed', 260, 262, 8)}
    ${sparkles([[150, 92, 0.8, 0.3], [400, 70, 0.9, 1.2], [370, 170, 0.6, 2]])}
  `)
}

/* =========================================================
   Стикеры для первого экрана (viewBox 120×120)
   ========================================================= */

const PROPS = {
  egg: () => `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <path d="M60 10 C84 10 98 46 98 72 C98 96 81 110 60 110 C39 110 22 96 22 72 C22 46 36 10 60 10 Z" fill="#FFF8EC" stroke="${INK}" stroke-width="4"/>
    <ellipse cx="44" cy="40" rx="7" ry="12" fill="#fff" transform="rotate(20 44 40)"/>
    <path d="M42 61 L53 57 M78 61 L67 57" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="49" cy="71" r="4.5" fill="${INK}"/><circle cx="71" cy="71" r="4.5" fill="${INK}"/>
    <circle cx="50.6" cy="69.4" r="1.4" fill="#fff"/><circle cx="72.6" cy="69.4" r="1.4" fill="#fff"/>
    <ellipse cx="39" cy="82" rx="6" ry="3.5" fill="#FF9DA6" opacity=".75"/>
    <ellipse cx="81" cy="82" rx="6" ry="3.5" fill="#FF9DA6" opacity=".75"/>
    <path d="M54 89 Q60 84.5 66 89" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M96 28 C100.5 35 102 39.5 98 42.5 C94 45 90.5 41 92.5 37 Z" fill="#8FD0FF" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>`,

  sheet: () => `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <g transform="rotate(-9 60 60)"><path d="M24 18 H70 L86 34 V110 H24 Z" fill="#DCE6FF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
    <g transform="rotate(7 60 60)">
      <path d="M30 12 H76 L92 28 V104 H30 Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M76 12 V28 H92" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>
      <text x="61" y="66" text-anchor="middle" font-family="Unbounded Variable, Unbounded, sans-serif" font-weight="700" font-size="21" fill="${INK}">A4</text>
      <path d="M42 80 H80 M42 89 H68" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".25"/>
    </g>
  </svg>`,

  car: () => `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" style="--accent:#FF7A1A">
    <ellipse cx="58" cy="106" rx="40" ry="4" fill="${INK}" opacity=".12"/>
    <g transform="translate(56 104) scale(1.22)">${carParts(false)}</g>
  </svg>`,

  domino: () => {
    const pips = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#fff"/>`
    return `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <ellipse cx="62" cy="106" rx="40" ry="4" fill="${INK}" opacity=".12"/>
      <rect x="66" y="24" width="28" height="78" rx="6" fill="#8B5CF6" stroke="${INK}" stroke-width="4"/>
      <path d="M70 63 H90" stroke="${INK}" stroke-width="3" opacity=".4"/>
      ${pips(80, 43)}${pips(74, 77)}${pips(86, 89)}
      <g transform="rotate(19 40 102)">
        <rect x="12" y="24" width="28" height="78" rx="6" fill="#FFC23D" stroke="${INK}" stroke-width="4"/>
        <path d="M16 63 H36" stroke="${INK}" stroke-width="3" opacity=".4"/>
        ${pips(20, 36)}${pips(32, 50)}${pips(26, 83)}
      </g>
      <path d="M6 26 Q11 14 23 9 M3 42 Q6 33 13 28" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },

  pipe: () => `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <line x1="18" y1="50" x2="104" y2="86" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>
    <line x1="18" y1="50" x2="104" y2="86" stroke="#F1F3F8" stroke-width="19" stroke-linecap="round"/>
    <line x1="21" y1="45.5" x2="101" y2="79" stroke="#C5CDDB" stroke-width="7" stroke-linecap="round"/>
    <circle cx="52" cy="47" r="13" fill="${BALL}" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="47.5" cy="42.5" r="4" fill="#fff" opacity=".85"/>
    <path d="M14 24 H30 M8 35 H24" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,
}

export type PropName = keyof typeof PROPS

/* ---------- публичный API ---------- */

const BUILDERS: Record<SceneName, (label: string) => string> = { bridge, tower, pipeline, domino, eggdrop }

export function renderScene(name: SceneName, label = ''): string {
  return BUILDERS[name]?.(label) ?? ''
}

export function renderProp(name: PropName): string {
  return PROPS[name]()
}
