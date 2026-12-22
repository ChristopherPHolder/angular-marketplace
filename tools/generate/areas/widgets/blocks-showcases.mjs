/** `blocks/showcases`: brands, looks, sellers and videos of a market. */
import { fullRows } from '../grids.mjs';
import {
  block,
  image,
  join,
  linked,
  load,
  pathTo,
  swiper,
  words,
  written,
} from '../families/block.mjs';
import { items, number, text } from '../options.mjs';

const FIRST = 'listingMother.list(1)[0].title';

const brandWall = block((at, { heading }) => {
  const mark = `@if (one.picture) {
      <img [src]="one.picture" [alt]="one.brand" loading="lazy" />
    } @else {
      <span class="name" [attr.data-look]="$index % 4">{{ one.brand }}</span>
    }`;
  const MARK = `img { max-inline-size: 9rem; max-block-size: 2.5rem; object-fit: contain; }
.name { font: 700 1.5rem / 1 var(--font-heading); letter-spacing: -0.03em; }
[data-look='1'] { font: 400 0.9375rem / 1.2 var(--font-body); letter-spacing: 0.2em; text-transform: uppercase; }
[data-look='2'] { font-style: italic; font-weight: 500; }
[data-look='3'] { padding: s(1.5) s(3); border: 2px solid currentcolor; font-size: 1.125rem; letter-spacing: 0.02em; }`;
  return {
    ...written(at),
    doc: 'The brands or partners of a market. A name without a picture is set in type.',
    options: [
      ...words({ title: 'Names you know' }),
      items(
        'brands',
        'Brands',
        'Brand',
        { brand: 'text', text: 'text?', picture: 'text?', link: 'text?' },
        [
          'Oskelund',
          'Velmora',
          'Fennwick',
          'Lumenary',
          'Tarnwick',
          'Quillstone',
          'Briarlow',
          'Pellworth',
        ].map((brand) => [
          brand,
          '',
          '',
          `search/results?q=${encodeURIComponent(brand)}`,
        ]),
        {
          about:
            'A brand or partner, and what to say about it. `picture` is the address of its logo, `link` where it leads.',
        },
      ),
    ],
    skeleton: 'row',
    proof: "'Oskelund'",
    tests: [
      `  it('shows the picture of a brand that has one', async () => {
    mount${at.name}({ options: { brands: [{ brand: 'Alder & Sons', picture: 'data:,' }] } });

    expect(await screen.findByAltText('Alder & Sons')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('leads to what there is of a brand, or nowhere without an address', async () => {
    mount${at.name}({ options: { brands: [{ brand: 'Velmora', link: 'search/results?q=Velmora' }, { brand: 'Tarnwick' }] } });

    expect(await screen.findByRole('link', { name: 'Velmora' })).toHaveProperty('search', '?q=Velmora');
    expect(screen.queryByRole('link', { name: 'Tarnwick' })).toBeNull();
  });`,
    ],
    designs: {
      logos: {
        doc: 'A quiet board with a name in each field.',
        template: `${heading(' centred')}
<ul class="items">
  @for (one of options().brands; track one.brand) {
    <li>
      @if (one.link) {
        <a [coreMarketLink]="one.link">${mark}</a>
      } @else {
        ${mark}
      }
    </li>
  }
</ul>`,
        styles: `blocks-block-heading { margin-block-end: s(5); color: var(--color-text); }
.items { display: grid; gap: 1px; margin: 0; padding: 1px; background: var(--color-border); list-style: none; }
${fullRows(true)}
li { display: grid; place-items: center; min-block-size: 7rem; overflow: hidden; background: var(--color-surface); color: var(--color-text); }
li > a { display: grid; place-items: center; block-size: 100%; inline-size: 100%; color: inherit; text-decoration: none; }
li > a, li > .name { text-align: center; }
${MARK}
@media (hover: hover) { li > a:hover { background: color-mix(in srgb, var(--color-primary) 8%, transparent); } }
a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: -3px; }`,
      },
      cards: {
        doc: 'A colored card for each, with a large first letter and room for a sentence.',
        template: `${heading()}
<ul class="items">
  @for (one of options().brands; track one.brand) {
    <li [attr.data-tone]="$index % 4">
      @if (one.picture) {
        <img [src]="one.picture" alt="" loading="lazy" />
      } @else {
        <span class="letter" aria-hidden="true">{{ one.brand.charAt(0) }}</span>
      }
      <h3>
        @if (one.link) {
          <a [coreMarketLink]="one.link">{{ one.brand }}</a>
        } @else {
          {{ one.brand }}
        }
      </h3>
      @if (one.text) {
        <p>{{ one.text | text }}</p>
      }
    </li>
  }
</ul>`,
        styles: `blocks-block-heading { margin-block-end: s(5); color: var(--color-text); }
.items { display: grid; gap: s(3); margin: 0; padding: 0; list-style: none; }
${fullRows(true)}
li { --tone: 8%; position: relative; display: grid; align-content: end; gap: s(1); min-block-size: 11rem; overflow: hidden; padding: s(4); border-radius: calc(var(--radius) * 1.5); background: color-mix(in srgb, var(--color-primary) var(--tone), var(--color-surface)); color: var(--color-text); }
[data-tone='1'] { --tone: 16%; }
[data-tone='2'] { --tone: 24%; }
[data-tone='3'] { --tone: 12%; }
.letter { position: absolute; inset: -0.12em 0.05em auto auto; color: var(--color-primary); font: 800 9rem / 1 var(--font-heading); opacity: 0.35; }
img { position: absolute; inset: s(4) auto auto s(4); max-inline-size: 7rem; max-block-size: 2.5rem; object-fit: contain; }
h3 { position: relative; margin: 0; font: 600 1.1875rem / 1.2 var(--font-heading); }
p { position: relative; margin: 0; font: 400 0.9375rem / 1.4 var(--font-body); }
a { color: inherit; text-decoration: none; }
a::after { position: absolute; inset: s(-40) s(-4) s(-4); content: ''; }
@media (hover: hover) { li:hover a { text-decoration: underline; text-underline-offset: 0.15em; } }
li:has(a:focus-visible) { outline: 2px solid var(--color-focus); outline-offset: 2px; }
a:focus-visible { outline: 0; }`,
      },
    },
  };
});

