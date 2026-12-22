/** `blocks/listings`: things for sale, in a row or a grid. */
import { fullRows } from '../grids.mjs';
import {
  ROUND,
  block,
  image,
  linked,
  load,
  pathTo,
  round,
  shaded,
  swiper,
  words,
} from '../families/block.mjs';
import { choice, number, text } from '../options.mjs';

const FIRST = 'listingMother.list(1)[0].title';
const SORT = `/** What each choice of a market means for the list. */
const SORT = { newest: '-publishedAt', 'most-wanted': '-favorites', cheapest: 'price' };`;

/** What a row and a grid share: which listings, how many, and the way to the rest. */
const listings = (at, { count, title, tests = [] }) => ({
  ...load(at, {
    listing: {
      request:
        "{ filters: { status: 'live', ...(this.options.category && { categoryId: this.options.category }) }, sort: SORT[this.options.show], pageSize: this.options.count }",
      empty: 'Nothing for sale right now',
      with: "status: 'live', favorites: 9, publishedAt: '2026-03-01T09:00:00Z'",
      count: 5,
    },
  }),
  before: SORT,
  options: [
    ...words({ title }),
    choice('show', 'What to show', 'most-wanted', [
      'newest',
      'most-wanted',
      'cheapest',
    ]),
    text('category', 'Id of a category, or empty for all of them', ''),
    number('count', 'How many', ...count),
    text('link', 'Where all of them are', 'search/results'),
  ],
  skeleton: 'grid',
  proof: FIRST,
  tests: [
    `  it('leads to each of them', async () => {
    mount${at.name}();

    expect((await screen.findAllByRole('link', { name: new RegExp(${FIRST}) }))[0]).toHaveProperty('pathname', '/wheels/${pathTo(at, 'listing')}/demo:1');
  });`,
    ...tests,
  ],
});

const linkOf = (at) => `[link]="'${pathTo(at, 'listing')}/' + one.id"`;
const NAME = `<b>{{ one | listingTitle }}</b> <span>{{ one.price | money }}</span>`;
/** The heading, and the way to all of them at its end. */
const top = (heading) => `<div class="top">
  ${heading()}
  @if (options().link) {
    <a dsLink [coreMarketLink]="options().link">[[See all]]</a>
  }
</div>`;
const TOP = `.top { display: flex; align-items: end; justify-content: space-between; gap: s(4); margin-block-end: s(4); color: var(--color-text); }
.top a { flex: none; font: 600 1rem var(--font-body); }`;

