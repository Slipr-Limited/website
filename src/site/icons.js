// Slipr icon set — original artwork.
// Grid 24x24, 2.5px safe area, 1.8 stroke, round caps and joins.
// Signature: container shapes carry one clipped top-right corner (the "slip cut").
// Each value is SVG inner markup drawn with stroke=currentColor and no fill.

// Rounded rectangle with the top-right corner clipped.
const cut = (x, y, w, h, r = 3, c = 4) =>
  `M${x + r} ${y}H${x + w - c}L${x + w} ${y + c}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

const p = (d) => `<path d="${d}"/>`;
const f = (d) => `<path d="${d}" fill="currentColor" fill-rule="evenodd"/>`;
const c = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
const dot = (x, y, r = 1.2) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
const ink = (d, w = 1.8) => `<path d="${d}" stroke="var(--bg,#000)" stroke-width="${w}"/>`;

const HOUSE = 'M3.5 10.5L12 3.5L20.5 10.5V18Q20.5 20.5 18 20.5H6Q3.5 20.5 3.5 18Z';
const SLIP = 'M5 20.5V5.5Q5 3 7.5 3H15L19 7V20.5L16.7 19L14.3 20.5L12 19L9.7 20.5L7.3 19Z';
const BELL = 'M6.5 14.5V9.5Q6.5 4 12 4H14L17.5 7.5V14.5L19.5 17H4.5Z';
const HEART = 'M12 20C6 16 3.5 12.8 3.5 9.3C3.5 6.6 5.4 4.5 8 4.5C9.8 4.5 11.3 5.5 12 7C12.7 5.5 14.2 4.5 16 4.5H17L20.5 8V9.3C20.5 12.8 18 16 12 20Z';
const STAR = 'M12 3.8L14.4 9L20 9.7L15.9 13.5L17 19.2L12 16.4L7 19.2L8.1 13.5L4 9.7L9.6 9Z';
const FLAME = 'M12 3.5C13 8 18 9.5 18 14.5A6 6 0 0 1 6 14.5C6 11.5 7.8 10 9 8C9.6 9.5 10.4 10.2 11.5 10.5C12.6 8.5 12.8 6 12 3.5Z';
const SHIELD = 'M12 3.5L19 6V11.5C19 16 16 19 12 20.5C8 19 5 16 5 11.5V6Z';

export default {
  // Navigation
  home: p(HOUSE) + p('M10 20.5V14.5H12.8L14 15.7V20.5'),
  'home-fill': f(`${HOUSE}M10 20.5V14.5H12.8L14 15.7V20.5Z`),
  search: c(11, 11, 7) + p('M16.2 16.2L20.5 20.5') + p('M7.8 11A3.2 3.2 0 0 1 11 7.8'),
  'search-fill': `<circle cx="11" cy="11" r="6.7" stroke-width="2.8"/><path d="M16.2 16.2L20.5 20.5" stroke-width="2.8"/>`,
  slip: p(SLIP) + p('M8.5 9.5H13M8.5 13.5H15.5'),
  'slip-fill': f(SLIP) + ink('M8.5 9.5H13M8.5 13.5H15.5'),
  bell: p(BELL) + p('M10 20.2H14'),
  'bell-fill': f(BELL) + p('M10 20.2H14'),
  wallet: p(cut(3.5, 5, 17, 15)) + p('M20.5 10.8H15.5Q13.5 10.8 13.5 12.7Q13.5 14.6 15.5 14.6H20.5'),
  'wallet-fill': f(cut(3.5, 5, 17, 15)) + ink('M21 10.8H15.5Q13.5 10.8 13.5 12.7Q13.5 14.6 15.5 14.6H21'),
  user: c(12, 8, 4) + p('M4.5 20.5Q4.5 14.8 12 14.8Q19.5 14.8 19.5 20.5'),
  'user-fill': f('M12 4A4 4 0 1 1 12 12A4 4 0 1 1 12 4Z') + f('M4.5 20.5Q4.5 14.3 12 14.3Q19.5 14.3 19.5 20.5Z'),
  users: c(9, 8.5, 3.5) + p('M3 20Q3 14.8 9 14.8Q15 14.8 15 20M15.5 5.3A3.4 3.4 0 0 1 15.5 11.7M17.5 15Q21 16 21 20'),
  'user-plus': c(10, 8, 4) + p('M3 20.5Q3 14.8 10 14.8Q13 14.8 14.8 16M18.5 14V20M15.5 17H21.5'),

  // Social
  heart: p(HEART),
  'heart-fill': f(HEART),
  comment: p('M4 7Q4 4.5 6.5 4.5H16L20 8.5V14Q20 16.5 17.5 16.5H10.5L5.5 20V16.2Q4 15.7 4 14Z'),
  share: p('M13.5 4.5L20.5 10.5L13.5 16.5V13C8.5 13 5.8 15 3.5 19C3.5 12.5 7.2 8 13.5 8Z'),
  send: p('M20.5 3.5L3.5 10L10.5 13.5L14 20.5ZM10.5 13.5L20.5 3.5'),
  verified: f(cut(3, 3, 18, 18, 6, 6)) + ink('M7.8 12.4L10.8 15.2L16.4 9.2', 2.2),
  star: p(STAR),
  'star-fill': f(STAR),
  flame: p(FLAME),
  'flame-fill': f(FLAME),
  trophy: p('M7.5 4H15L16.5 5.5V10A4.5 4.5 0 0 1 7.5 10ZM7.5 6H4.5Q4.5 10.5 8 11M16.5 6H19.5Q19.5 10.5 16 11M12 14.5V19.5M8.5 20H15.5'),
  badge: c(12, 9, 5.5) + p('M8.8 13.5L7.5 20.5L12 18L16.5 20.5L15.2 13.5'),

  // Actions
  plus: p('M12 5V19M5 12H19'),
  close: p('M6 6L18 18M18 6L6 18'),
  check: p('M4.5 12.5L9.5 17.5L19.5 6.5'),
  back: p('M20 12H4.5M10.5 6L4.5 12L10.5 18'),
  'chevron-right': p('M9 5L16 12L9 19'),
  more: dot(5, 12, 1.7) + dot(12, 12, 1.7) + dot(19, 12, 1.7),
  copy: p(cut(9, 9, 11.5, 11.5, 2.5, 3.5)) + p('M15 5.5Q15 3.8 13.2 3.8H6.5Q3.8 3.8 3.8 6.5V13.2Q3.8 15 5.5 15'),
  edit: p('M4 20L5 15.5L15.5 5H17L19 7V8.5L8.5 19ZM13.5 7L17 10.5'),
  trash: p('M4 6.5H20M9 6.5V4H15V6.5M6 6.5L7 18Q7.2 20.5 9.5 20.5H14.5Q16.8 20.5 17 18L18 6.5M10 10.5V16.5M14 10.5V16.5'),
  settings: p('M4 7H12.5M18.5 7H20M4 17H5.5M11.5 17H20') + c(15.5, 7, 2.8) + c(8.5, 17, 2.8),
  filter: p('M4 6H20M7 12H17M10 18H14'),
  logout: p('M10 4H6.5Q4 4 4 6.5V17.5Q4 20 6.5 20H10M15.5 8L19.5 12L15.5 16M19.5 12H9.5'),
  flag: p('M5.5 21V4H15L18.5 8L15 13H5.5'),
  camera: p('M3.5 9Q3.5 7 5.5 7H7.5L9 4.5H15L16.5 7H17L20.5 10V17Q20.5 19.5 18 19.5H6Q3.5 19.5 3.5 17Z') + c(12, 13, 3.5),
  eye: p('M2.8 12Q6.5 5.5 12 5.5Q17.5 5.5 21.2 12Q17.5 18.5 12 18.5Q6.5 18.5 2.8 12Z') + c(12, 12, 3),
  'eye-off': p('M2.8 12Q6.5 5.5 12 5.5Q17.5 5.5 21.2 12Q17.5 18.5 12 18.5Q6.5 18.5 2.8 12ZM4 4L20 20'),

  // Money and slips
  lock: p(cut(5, 10.5, 14, 10, 3, 3.5)) + p('M8 10.5V8A4 4 0 0 1 16 8V10.5M12 14.5V16.5'),
  unlock: p(cut(5, 10.5, 14, 10, 3, 3.5)) + p('M8 10.5V8A4 4 0 0 1 15.7 6.5M12 14.5V16.5'),
  deposit: p('M12 3.5V14M7.5 9.8L12 14.3L16.5 9.8M4.5 16V18Q4.5 20 6.5 20H17.5Q19.5 20 19.5 18V16'),
  withdraw: p('M12 14.5V4M7.5 8.2L12 3.7L16.5 8.2M4.5 16V18Q4.5 20 6.5 20H17.5Q19.5 20 19.5 18V16'),
  cash: p(cut(3, 6, 18, 12, 2.5, 3.5)) + c(12, 12, 2.8) + p('M6.5 12H6.6M17.4 12H17.5'),
  fee: p('M6 18L18 6') + c(7.5, 7.5, 2.5) + c(16.5, 16.5, 2.5),
  refund: p('M5.5 8.5A7.5 7.5 0 1 1 4.5 12M4.5 4.5V9H9'),
  'shield-check': p(SHIELD) + p('M8.5 11.8L11 14.2L15.5 9.5'),
  shield: p(SHIELD),
  boost: p('M6 12L12 6L18 12M6 18.5L12 12.5L18 18.5'),
  trending: p('M3.5 17L9.5 11L13 14.5L20.5 7M15 7H20.5V12.5'),
  bolt: p('M13 3L5 13.5H11L10 21L19 10H13Z'),
  layers: p('M12 4L21 8.5L12 13L3 8.5ZM3.5 13L12 17.2L20.5 13M3.5 16.8L12 21L20.5 16.8'),
  list: p('M9 6.5H20M9 12H20M9 17.5H20') + dot(4.5, 6.5) + dot(4.5, 12) + dot(4.5, 17.5),
  ball: c(12, 12, 8.5) + p('M12 8.2L15.6 10.8L14.2 15H9.8L8.4 10.8ZM12 8.2V3.5M15.6 10.8L20 9.4M14.2 15L17 18.8M9.8 15L7 18.8M8.4 10.8L4 9.4'),

  // Time and status
  clock: c(12, 12, 8.5) + p('M12 7.5V12L15.2 14'),
  calendar: p(cut(4, 5, 16, 15.5)) + p('M4 10H20M8.5 3V7M14.5 3V7'),
  hourglass: p('M6.5 3.5H17.5M6.5 20.5H17.5M8 3.5V7Q8 9 12 12Q16 9 16 7V3.5M8 20.5V17Q8 15 12 12Q16 15 16 17V20.5'),
  'check-circle': c(12, 12, 8.5) + p('M8 12.3L11 15.2L16.2 9.5'),
  'x-circle': c(12, 12, 8.5) + p('M9 9L15 15M15 9L9 15'),
  alert: c(12, 12, 8.5) + p('M12 7.5V13') + dot(12, 16.3),
  warning: p('M12 4L21 19.5H3ZM12 10V14') + dot(12, 16.8, 1),
  info: c(12, 12, 8.5) + p('M12 11V16.5') + dot(12, 7.8),
  ban: c(12, 12, 8.5) + p('M6 6L18 18'),

  // Account and system
  mail: p(cut(3, 5.5, 18, 13.5)) + p('M3.5 7.5L12 13L19.8 8'),
  at: c(12, 12, 3.8) + p('M15.8 8V13.5Q15.8 16 18.2 16Q20.5 15.5 20.5 12A8.5 8.5 0 1 0 16.5 19.2'),
  document: p('M6 5.5Q6 3 8.5 3H14L19 8V18.5Q19 21 16.5 21H8.5Q6 21 6 18.5ZM9.5 12H15.5M9.5 16H13.5'),
  sun: c(12, 12, 4) + p('M12 2.8V5M12 19V21.2M2.8 12H5M19 12H21.2M5.5 5.5L7 7M17 17L18.5 18.5M5.5 18.5L7 17M17 7L18.5 5.5'),
  moon: p('M20 14.5A8.5 8.5 0 0 1 9.5 4A8.5 8.5 0 1 0 20 14.5Z'),
  contrast: c(12, 12, 8.5) + f('M12 3.5A8.5 8.5 0 0 1 12 20.5Z'),
  device: p(cut(7, 3, 10.5, 18, 2.5, 3)) + p('M11 17.5H13.5'),
};
