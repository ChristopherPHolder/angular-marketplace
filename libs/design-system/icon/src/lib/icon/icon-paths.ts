/** Drawn on a 24 by 24 grid, as lines. */
export const ICON_PATHS = {
  // Getting around
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.2 15.2 20 20',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M18 6 6 18',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  home: 'm4 11 8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8Z',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  'chevron-up': 'm6 15 6-6 6 6',
  'chevron-down': 'm6 9 6 6 6-6',
  'chevron-left': 'm15 6-6 6 6 6',
  'chevron-right': 'm9 6 6 6-6 6',
  'arrow-up': 'M12 20V4M6 10l6-6 6 6',
  'arrow-down': 'M12 4v16M6 14l6 6 6-6',
  'arrow-left': 'M20 12H4M10 6l-6 6 6 6',
  'arrow-right': 'M4 12h16M14 6l6 6-6 6',
  'external-link':
    'M13 4h7v7M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',

  // Shopping
  bag: 'M5 8h14l1 12H4L5 8ZM8.5 11V7a3.5 3.5 0 0 1 7 0v4',
  heart:
    'M12 20C6.5 16 3.5 12.7 3.5 9A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20.5 9c0 3.7-3 7-8.5 11Z',
  star: 'm12 3.5 2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.7-5.3 2.7 1-5.8-4.2-4.1 5.9-.9L12 3.5Z',
  tag: 'M4 4h8l8 8-8 8-8-8V4ZM8.5 8.5h.01',
  gift: 'M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9C8 9 7 7.5 7.5 6 8.2 4 11 4.5 12 9ZM12 9c4 0 5-1.5 4.5-3-.7-2-3.5-1.5-4.5 3Z',
  gavel: 'm13 4 6 6-3 3-6-6 3-3ZM13 10l-8 8M12 20h8',
  store:
    'M5 11v9h14v-9M3.5 9 5 4h14l1.5 5a2.8 2.8 0 0 1-5.6 0 2.9 2.9 0 0 1-5.8 0 2.8 2.8 0 0 1-5.6 0ZM10 20v-5h4v5',
  package: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM4 7.5l8 4.5 8-4.5M12 12v9',
  truck:
    'M3 6h11v11H3zM14 10h4l3 3.5V17h-7M7 15.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM17.5 15.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8Z',
  'credit-card': 'M3 6h18v12H3zM3 10h18M6.5 14.5h4',
  wallet:
    'M18 8V5H5a1.5 1.5 0 0 0 0 3h15v11H5a1.5 1.5 0 0 1-1.5-1.5v-11M16 13.5h.01',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6',
  returns: 'M8 5 4 9l4 4M4 9h10a5 5 0 0 1 0 10H8',

  // Narrowing down
  filter: 'M4 5h16l-6 7.5V19l-4-2v-4.5L4 5Z',
  sliders:
    'M4 8h7M15 8h5M4 16h3M11 16h9M13 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM9 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
  sort: 'M8 5v14M4.5 15.5 8 19l3.5-3.5M16 19V5M12.5 8.5 16 5l3.5 3.5',
  compare: 'M12 3v18M4 7h5v10H4zM15 7h5v10h-5z',

  // People and talking
  user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20a7.5 7.5 0 0 1 15 0',
  users:
    'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7ZM2.5 19.5a6.5 6.5 0 0 1 13 0M15.5 5.2a3.5 3.5 0 0 1 0 6.6M18 14.5a6.5 6.5 0 0 1 3.5 5',
  message: 'M4 5h16v11h-8.5L7 20v-4H4V5Z',
  mail: 'M3 6h18v12H3zM3.5 6.5 12 13l8.5-6.5',
  phone:
    'M5 4h4l1.5 4.5-2.2 1.7a12 12 0 0 0 5.5 5.5l1.7-2.2L20 15v4a1.2 1.2 0 0 1-1.2 1.2A15.8 15.8 0 0 1 3.8 5.2 1.2 1.2 0 0 1 5 4Z',
  bell: 'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15L6 16.5ZM10 20.5h4',
  share:
    'M17 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM6.5 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM17 15.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM8.7 10.7l6.1-3.5M8.7 13.3l6.1 3.5',
  'thumbs-up':
    'M7 11v9H4v-9h3ZM7 11l4-7c1.5 0 2.5 1 2.2 2.5L12.5 10h6a1.5 1.5 0 0 1 1.5 1.8l-1.3 6.7A1.8 1.8 0 0 1 17 20H7',
  flag: 'M5 21V4h13l-2.5 4.5L18 13H5',
  gem: 'M7 4h10l4 5-9 11L3 9l4-5ZM3 9h18M9 9l3 11 3-11',

  // Places and time
  'map-pin':
    'M12 21c-4.5-4.2-7-7.6-7-11a7 7 0 0 1 14 0c0 3.4-2.5 6.8-7 11ZM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  map: 'm4 6.5 5-2.5 6 2.5 5-2.5v13.5L15 20l-6-2.5L4 20V6.5ZM9 4v13.5M15 6.5V20',
  globe:
    'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM3.5 12h17M12 3.5c5 5 5 12 0 17-5-5-5-12 0-17Z',
  calendar: 'M4 6h16v14H4zM4 10.5h16M8.5 3.5V8M15.5 3.5V8',
  clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2',

  // Pictures and files
  image: 'M4 5h16v14H4zM4 16l4.5-4.5 4 4L15 13l5 5M15 8.8h.01',
  camera:
    'M4 7.5h4L9.5 5h5L16 7.5h4V19H4V7.5ZM12 9.7a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Z',
  video: 'M3 6h12v12H3zM15 10.5 21 7v10l-6-3.5',
  file: 'M6 3h8l4 4v14H6V3ZM14 3v4h4',
  upload: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4',
  download: 'M12 4v12M7 11l5 5 5-5M4 16v4h16v-4',
  play: 'M7 4.5v15l12-7.5L7 4.5Z',
  pause: 'M8 5v14M16 5v14',
  'zoom-in':
    'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.2 15.2 20 20M8 10.5h5M10.5 8v5',
  'zoom-out':
    'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.2 15.2 20 20M8 10.5h5',
  expand: 'M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5',

  // Doing things
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  edit: 'm5 15 10-10 4 4L9 19H5v-4ZM13 7l4 4',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1',
  refresh: 'M20 5v5h-5M20 10a8.2 8.2 0 1 0 .2 4',
  settings:
    'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M5.6 18.4l2.2-2.2M16.2 7.8l2.2-2.2',
  drag: 'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',
  logout: 'M10 4H5v16h5M9 12h11M16 8l4 4-4 4',
  bookmark: 'M6 4h12v16l-6-4-6 4V4Z',

  // Telling
  info: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 11v5M12 8h.01',
  help: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.5h.01',
  warning: 'M12 4 2.5 20h19L12 4ZM12 10v5M12 17.5h.01',
  success:
    'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM8 12.5l2.7 2.7L16 9.5',
  lock: 'M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3',
  shield:
    'M12 3 5 6v5.5c0 4.5 3 7.5 7 9.5 4-2 7-5 7-9.5V6l-7-3ZM9 12l2.2 2.2L15.2 10',
  eye: 'M2.5 12C5 7.7 8.2 5.5 12 5.5s7 2.2 9.5 6.5c-2.5 4.3-5.7 6.5-9.5 6.5S5 16.3 2.5 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
  'eye-off':
    'M4 4l16 16M9.5 5.8c.8-.2 1.6-.3 2.5-.3 3.8 0 7 2.2 9.5 6.5-.7 1.2-1.5 2.3-2.4 3.1M6.2 7.3C4.8 8.4 3.6 10 2.5 12c2.5 4.3 5.7 6.5 9.5 6.5 1.5 0 2.9-.3 4.2-1M9.9 9.9a3 3 0 0 0 4.2 4.2',
  chart: 'M4 4v16h16M8.5 16v-4M12.5 16V8M16.5 16v-6',
  sparkles:
    'm10 5 1.8 4.7 4.7 1.8-4.7 1.8L10 18l-1.8-4.7-4.7-1.8 4.7-1.8L10 5ZM18.5 3v4M16.5 5h4M18.5 17v4M16.5 19h4',
} as const;

export type IconName = keyof typeof ICON_PATHS;

export const ICON_NAMES = Object.keys(ICON_PATHS) as readonly IconName[];

/** For names that come from data, such as a market's settings. */
export function isIconName(name: string): name is IconName {
  return Object.hasOwn(ICON_PATHS, name);
}