const listingCarousel = block((at, { heading, to }) => ({
  ...listings(at, {
    title: 'What people save most',
    count: [12, 4, 24],
    tests: [
      `  it('brings the next one to the front', async () => {
    mount${at.name}({ design: 'coverflow' });
    const [first, second] = listingMother.list(2);
    const isInFront = (name: string) => !screen.getByText(name).closest('[inert]');
    await screen.findByText(first.title);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(() => isInFront(second.title)).toBe(true);
    expect(isInFront(first.title)).toBe(false);
  });`,
    ],
  }),
  doc: 'Things for sale in a row: what is new, what people save most or what costs least.',
  designs: {
    peek: {
      doc: 'Cards in a row, and a part of the next one, so everybody sees there is more.',
      template: `${top(heading)}
${swiper({
  label: 'options().title',
  items: 1.6,
  wide: 4.3,
  more: ' [dots]="false"',
  inside: `@for (one of listings(); track one.id) {
    <ds-swiper-slide><entity-listing-minimal-card [listing]="one" ${linkOf(at)} /></ds-swiper-slide>
  }`,
})}`,
      styles: TOP,
    },
    coverflow: {
      doc: 'Covers in a half circle: one faces you, the others turn away.',
      template: `<div class="head">${heading(' centred')}</div>
<div class="stage" coreTurns #turns="turns" [count]="listings().length" coreSwipeArea role="region" [attr.aria-label]="options().title | text" (swipeLeft)="turns.next()" (swipeRight)="turns.previous()">
  <ul>
    @for (one of listings(); track one.id) {
      @let far = away($index, turns.at());
      <li [class.on]="far === 0" [class.away]="far > 3 || far < -3" [style.--far]="far" [style.--side]="far > 0 ? 1 : far < 0 ? -1 : 0" [style.z-index]="far > 0 ? 50 - far : 50 + far">
        <a ${to('listing', 'one')} [attr.inert]="far === 0 ? null : ''">
          ${image('one.pictures[0]', '60vw', '22rem', ' ratio="1"')}
          <span class="words">${NAME}</span>
        </a>
        @if (far) {
          <button type="button" class="turn" tabindex="-1" [attr.aria-label]="one | listingTitle" (click)="turns.at.set($index)"></button>
        }
      </li>
    }
  </ul>
  <div class="buttons">
    ${round('chevron-left', 'Previous', 'turns.previous()')}
    ${round('chevron-right', 'Next', 'turns.next()')}
  </div>
</div>`,
      styles: `.head { color: var(--color-text); }
.stage { overflow: hidden; color: var(--color-text); }
ul { --size: min(58cqi, 22rem); position: relative; block-size: calc(var(--size) + s(37)); margin: 0; padding: 0; list-style: none; perspective: 60rem; }
li { --way: 1; position: absolute; inset: s(10) auto auto calc(50% - var(--size) / 2); inline-size: var(--size); transform: translateX(calc(var(--way) * (var(--side) * var(--size) * 0.42 + var(--far) * var(--size) * 0.26))) translateZ(calc(var(--side) * var(--side) * -8rem)) rotateY(calc(var(--way) * var(--side) * -52deg)); transition: transform calc(var(--motion) * 2.5), opacity calc(var(--motion) * 2.5), visibility calc(var(--motion) * 2.5); }
li:dir(rtl) { --way: -1; }
.turn { position: absolute; inset: 0; border: 0; background: transparent; cursor: pointer; }
.away { visibility: hidden; opacity: 0; }
a { display: block; color: inherit; text-decoration: none; }
core-media-image { overflow: hidden; border-radius: var(--radius); background: var(--color-border); box-shadow: var(--shadow); }
.words { display: grid; justify-items: center; gap: s(1); padding-block-start: s(5); font: 400 1rem var(--font-body); text-align: center; opacity: 0; transition: opacity var(--motion); }
.on .words { opacity: 1; }
b { display: -webkit-box; overflow: hidden; font: 600 1.25rem / 1.2 var(--font-heading); -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.buttons { display: flex; justify-content: center; gap: s(2); }
${linked()}
${ROUND}`,
      members: `  /** How many places from the front, the short way round. */
  protected away(index: number, at: number): number {
    const count = this.listings().length;
    const half = Math.floor(count / 2);
    return ((index - at + count + half) % count) - half;
  }`,
    },
    'full bleed': {
      doc: 'Tall pictures without a gap between them, like a wall one walks along.',
      template: `<div class="wall">
  <div class="first">
    ${heading()}
    @if (options().link) {
      <a class="all" [coreMarketLink]="options().link">[[See all]] <ds-icon name="arrow-right" /></a>
    }
  </div>
  ${swiper({
    label: 'options().title',
    items: 1.25,
    wide: 3.2,
    gap: '0px',
    more: ' [dots]="false"',
    inside: `@for (one of listings(); track one.id) {
      <ds-swiper-slide>
        <a class="tall" ${to('listing', 'one')}>
          ${image('one.pictures[0]', '80vw', '26rem')}
          <span class="words">${NAME}</span>
        </a>
      </ds-swiper-slide>
    }`,
  })}
</div>`,
      styles: `.wall { display: grid; background: var(--color-text); }
.first { display: grid; align-content: space-between; gap: s(6); padding: s(8) s(6); background: var(--color-primary); color: var(--color-on-primary); --heading-size: clamp(2rem, 1rem + 4cqi, 3.5rem); }
.all { display: inline-flex; align-items: center; gap: s(2); justify-self: start; min-block-size: 44px; color: inherit; font: 600 1rem var(--font-body); }
ds-swiper { min-inline-size: 0; --radius: 0px; }
.tall { position: relative; display: grid; align-items: end; block-size: clamp(22rem, 48cqi, 34rem); overflow: hidden; color: var(--color-background); text-decoration: none; }
core-media-image { position: absolute; inset: 0; transition: scale calc(var(--motion) * 3); }
.words { position: relative; display: grid; gap: s(1); padding: 0 s(5) s(5); ${shaded('s(16)')} font: 400 1rem var(--font-body); }
b { font: 600 1.375rem / 1.2 var(--font-heading); }
@media (hover: hover) { .tall:hover core-media-image { scale: 1.05; } }
a:focus-visible { outline: 3px solid var(--color-focus); outline-offset: -3px; }
@wide { .wall { grid-template-columns: minmax(15rem, 24cqi) 1fr; } }`,
    },
  },
}));

