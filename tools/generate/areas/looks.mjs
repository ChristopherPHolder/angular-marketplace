/**
 * The ways to arrange several things, by the name of a design. Each says what
 * it is good for, how one thing looks in it, and how they are placed.
 *
 * A thing is drawn as a `card` (picture above its text), a `row` (picture
 * beside it), an `overlay` (text on the picture), a `picture`, a `mini` (small
 * picture and a name) or `text`.
 */
import { fullRows } from './grids.mjs';

const LIST = `.items { display: grid; gap: calc(var(--space) * 4); margin: 0; padding: 0; list-style: none; }`;
const columns = (least) =>
  `.items { grid-template-columns: repeat(auto-fill, minmax(min(100%, ${least}), 1fr)); }`;

/** With `of.pairs`, two of these fit beside each other on every phone. */
const paired = (look) => ({ ...look, isPaired: true });
const grid = (doc, cell, styles) => ({
  wrap: 'grid',
  doc,
  cell,
  styles: `${LIST}\n${styles}`,
});
const swiper = (doc, cell, settings, styles = '') => ({
  wrap: 'swiper',
  doc,
  cell,
  settings,
  styles,
});
const stage = (doc, cell, styles, picker = 'thumbnails') => ({
  wrap: 'stage',
  doc,
  cell,
  styles,
  picker,
});