const lookbook = block((at, { heading, to }) => {
  const loaded = load(at, {
    listing: {
      request:
        "{ filters: { status: 'live' }, sort: '-publishedAt', pageSize: 5 }",
      empty: 'Nothing for sale right now',
      with: "status: 'live', publishedAt: '2026-03-01T09:00:00Z'",
      count: 5,
    },
  });
  return {
    ...loaded,
    doc: 'Things for sale the way they look together, not one by one.',
    options: [
      ...words({
        title: 'Looks good together',
        text: '',
        label: 'See all of it',
        link: 'search/results',
      }),
      text('picture', 'Address of a picture with several things on it', ''),
      text('shows', 'What one sees on the picture', ''),
      items(
        'spots',
        'What is on the picture, and where',
        'Spot',
        { listing: 'text', left: 'number', top: 'number' },
        [],
        {
          about:
            'A listing by its id, and where it is on the picture, in percent from the left and from the top.',
        },
      ),
    ],
    inputs: [
      { name: 'listings', type: 'readonly Listing[]', value: 'shown()' },
    ],
    members: `  private readonly chosen = this.store.chosenListings(() => this.options.spots.map(({ listing }) => listing));
  /** What is on the picture of the market. Without one, the newest. */
  protected readonly shown = computed(() => {
    const chosen = this.chosen.hasValue() ? this.chosen.value() : [];
    return chosen.length || !this.listings.hasValue() ? chosen : this.listings.value().items;
  });`,
    proof: FIRST,
    tests: [
      `  it('says what stands where on the picture of a market', async () => {
    mount${at.name}({ options: { picture: '/room.webp', shows: 'A room', spots: [{ listing: 'demo:2', left: 30, top: 60 }] } });
    const [, second] = listingMother.list(2);

    await userEvent.click(await screen.findByRole('button', { name: second.title }));

    expect(await screen.findByRole('link', { name: new RegExp(second.title) })).toHaveProperty('pathname', '/wheels/${pathTo(at, 'listing')}/demo:2');
    expect(screen.getByRole('img', { name: 'A room' })).toBeInstanceOf(HTMLElement);
  });`,
    ],
    designs: {
      hotspots: {
        doc: 'One scene with points on it. Each says what it is and what it costs.',
        template: `<div class="head">
  ${heading()}
  @if (options().label && options().link) {
    <a dsLink [coreMarketLink]="options().link">{{ options().label | text }}</a>
  }
</div>
<div class="scene">
  @for (panel of panels(); track $index) {
    <div class="panel">
      <core-media-image ratio="auto" [picture]="panel.picture" [sizes]="{ phone: '100vw', desktop: panels().length > 1 ? '33vw' : '100vw' }" />
      @for (spot of panel.spots; track spot.listing.id) {
        <ds-popover class="spot" [style.inset-inline-start.%]="spot.left" [style.inset-block-start.%]="spot.top" [label]="spot.listing | listingTitle" side="above" alignment="center">
          <button dsPopoverTrigger type="button" [attr.aria-label]="spot.listing | listingTitle"><ds-icon name="plus" /></button>
          <a class="card" ${to('listing', 'spot.listing')}><b>{{ spot.listing | listingTitle }}</b> <span>{{ spot.listing.price | money }}</span> <ds-icon name="arrow-right" /></a>
        </ds-popover>
      }
    </div>
  }
</div>`,
        styles: `.head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: s(2) s(4); margin-block-end: s(4); color: var(--color-text); }
.head a { font: 600 1rem var(--font-body); }
.scene { display: grid; grid-template-columns: 1.3fr 1fr; gap: s(1); overflow: hidden; border-radius: calc(var(--radius) * 1.5); }
.panel { position: relative; min-block-size: clamp(13rem, 44cqi, 34rem); background: var(--color-border); }
.panel:only-child { grid-column: 1 / -1; min-block-size: 0; aspect-ratio: 4 / 3; }
.panel:nth-child(3):last-child { grid-column: 1 / -1; min-block-size: 13rem; }
core-media-image { position: absolute; inset: 0; }
.spot { position: absolute; translate: -50% -50%; }
.spot:dir(rtl) { translate: 50% -50%; }
button { position: relative; display: grid; place-items: center; inline-size: 44px; block-size: 44px; padding: 0; border: 6px solid color-mix(in srgb, var(--color-surface) 55%, transparent); border-radius: 50%; background: var(--color-surface); background-clip: padding-box; color: var(--color-text); cursor: pointer; transition: rotate var(--motion), scale var(--motion); }
button[aria-expanded='true'] { rotate: 45deg; }
@media (hover: hover) { button:hover { scale: 1.1; } }
button:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 0; }
.card { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0 s(4); color: var(--color-text); font: 400 0.9375rem / 1.4 var(--font-body); text-decoration: none; }
.card ds-icon { grid-area: 1 / 2 / 3 / 3; }
.card:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 3px; }
@wide {
  .scene { grid-template-columns: 1.5fr 1fr 1fr; }
  .panel:nth-child(3):last-child { grid-column: auto; }
  .panel:only-child { aspect-ratio: 16 / 9; }
}`,
        members: `  /** The scene of the market, or else one made of its newest pictures. */
  protected readonly panels = computed(() => {
    const { picture, shows, spots } = this.options();
    if (picture) {
      return [
        {
          picture: { src: picture, alt: shows, width: 1600, height: 900 },
          spots: this.listings().flatMap((listing) =>
            spots.filter((spot) => spot.listing === listing.id).map(({ left, top }) => ({ listing, left, top })),
          ),
        },
      ];
    }
    return this.listings()
      .filter(({ pictures }) => pictures.length)
      .slice(0, 3)
      .map((listing) => ({ picture: listing.pictures[0], spots: [{ listing, left: 50, top: 74 }] }));
  });`,
      },
      collage: {
        doc: 'Pictures laid over each other like cuttings on a table, with the words between them.',
        template: `<div class="table">
  <div class="words">
    ${heading()}
    @if (options().label && options().link) {
      <a dsButton [coreMarketLink]="options().link">{{ options().label | text }}</a>
    }
  </div>
  @for (one of listings().slice(0, 4); track one.id) {
    <a class="cutting" ${to('listing', 'one')}>
      ${image('one.pictures[0]', '60vw', '30vw', ' ratio="var(--shape)"')}
      <span class="note"><b>{{ one | listingTitle }}</b> {{ one.price | money }}</span>
    </a>
  }
</div>`,
        styles: `.table { display: grid; grid-template-columns: repeat(6, 1fr); gap: s(3); padding: s(6) s(4); background: color-mix(in srgb, var(--color-primary) 7%, var(--color-surface)); color: var(--color-text); }
.words { grid-column: 1 / -1; display: grid; justify-items: start; gap: s(5); padding-block-end: s(2); --heading-size: clamp(2.25rem, 1rem + 6cqi, 5rem); }
.cutting { --shape: 1; position: relative; display: block; color: inherit; text-decoration: none; transition: rotate var(--motion), translate var(--motion); }
.cutting core-media-image { overflow: hidden; border: s(1.5) solid var(--color-background); background: var(--color-border); box-shadow: var(--shadow); }
.note { display: block; padding: s(2) s(1); font: 400 0.875rem / 1.35 var(--font-body); }
.cutting:nth-child(2) { grid-column: 1 / 5; rotate: -2deg; }
.cutting:nth-child(2) .note { max-inline-size: 45%; }
.cutting:nth-child(3) { grid-column: 3 / 7; margin-block-start: s(-6); rotate: 1.5deg; }
.cutting:nth-child(4) { grid-column: 1 / 4; rotate: 1deg; }
.cutting:nth-child(5) { grid-column: 4 / 7; margin-block-start: s(6); rotate: -2.5deg; }
@media (hover: hover) { .cutting:hover { z-index: 1; rotate: 0deg; } }
.cutting:focus-visible { z-index: 1; outline: 2px solid var(--color-focus); outline-offset: 3px; }
@wide {
  .table { grid-template-columns: repeat(12, 1fr); align-items: start; padding: s(12) s(10); }
  .words { grid-area: 1 / 1 / 2 / 7; align-self: center; padding: 0; }
  .cutting:nth-child(2) { --shape: 4 / 3; grid-area: 1 / 7 / 2 / 13; }
  .cutting:nth-child(2) .note { max-inline-size: 30%; }
  .cutting:nth-child(3) { --shape: 4 / 5; grid-area: 2 / 1 / 3 / 5; margin-block-start: s(-6); }
  .cutting:nth-child(4) { grid-area: 2 / 5 / 3 / 9; margin-block-start: s(6); }
  .cutting:nth-child(5) { --shape: 4 / 5; grid-area: 2 / 9 / 3 / 13; margin-block-start: s(-14); }
}`,
      },
    },
  };
});