const listingGrid = block((at, { heading, to }) => ({
  ...listings(at, { title: 'Worth a look', count: [8, 3, 24] }),
  doc: 'Things for sale in a grid: what is new, what people save most or what costs least.',
  designs: {
    even: {
      doc: 'Cards of one size, in rows that are full.',
      template: `${top(heading)}
<ul class="items">
  @for (one of listings(); track one.id) {
    <li><entity-listing-minimal-card [listing]="one" ${linkOf(at)} /></li>
  }
</ul>`,
      styles: `${TOP}
.items { display: grid; gap: s(6) s(3); margin: 0; padding: 0; list-style: none; }
${fullRows(true)}`,
    },
    masonry: {
      doc: 'Pictures of different heights, packed like bricks, with the name on them.',
      template: `${top(heading)}
<ds-masonry [label]="options().title | text" columnWidth="min(42cqi, 15rem)">
  @for (one of listings(); track one.id) {
    <ds-masonry-item>
      <a class="brick" ${to('listing', 'one')} [style.aspect-ratio]="RATIOS[$index % RATIOS.length]">
        ${image('one.pictures[0]', '50vw', '18rem')}
        <span class="words">${NAME}</span>
      </a>
    </ds-masonry-item>
  }
</ds-masonry>`,
      styles: `${TOP}
.brick { position: relative; display: grid; align-items: end; overflow: hidden; border-radius: calc(var(--radius) * 1.5); background: var(--color-border); color: var(--color-background); text-decoration: none; }
core-media-image { position: absolute; inset: 0; transition: scale calc(var(--motion) * 2); }
.words { position: relative; display: grid; gap: s(0.5); padding: 0 s(3) s(3); ${shaded('s(10)')} font: 400 0.9375rem var(--font-body); }
b { font: 600 1rem / 1.25 var(--font-heading); }
@media (hover: hover) { .brick:hover core-media-image { scale: 1.05; } }
${linked()}`,
      before: `/** Cut to a few heights, because most pictures of a market have the same one. */
const RATIOS = ['4 / 5', '1', '3 / 4', '5 / 4', '2 / 3'];`,
      members: '  protected readonly RATIOS = RATIOS;',
    },
    'featured first': {
      doc: 'The first one large, with the others around it. The last row is always full.',
      template: `${top(heading)}
<ul>
  @for (one of listings(); track one.id) {
    <li>
      @if ($first) {
        <a class="large" ${to('listing', 'one')}>
          ${image('one.pictures[0]', '100vw', '50vw')}
          <span class="words">${NAME}</span>
        </a>
      } @else {
        <entity-listing-minimal-card [listing]="one" ${linkOf(at)} />
      }
    </li>
  }
</ul>`,
      styles: `${TOP}
ul { display: grid; grid-template-columns: 1fr 1fr; gap: s(6) s(3); margin: 0; padding: 0; list-style: none; }
li:first-child { grid-column: 1 / -1; }
@narrow { li:nth-child(2n + 4):last-child { display: none; } }
.large { position: relative; display: grid; align-items: end; block-size: 100%; min-block-size: 20rem; overflow: hidden; border-radius: calc(var(--radius) * 1.5); background: var(--color-border); color: var(--color-background); text-decoration: none; }
core-media-image { position: absolute; inset: 0; transition: scale calc(var(--motion) * 2); }
.words { position: relative; display: grid; gap: s(1); padding: 0 s(5) s(5); ${shaded('s(16)')} font: 400 1.125rem var(--font-body); }
b { font: 700 clamp(1.5rem, 1rem + 2cqi, 2.5rem) / 1.1 var(--font-heading); text-wrap: balance; }
@media (hover: hover) { .large:hover core-media-image { scale: 1.03; } }
${linked('.large')}
@wide {
  ul { grid-template-columns: repeat(12, 1fr); gap: s(6) s(5); }
  li { grid-column: span 3; }
  li:first-child { grid-area: 1 / 1 / 3 / 7; }
  li:nth-child(4n + 6):nth-last-child(3), li:nth-child(4n + 6):nth-last-child(3) ~ li { grid-column: span 4; }
  li:nth-child(4n + 6):nth-last-child(-n + 2), li:nth-child(4n + 6):nth-last-child(2) ~ li { display: none; }
}`,
    },
  },
}));

export const LISTINGS = {
  'listing-carousel': listingCarousel,
  'listing-grid': listingGrid,
};