export const LOOKS = {
  // Grids
  grid: paired(
    grid(
      'Everything the same size, as many beside each other as fit.',
      'card',
      columns('14rem'),
    ),
  ),
  even: paired(
    grid(
      'Everything the same size, for a quiet page.',
      'card',
      `${columns('15rem')}\nli { display: grid; }`,
    ),
  ),
  equal: paired(grid('Tiles of the same size.', 'overlay', columns('12rem'))),
  cards: grid(
    'One card for each.',
    'card',
    `${columns('17rem')}\nli { padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); }`,
  ),
  tiles: paired(
    grid(
      'Large pictures with their name on top.',
      'overlay',
      `${columns('13rem')}\n.items { gap: calc(var(--space) * 2); }`,
    ),
  ),
  'small tiles': paired(
    grid(
      'Many at once, for people who look at pictures first.',
      'card',
      `${columns('9rem')}\n.items { gap: calc(var(--space) * 2); font-size: 0.875rem; }`,
    ),
  ),
  'large tiles': grid(
    'Few at once, with room for their pictures.',
    'card',
    `${columns('24rem')}\n.items { gap: calc(var(--space) * 8); }`,
  ),
  'images only': grid(
    'Nothing but pictures.',
    'picture',
    `${columns('8rem')}\n.items { gap: 2px; }`,
  ),
  columns: grid(
    'Two columns of plain links.',
    'mini',
    '.items { grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr)); gap: calc(var(--space) * 2) calc(var(--space) * 8); }',
  ),
  icons: grid(
    'Small round pictures with a word below.',
    'mini',
    '.items { grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr)); justify-items: center; text-align: center; }\nli { display: grid; justify-items: center; }',
  ),
  circles: grid(
    'Round pictures with the name below.',
    'mini',
    '.items { grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr)); text-align: center; }\n.picture { inline-size: 6rem; margin-inline: auto; border-radius: 50%; overflow: hidden; }',
  ),
  covers: paired(
    grid(
      'Tall covers, like books on a shelf.',
      'overlay',
      `${columns('11rem')}\n.picture { aspect-ratio: 3 / 4; box-shadow: var(--shadow); }`,
    ),
  ),
  bento: grid(
    'One large, one wide and small ones around them.',
    'overlay',
    '.items { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 10rem; gap: calc(var(--space) * 3); }\nli:first-child { grid-column: span 2; grid-row: span 2; }\n@container (width >= 40rem) { .items { grid-template-columns: repeat(4, 1fr); } li:nth-child(4n) { grid-column: span 2; } }',
  ),
  mosaic: grid(
    'Tiles of different sizes that fill every gap.',
    'overlay',
    '.items { grid-template-columns: repeat(auto-fill, minmax(8rem, 1fr)); grid-auto-rows: 8rem; grid-auto-flow: dense; gap: calc(var(--space) * 2); }\nli:nth-child(5n + 1) { grid-column: span 2; grid-row: span 2; }\nli:nth-child(7n + 4) { grid-row: span 2; }',
  ),
  masonry: grid(
    'Columns without gaps, for pictures of every shape.',
    'card',
    '.items { display: block; columns: 14rem; column-gap: calc(var(--space) * 4); }\nli { break-inside: avoid; margin-block-end: calc(var(--space) * 4); }\nli:nth-child(3n + 1) .picture { aspect-ratio: 3 / 4; }\nli:nth-child(3n + 2) .picture { aspect-ratio: 1; }',
  ),
  'featured first': paired(
    grid(
      'The first one large, the others below it.',
      'card',
      `${columns('12rem')}\nli:first-child { grid-column: 1 / -1; padding-block-end: calc(var(--space) * 4); border-block-end: 1px solid var(--color-border); font-size: 1.25rem; }\nli:first-child .picture { aspect-ratio: 21 / 9; }`,
    ),
  ),
  alternating: grid(
    'The picture on the left, then on the right.',
    'row',
    '.items { gap: calc(var(--space) * 8); }\n@container (width >= 40rem) { li .item { grid-template-columns: 1fr 1fr; align-items: center; } li:nth-child(even) .picture { order: 1; } }',
  ),
  infinite: {
    isPaired: true,
    ...grid(
      'Goes on for as long as somebody scrolls.',
      'card',
      columns('14rem'),
    ),
    more: true,
  },
  collage: grid(
    'Overlapping, a little crooked, like on a pinboard.',
    'card',
    `${columns('13rem')}\nli { padding: calc(var(--space) * 2); background: var(--color-surface); box-shadow: var(--shadow); rotate: -1.5deg; }\nli:nth-child(even) { rotate: 2deg; translate: 0 calc(var(--space) * 4); }`,
  ),
  spread: grid(
    'Like two pages of a magazine.',
    'overlay',
    '@container (width >= 40rem) { .items { grid-template-columns: 3fr 2fr; } li:first-child { grid-row: span 3; } }',
  ),
  wall: paired(
    grid(
      'Close together, wall to wall.',
      'card',
      '.items { grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr)); gap: 1px; background: var(--color-border); border: 1px solid var(--color-border); }\nli { padding: calc(var(--space) * 4); background: var(--color-background); }',
    ),
  ),
  'text over image': grid(
    'The name across the middle of the picture.',
    'overlay',
    `${columns('16rem')}\n.words { place-content: center; text-align: center; font-size: 1.25rem; }`,
  ),
  four: grid(
    'Four boxes: one wide, one tall and two small.',
    'overlay',
    '.items { grid-auto-rows: 11rem; }\n@container (width >= 40rem) { .items { grid-template-columns: repeat(3, 1fr); } li:first-child { grid-column: span 2; } li:nth-child(2) { grid-row: span 2; } }',
  ),
  six: grid(
    'Six boxes around a large one.',
    'overlay',
    '.items { grid-auto-rows: 9rem; }\n@container (width >= 40rem) { .items { grid-template-columns: repeat(4, 1fr); } li:nth-child(2) { grid-column: span 2; grid-row: span 2; } li:nth-child(6) { grid-column: span 2; } }',
  ),
  eight: grid(
    'Eight boxes in the rhythm of a chessboard.',
    'overlay',
    '.items { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 8rem; }\n@container (width >= 48rem) { .items { grid-template-columns: repeat(6, 1fr); } li:nth-child(3n + 1) { grid-column: span 2; } li:nth-child(4) { grid-row: span 2; } }',
  ),
  logos: grid(
    'Nothing but names, large.',
    'mini',
    '.items { grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr)); align-items: center; justify-items: center; }\nli { opacity: 0.75; transition: opacity var(--motion); }\nli:hover { opacity: 1; }',
  ),
  faces: grid(
    'The people behind it, round and close.',
    'mini',
    '.items { display: flex; flex-wrap: wrap; justify-content: center; }\n.picture { inline-size: 5rem; border-radius: 50%; overflow: hidden; border: 3px solid var(--color-surface); box-shadow: var(--shadow); }\nli { inline-size: 7rem; text-align: center; }',
  ),
  shopfronts: grid(
    'A wide picture of each, like a street of shops.',
    'card',
    `${columns('20rem')}\nli { overflow: hidden; border-radius: var(--radius); box-shadow: var(--shadow); }\n.picture { aspect-ratio: 5 / 2; }\n.words { padding: calc(var(--space) * 4); }`,
  ),
  shelf: grid(
    'Side by side on a line, like cups on a shelf.',
    'mini',
    '.items { display: flex; flex-wrap: wrap; justify-content: space-evenly; align-items: end; padding-block-end: calc(var(--space) * 3); border-block-end: 6px solid var(--color-border); }\nli { text-align: center; }',
  ),
  row: grid(
    'In one line, as long as there is room.',
    'mini',
    '.items { display: flex; flex-wrap: wrap; justify-content: center; gap: calc(var(--space) * 6); }',
  ),
  'in a grid': paired(
    grid('One of the cards in a grid.', 'card', columns('14rem')),
  ),
  images: paired(grid('Pictures with their name.', 'card', columns('10rem'))),
  magazine: grid(
    'One large story, then smaller ones beside it.',
    'card',
    '@container (width >= 44rem) { .items { grid-template-columns: 2fr 1fr 1fr; } li:first-child { grid-row: span 2; font-size: 1.375rem; } }',
  ),

  // Lists
  rows: grid(
    'One below the other, with a picture.',
    'row',
    '.items { gap: 0; }\nli { padding-block: calc(var(--space) * 4); border-block-end: 1px solid var(--color-border); }',
  ),
  list: grid(
    'A short list to read from top to bottom.',
    'row',
    '.items { gap: calc(var(--space) * 3); }\n.picture { inline-size: 4.5rem; }',
  ),
  'compact rows': grid(
    'Many in little space.',
    'text',
    '.items { gap: 0; font-size: 0.875rem; }\nli { padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }',
  ),
  'detailed rows': grid(
    'Everything that matters, without opening one.',
    'row',
    '.items { gap: calc(var(--space) * 6); }\nli { padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); }\n@container (width >= 40rem) { .item { grid-template-columns: 14rem 1fr; } }',
  ),
  headlines: grid(
    'Only titles, for people who know what they want.',
    'text',
    '.items { counter-reset: headline; gap: calc(var(--space) * 2); }\nli { counter-increment: headline; padding-inline-start: calc(var(--space) * 8); position: relative; }\nli::before { content: counter(headline); position: absolute; inset-inline-start: 0; color: var(--color-primary); font-weight: 700; }',
  ),
  'in a list': grid(
    'One of the rows in a list.',
    'row',
    '.items { gap: 0; }\nli { padding-block: calc(var(--space) * 3); border-block-end: 1px solid var(--color-border); }',
  ),
  full: grid('With everything there is to say.', 'card', columns('16rem')),
  compact: grid(
    'Small enough for the side of a page.',
    'row',
    '.items { gap: calc(var(--space) * 2); font-size: 0.875rem; }\n.picture { inline-size: 3rem; }',
  ),
  'with photos': grid(
    'The pictures first, the words below.',
    'card',
    `${columns('18rem')}\n.picture { aspect-ratio: 1; }`,
  ),
  chips: grid(
    'Short words to press.',
    'text',
    '.items { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }\nli { padding: calc(var(--space) * 2) calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: 99px; background: var(--color-surface); }\n.text { display: none; }',
  ),
  pills: grid(
    'Rounded links in a line that scrolls.',
    'mini',
    '.items { display: flex; gap: calc(var(--space) * 2); overflow-x: auto; scrollbar-width: none; }\nli { flex: none; padding-inline-end: calc(var(--space) * 4); border-radius: 99px; background: var(--color-surface); }\n.item { grid-auto-flow: column; align-items: center; }\n.picture { inline-size: 2.75rem; border-radius: 50%; overflow: hidden; }',
  ),
  strip: grid(
    'One line of pictures to scroll along.',
    'picture',
    '.items { display: flex; gap: calc(var(--space) * 2); overflow-x: auto; scroll-snap-type: x proximity; }\nli { flex: 0 0 11rem; scroll-snap-align: start; }',
  ),

  // Scrolling sideways
  carousel: swiper('Goes on to the side, a few at a time.', 'card', {
    perView: 1.4,
    wide: 4,
  }),
  slider: swiper('One post after the other.', 'card', {
    perView: 1.1,
    wide: 3,
  }),
  peek: swiper(
    'Shows a bit of the next one, so people know there is more.',
    'card',
    { perView: 1.2, wide: 3.3 },
  ),
  centred: swiper(
    'One in the middle, the others at its sides.',
    'card',
    { perView: 1.3, wide: 1.8, loop: true },
    'ds-swiper { max-inline-size: 60rem; margin-inline: auto; }\n.words { text-align: center; }',
  ),
  stepped: swiper('Moves a whole view at a time, without dots.', 'card', {
    perView: 2,
    wide: 4,
    dots: false,
  }),
  'full bleed': swiper(
    'One at a time, from edge to edge.',
    'overlay',
    { perView: 1, gap: '0px' },
    ':host { margin-inline: calc(50% - 50cqi); }\n.picture { aspect-ratio: 21 / 9; border-radius: 0; }',
  ),
  'two rows': grid(
    'Two lines that scroll together.',
    'card',
    '.items { grid-template-columns: none; grid-template-rows: repeat(2, auto); grid-auto-flow: column; grid-auto-columns: min(70%, 14rem); overflow-x: auto; scroll-snap-type: x mandatory; padding-block-end: calc(var(--space) * 2); }\nli { scroll-snap-align: start; }',
  ),
  coverflow: stage(
    'The one in the middle faces you, the others turn away.',
    'overlay',
    '.stage { display: grid; grid-template-columns: repeat(3, 1fr); align-items: center; perspective: 60rem; }\n.shown { grid-column: 2; scale: 1.15; z-index: 1; }\n.before { grid-column: 1; grid-row: 1; rotate: y 35deg; opacity: 0.6; }\n.after { grid-column: 3; grid-row: 1; rotate: y -35deg; opacity: 0.6; }',
    'neighbours',
  ),
  'auto-scroll': {
    wrap: 'marquee',
    doc: 'Moves along by itself, until somebody points at it.',
    cell: 'card',
    styles:
      '.one { inline-size: 14rem; margin-inline-end: calc(var(--space) * 4); }',
  },
  marquee: {
    wrap: 'marquee',
    doc: 'Passes by in one endless line.',
    cell: 'mini',
    styles: '.one { margin-inline-end: calc(var(--space) * 10); }',
  },
  paged: swiper('A page of them at a time.', 'mini', { perView: 3, wide: 6 }),
  'portrait cards': swiper(
    'Tall pictures, like the covers of stories.',
    'overlay',
    { perView: 2.4, wide: 6 },
    '.picture { aspect-ratio: 9 / 16; }',
  ),
  bubbles: swiper(
    'Round pictures in a line, unread ones with a ring.',
    'mini',
    { perView: 4.5, wide: 10, dots: false },
    '.picture { aspect-ratio: 1; padding: 3px; border: 2px solid var(--color-primary); border-radius: 50%; overflow: hidden; }\n.words { text-align: center; font-size: 0.8125rem; }',
  ),
  horizontal: swiper('Side by side, to swipe through.', 'card', {
    perView: 1.3,
    wide: 3,
  }),
  vertical: grid(
    'One below the other, each as tall as the screen allows.',
    'overlay',
    '.items { max-block-size: 34rem; overflow-y: auto; scroll-snap-type: y mandatory; gap: 0; }\nli { scroll-snap-align: start; }\n.picture { aspect-ratio: 9 / 16; max-block-size: 34rem; }',
  ),
  'with products': swiper(
    'Each with what can be bought in it.',
    'card',
    { perView: 1.2, wide: 3 },
    '.words { padding: calc(var(--space) * 3); border: 1px solid var(--color-border); border-block-start: 0; }',
  ),
  quotes: swiper(
    'One at a time, large enough to read from afar.',
    'text',
    { perView: 1 },
    '.words { max-inline-size: 44rem; margin-inline: auto; font-size: 1.375rem; text-align: center; }',
  ),
  'swipe deck': stage(
    'One at a time: next, or have a closer look.',
    'card',
    '.shown { max-inline-size: 24rem; margin-inline: auto; padding: calc(var(--space) * 4); border-radius: var(--radius); box-shadow: var(--shadow); }',
    'steps',
  ),

  // One at a time
  side: stage(
    'Small pictures beside the large one.',
    'overlay',
    '@container (width >= 40rem) { .frame { display: grid; grid-template-columns: 6rem 1fr; gap: calc(var(--space) * 4); } .picks { order: -1; flex-direction: column; } }',
  ),
  bottom: stage(
    'Small pictures below the large one.',
    'overlay',
    '.picks { justify-content: center; }',
  ),
  dots: stage(
    'Nothing but dots below it.',
    'overlay',
    '.picks button { inline-size: 0.75rem; block-size: 0.75rem; overflow: hidden; border-radius: 50%; }\n.picks .picture { display: none; }',
    'dots',
  ),
  filmstrip: stage(
    'A strip of pictures along the bottom edge.',
    'overlay',
    '.picks { padding: calc(var(--space) * 2); background: var(--color-text); }\n.picks button { opacity: 0.6; }\n.picks [aria-current] { opacity: 1; }',
  ),
  'with thumbnails': stage(
    'Small pictures to jump to any of them.',
    'overlay',
    '.picks { position: relative; margin-block-start: calc(var(--space) * -10); justify-content: end; padding: calc(var(--space) * 3); }',
  ),
  stacked: stage(
    'A pile, the next ones showing behind the first.',
    'card',
    '.stage { position: relative; }\n.shown { position: relative; z-index: 1; padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); }\n.stage::before { content: ""; position: absolute; inset: calc(var(--space) * 3) calc(var(--space) * -3) calc(var(--space) * -3) calc(var(--space) * 3); border: 1px solid var(--color-border); border-radius: var(--radius); }',
    'steps',
  ),
  'stacked cards': stage(
    'Cards on top of each other.',
    'overlay',
    '.shown { border-radius: var(--radius); box-shadow: 0 0.75rem 0 -0.35rem var(--color-surface), 0 0.75rem 0 -0.3rem var(--color-border), 0 1.5rem 0 -0.7rem var(--color-surface), 0 1.5rem 0 -0.65rem var(--color-border); }',
    'steps',
  ),
  fade: stage(
    'One gives way to the next.',
    'overlay',
    '.shown { animation: appear calc(var(--motion) * 2); }\n@keyframes appear { from { opacity: 0; } }',
    'dots',
  ),
  slide: stage(
    'The next one comes in from the side.',
    'overlay',
    '.stage { overflow: hidden; }\n.shown { animation: arrive calc(var(--motion) * 2); }\n@keyframes arrive { from { translate: 100% 0; } }',
    'steps',
  ),
  'with progress': stage(
    'Says how many there are, and where you are.',
    'overlay',
    '.shown { border-radius: var(--radius); overflow: hidden; }',
    'progress',
  ),
  fan: grid(
    'Spread out like cards in a hand.',
    'card',
    '.items { display: flex; justify-content: center; padding-block: calc(var(--space) * 8); }\nli { flex: 0 1 12rem; margin-inline: calc(var(--space) * -6); padding: calc(var(--space) * 3); border-radius: var(--radius); background: var(--color-surface); box-shadow: var(--shadow); transition: translate var(--motion); }\nli:nth-child(3n + 1) { rotate: -6deg; }\nli:nth-child(3n) { rotate: 6deg; }\nli:is(:hover, :focus-within) { translate: 0 calc(var(--space) * -4); z-index: 1; }',
  ),
  pile: stage(
    'Take one from the pile, and see the next.',
    'card',
    '.shown { max-inline-size: 22rem; margin-inline: auto; padding: calc(var(--space) * 4); background: var(--color-surface); box-shadow: var(--shadow); rotate: -2deg; }',
    'steps',
  ),
  'swipe to decide': {
    ...stage(
      'One question at a time: keep it, or pass.',
      'card',
      '.shown { max-inline-size: 24rem; margin-inline: auto; padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: calc(var(--radius) * 2); }',
      'decide',
    ),
  },
  single: stage(
    'One at a time, with nothing around it.',
    'text',
    '.stage { max-inline-size: 46rem; margin-inline: auto; text-align: center; font-size: 1.25rem; }',
    'steps',
  ),

  // In groups
  'tabs above': {
    wrap: 'tabs',
    doc: 'A tab for each group, above them.',
    cell: 'card',
    look: 'underline',
    styles: `${LIST}\n${columns('13rem')}\n.items { padding-block-start: calc(var(--space) * 4); }`,
  },
  'tabs beside': {
    wrap: 'groups',
    doc: 'The groups listed at the side.',
    cell: 'card',
    styles: `${LIST}\n${columns('13rem')}\nsection { border-block-start: 1px solid var(--color-border); padding-block: calc(var(--space) * 5); }\n@container (width >= 44rem) { section { display: grid; grid-template-columns: 12rem 1fr; gap: calc(var(--space) * 6); } h3 { position: sticky; inset-block-start: calc(var(--space) * 4); align-self: start; } }`,
  },
  tabs: {
    wrap: 'tabs',
    doc: 'A tab for each group.',
    cell: 'card',
    look: 'pills',
    styles: `${LIST}\n${columns('13rem')}\n.items { padding-block-start: calc(var(--space) * 4); }`,
  },
  grouped: {
    wrap: 'groups',
    doc: 'With a heading for each group.',
    cell: 'row',
    styles: `${LIST}\n.items { gap: calc(var(--space) * 3); }\nh3 { margin-block: calc(var(--space) * 5) calc(var(--space) * 3); color: var(--color-text-muted); font-size: 0.875rem; }`,
  },
  sections: {
    wrap: 'groups',
    doc: 'A strip for each group.',
    cell: 'card',
    styles: `${LIST}\n.items { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 13rem; overflow-x: auto; }`,
  },
  shelves: {
    wrap: 'groups',
    doc: 'A shelf for each group.',
    cell: 'card',
    styles: `${LIST}\n.items { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 11rem; overflow-x: auto; padding-block-end: calc(var(--space) * 3); border-block-end: 4px solid var(--color-border); }`,
  },
};