const sellerGrid = block((at, { heading }) => ({
  ...load(at, {
    seller: {
      request:
        "{ filters: { status: 'active' }, sort: '-rating', pageSize: this.options.count }",
      empty: 'There are no sellers yet',
      with: "status: 'active'",
    },
  }),
  doc: 'The people and shops behind what is for sale, the best rated first.',
  options: [
    ...words({ title: 'Who sells here' }),
    number('count', 'How many', 6, 2, 12),
    text('link', 'Where all of them are', 'listing/sellers/seller-directory'),
  ],
  skeleton: 'grid',
  proof: 'sellerMother.list(1)[0].name',
  tests: [],
  designs: {
    'one design': {
      template: `<div class="top">
  ${heading()}
  @if (options().link) {
    <a dsLink [coreMarketLink]="options().link">[[See all]]</a>
  }
</div>
<ul class="items">
  @for (one of sellers(); track one.id) {
    <li><entity-seller-card [seller]="one" [link]="'${pathTo(at, 'seller')}/' + one.id" /></li>
  }
</ul>`,
      styles: `.top { display: flex; align-items: end; justify-content: space-between; gap: s(4); margin-block-end: s(4); color: var(--color-text); }
.top a { flex: none; font: 600 1rem var(--font-body); }
.items { display: grid; gap: s(4); margin: 0; padding: 0; list-style: none; }
li { display: grid; }
${fullRows(false)}`,
    },
  },
}));

const videoReel = block((at, { heading, to }) => {
  const loaded = load(at, {
    listing: {
      request:
        "{ filters: { status: 'live' }, sort: '-publishedAt', pageSize: 48 }",
      empty: 'There are no videos yet',
      with: "status: 'live', publishedAt: '2026-03-01T09:00:00Z', videoAddress: '/demo/tour.mp4'",
    },
  });
  const video = (ratio) =>
    `<ds-video cover ratio="${ratio}" [src]="one.videoAddress ?? ''" [poster]="one.pictures[0]?.src" [label]="one | listingTitle" [playLabel]="'Play' | text"`;
  return {
    ...loaded,
    doc: 'Short videos of things for sale.',
    options: [
      ...words({ title: 'See it move' }),
      number('count', 'How many', 8, 2, 16),
    ],
    resources: loaded.resources.map((one) => ({
      ...one,
      isEmpty: '!filmed().length',
    })),
    inputs: [
      { name: 'listings', type: 'readonly Listing[]', value: 'filmed()' },
    ],
    members: join(`  /** The newest ones that have a video. */
  protected readonly filmed = computed(() =>
    (this.listings.hasValue() ? this.listings.value().items : []).filter(({ videoAddress }) => videoAddress).slice(0, this.options.count),
  );`),
    proof: FIRST,
    tests: [
      `  it('leaves out what has no video', async () => {
    const [first, second] = listingMother.list(2, { status: 'live', videoAddress: undefined });
    mount${at.name}({ seed: { listings: [first, { ...second, videoAddress: '/demo/tour.mp4' }] } });

    expect(await screen.findByText(second.title)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(first.title)).toBeNull();
  });`,
    ],
    designs: {
      vertical: {
        doc: 'One video as tall as a phone. The next one snaps into its place from below.',
        template: `<div class="reel">
  ${heading()}
  <ul tabindex="0" [attr.aria-label]="options().title | text">
    @for (one of listings(); track one.id) {
      <li>
        ${video('auto')} [pauseLabel]="'Pause' | text" ambient />
        <a ${to('listing', 'one')}><b>{{ one | listingTitle }}</b> {{ one.price | money }} <ds-icon name="arrow-right" /></a>
      </li>
    }
  </ul>
</div>`,
        styles: `.reel { display: grid; gap: s(5); color: var(--color-text); --heading-size: clamp(1.5rem, 1rem + 4cqi, 4rem); }
ul { box-sizing: border-box; inline-size: min(100%, 22rem); aspect-ratio: 9 / 16; margin: 0 auto; padding: 0; overflow-y: auto; border: s(2) solid var(--color-text); border-radius: 2rem; background: var(--color-text); list-style: none; scroll-snap-type: y mandatory; scrollbar-width: none; }
ul:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 3px; }
li { position: relative; block-size: 100%; overflow: hidden; border-radius: 1.5rem; scroll-snap-align: start; scroll-snap-stop: always; }
ds-video { block-size: 100%; border-radius: inherit; }
a { position: absolute; inset: auto s(16) s(3) s(3); padding: s(2.5) s(4); border-radius: 1rem; background: var(--color-surface); color: var(--color-text); font: 400 0.9375rem / 1.35 var(--font-body); text-decoration: none; }
a ds-icon { display: inline-block; vertical-align: middle; }
b { display: block; }
${linked()}
@wide { .reel { grid-template-columns: minmax(0, 24rem) auto; align-items: center; justify-content: center; gap: s(16); padding: s(8) s(12); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 10%, var(--color-surface)); } ul { inline-size: 20rem; } }`,
      },
      horizontal: {
        doc: 'A cinema: one wide video to play, and the others in a row below it.',
        template: `@let shown = listings()[chosen()] ?? listings()[0];
<div class="cinema">
  ${heading()}
  @for (one of [shown]; track one.id) {
    ${video('16 / 9')} />
    <a class="about" ${to('listing', 'one')}><b>{{ one | listingTitle }}</b> {{ one.price | money }} <ds-icon name="arrow-right" /></a>
  }
  ${swiper({
    label: 'options().title',
    items: 2.6,
    wide: 6.4,
    gap: 'calc(var(--space) * 2)',
    more: ' [dots]="false" [arrows]="false"',
    inside: `@for (one of listings(); track one.id) {
      <ds-swiper-slide>
        <button type="button" [attr.aria-pressed]="one === shown" [attr.aria-label]="one | listingTitle" (click)="chosen.set($index)">${image('one.pictures[0]', '40vw', '12rem')}<ds-icon name="play" /></button>
      </ds-swiper-slide>
    }`,
  })}
</div>`,
        styles: `.cinema { display: grid; grid-template-columns: minmax(0, 1fr); gap: s(4); padding: clamp(calc(var(--space) * 4), 4cqi, calc(var(--space) * 10)); border-radius: var(--radius); background: var(--color-text); color: var(--color-background); }
.about { justify-self: start; display: inline-flex; flex-wrap: wrap; align-items: center; gap: s(2); min-block-size: 44px; color: inherit; font: 400 1.125rem var(--font-body); }
button { position: relative; display: grid; place-items: center; inline-size: 100%; aspect-ratio: 16 / 9; padding: 0; overflow: hidden; border: 3px solid transparent; border-radius: var(--radius); background: var(--color-border); color: var(--color-text); cursor: pointer; }
button[aria-pressed='true'] { border-color: var(--color-primary); }
button core-media-image { position: absolute; inset: 0; }
button ds-icon { position: relative; padding: s(1.5); border-radius: 50%; background: var(--color-surface); }
a:focus-visible { outline: 2px solid currentcolor; outline-offset: 3px; }
button:focus-visible { outline: 3px solid var(--color-focus); outline-offset: -3px; }`,
        members: '  protected readonly chosen = signal(0);',
      },
    },
  };
});

export const SHOWCASES = {
  'brand-wall': brandWall,
  lookbook,
  'seller-grid': sellerGrid,
  'video-reel': videoReel,
};