/** Every thing looks like this in all arrangements. */
export const CELL_STYLES = {
  card: `.item { display: grid; gap: calc(var(--space) * 2); }
.picture { display: block; aspect-ratio: 4 / 3; border-radius: var(--radius); overflow: hidden; }`,
  row: `.item { display: grid; grid-template-columns: auto 1fr; gap: calc(var(--space) * 4); align-items: start; }
.picture { display: block; inline-size: clamp(5rem, 28cqi, 11rem); aspect-ratio: 4 / 3; border-radius: var(--radius); overflow: hidden; }`,
  overlay: `.item { position: relative; display: grid; block-size: 100%; border-radius: var(--radius); overflow: hidden; }
.item > * { grid-area: 1 / 1; }
.picture { display: block; block-size: 100%; aspect-ratio: 4 / 3; }
.words { z-index: 1; display: grid; align-content: end; padding: calc(var(--space) * 4); color: var(--color-background); background: linear-gradient(transparent 30%, color-mix(in srgb, var(--color-text) 80%, transparent)); }`,
  picture: `.item { display: block; }
.picture { display: block; aspect-ratio: 1; }`,
  mini: `.item { display: grid; gap: calc(var(--space) * 2); }
.picture { display: block; inline-size: 3.5rem; aspect-ratio: 1; }`,
  text: `.words { display: grid; gap: var(--space); }`,
};

export const WORDS_STYLES = `h3, p { margin: 0; }
h3 { font-family: var(--font-heading); font-size: 1em; }
a { color: inherit; text-decoration-thickness: 1px; }`;

/**
 * One design of something with several things in it.
 *
 * @param design a name from `LOOKS`
 * @param of.items the input with the things, such as `reviews`
 * @param of.cell (kind) => the template of one thing, called `item`
 * @param of.styles for what is inside the cells
 * @param of.track what tells them apart
 * @param of.label what they are together, in quotes for the template
 * @param of.group the property to group by, and `type` of a thing
 * @param of.pairs whether a small one of them fits twice on a phone
 * @param of.isCounted true for a certain number of them, which then leave nobody alone in the last row
 * @param of.pick what a thing is called, for the buttons that choose it
 */
export function arrange(design, of) {
  const planned = LOOKS[design];
  if (!planned) throw new Error(`There is no look "${design}"`);
  const isSmall = Boolean(of.pairs && planned.isPaired);
  const look = isSmall
    ? {
        ...planned,
        cell: planned.cell === 'card' ? 'small' : planned.cell,
        styles: planned.styles.replace(
          'min(100%,',
          'min(calc(50% - var(--space) * 2),',
        ),
      }
    : planned;
  const placed = of.isCounted
    ? look.styles.replace(
        /\.items \{ grid-template-columns: repeat\(auto-fill, .*\}/,
        fullRows(isSmall),
      )
    : look.styles;
  const { items, cell, track = 'item', label, type, group, pick } = of;
  const inside = cell(look.cell);
  const each = `@for (item of ${items}(); track ${track})`;
  const styles = [
    ':host { display: block; }',
    of.ownCells ? '' : CELL_STYLES[look.cell],
    of.styles ?? '',
    placed,
  ]
    .filter(Boolean)
    .join('\n');
  const list = (
    all = `${items}()`,
  ) => `<ul class="items" [attr.aria-label]="${label} | text">
  @for (item of ${all}; track ${track}) {
    <li>${inside}</li>
  }
</ul>`;
  switch (look.wrap) {
    case 'grid':
      return look.more
        ? {
            doc: look.doc,
            template: `${list('shown()')}
@if (shown().length < ${items}().length) {
  <button type="button" dsButton variant="secondary" (click)="showMore()">
    {{ 'Show more' | text }}
  </button>
}`,
            styles: `${styles}\nbutton { display: block; margin: calc(var(--space) * 6) auto 0; }`,
            before: 'const STEP = 6;',
            members: `  private readonly count = signal(STEP);
  protected readonly shown = computed(() => this.${items}().slice(0, this.count()));

  protected showMore(): void {
    this.count.update((count) => count + STEP);
  }`,
          }
        : { doc: look.doc, template: list(), styles };
    case 'swiper': {
      const { perView, wide, loop, dots, gap } = look.settings;
      return {
        doc: look.doc,
        template: `<ds-swiper
  [label]="${label} | text"
  [previousLabel]="'Previous' | text"
  [nextLabel]="'Next' | text"
  [itemsPerView]="${perView}"${wide ? `\n  [itemsPerViewWide]="${wide}"` : ''}${loop ? '\n  loop' : ''}${dots === false ? '\n  [dots]="false"' : ''}${gap ? `\n  gap="${gap}"` : ''}
>
  ${each} {
    <ds-swiper-slide>${inside}</ds-swiper-slide>
  }
</ds-swiper>`,
        styles,
      };
    }
    case 'marquee':
      return {
        doc: look.doc,
        template: `<ds-marquee
  [label]="${label} | text"
  [pauseLabel]="'Pause' | text"
  [playLabel]="'Play' | text"
>
  ${each} {
    <div class="one">${inside}</div>
  }
</ds-marquee>`,
        styles,
      };
    case 'tabs':
      return {
        doc: look.doc,
        template: `<ds-tabs [label]="${label} | text" look="${look.look}">
  @for (group of groups(); track group.name) {
    <ds-tab [value]="group.name" [label]="group.name | text" [badge]="group.items.length">
      ${list('group.items')}
    </ds-tab>
  }
</ds-tabs>`,
        styles,
        members: groupMembers(items, group),
      };
    case 'groups':
      return {
        doc: look.doc,
        template: `@for (group of groups(); track group.name) {
  <section>
    <h3>{{ group.name | text }}</h3>
    ${list('group.items')}
  </section>
}`,
        styles,
        members: groupMembers(items, group),
      };
    case 'stage':
      return stageOf(look, { items, inside, styles, label, type, pick, track });
    default:
      throw new Error(`No template for ${look.wrap}`);
  }
}

const groupMembers = (
  items,
  group,
) => `  protected readonly groups = computed(() =>
    [...groupBy(this.${items}(), (item) => item.${group})].map(([name, items]) => ({ name, items })),
  );`;

function stageOf(
  { doc, picker },
  { items, inside, styles, label, pick, track },
) {
  const showing = inside;
  const steps = `<div class="steps">
    <button type="button" dsButton variant="secondary" [disabled]="index() === 0" (click)="show(index() - 1)">
      {{ 'Previous' | text }}
    </button>
    <button type="button" dsButton variant="secondary" [disabled]="index() === ${items}().length - 1" (click)="show(index() + 1)">
      {{ 'Next' | text }}
    </button>
  </div>`;
  const controls = {
    steps,
    neighbours: steps,
    decide: `<div class="steps">
    <button type="button" dsButton variant="secondary" (click)="decide(false)">{{ 'Not for me' | text }}</button>
    <button type="button" dsButton (click)="decide(true)">{{ 'Keep it' | text }}</button>
  </div>
  <p class="count" role="status">{{ '{count} kept' | text: { count: kept().length } }}</p>`,
    progress: `<ds-progress [label]="'Position' | text" [value]="index() + 1" [max]="${items}().length" />
  ${steps}`,
  }[picker];
  const picks = `<div class="picks" role="group" [attr.aria-label]="'Choose one' | text">
    @for (item of ${items}(); track ${track}) {
      <button type="button" [attr.aria-label]="${pick} | text" [attr.aria-current]="$index === index() || null" (click)="show($index)">
        <ds-image class="picture" [src]="item.picture" alt="" />
      </button>
    }
  </div>`;
  const around =
    picker === 'neighbours'
      ? `@if (${items}()[index() - 1]; as item) {
      <div class="before" aria-hidden="true">${inside}</div>
    }
    @if (${items}()[index() + 1]; as item) {
      <div class="after" aria-hidden="true">${inside}</div>
    }`
      : '';
  const isDeciding = picker === 'decide';
  return {
    doc,
    template: `<div class="frame" role="group" [attr.aria-label]="${label} | text">
  <div class="stage">
    @for (item of [current()]; track item) {
      <div class="shown" aria-live="polite">${showing}</div>
    }
    ${around}
  </div>
  ${controls ?? picks}
</div>`,
    styles: `${styles}
.steps { display: flex; justify-content: center; gap: calc(var(--space) * 3); margin-block-start: calc(var(--space) * 4); }${
      controls
        ? ''
        : `
.picks { display: flex; gap: calc(var(--space) * 2); margin-block-start: calc(var(--space) * 3); overflow-x: auto; }
.picks button { flex: none; inline-size: 4rem; padding: 0; border: 2px solid transparent; border-radius: var(--radius); background: var(--color-border); cursor: pointer; }
.picks [aria-current] { border-color: var(--color-primary); }
.picks .picture { block-size: auto; aspect-ratio: 1; }`
    }`,
    members: `  protected readonly index = signal(0);
  protected readonly current = computed(() => {
    const items = this.${items}();
    return items[Math.min(this.index(), items.length - 1)];
  });${
    isDeciding
      ? `
  protected readonly kept = signal<readonly unknown[]>([]);

  protected decide(isKept: boolean): void {
    if (isKept) this.kept.update((kept) => [...new Set([...kept, this.current()])]);
    this.index.update((index) => (index + 1) % this.${items}().length);
  }`
      : `

  protected show(index: number): void {
    this.index.set(index);
  }`
  }`,
  };
}

/**
 * How one thing somebody wrote is drawn, from the properties it has.
 *
 * @param has.title, text, picture, link, meta, extra: expressions or templates
 */
export function cellOf({
  title,
  text,
  picture,
  link,
  meta,
  extra = '',
  level = 3,
}) {
  return (kind) => {
    const image = picture
      ? `<ds-image class="picture" [src]="${picture}" [alt]="${kind === 'picture' && title ? `${title} | text` : "''"}" />`
      : '';
    const name = title
      ? link
        ? `<h${level}><a [coreMarketLink]="${link}">{{ ${title} | text }}</a></h${level}>`
        : `<h${level}>{{ ${title} | text }}</h${level}>`
      : '';
    if (kind === 'picture' && picture) {
      return `<article class="item">${link ? `<a [coreMarketLink]="${link}">${image}</a>` : image}</article>`;
    }
    const isShort = kind === 'mini';
    return `<article class="item">
  ${kind === 'text' ? '' : image}
  <div class="words">
    ${name}
    ${text && !isShort ? `<p class="text">{{ ${text} | text }}</p>` : ''}
    ${meta && !isShort ? `<p class="meta">${meta}</p>` : ''}
    ${isShort ? '' : extra}
  </div>
</article>`;
  };
}
