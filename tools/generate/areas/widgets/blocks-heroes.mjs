/** `blocks/heroes`: what a page opens with. */
import {
  ROUND,
  SHADE,
  block,
  image,
  join,
  linked,
  load,
  onMap,
  pathTo,
  pictured,
  shaded,
  turning,
  words,
} from '../families/block.mjs';
import { plain } from '../code.mjs';
import { items, number, text } from '../options.mjs';

const SPACE = 'clamp(calc(var(--space) * 5), 5cqi, calc(var(--space) * 14))';
const BIG = '--heading-size: clamp(2.25rem, 1.25rem + 5cqi, 5rem);';
/** As tall as the page wants its hero, or as it is best on its own. */
const tall = (best) => `max(var(--hero-height, 0px), ${best})`;
const FRAME = `position: relative; overflow: hidden; border-radius: var(--radius); background: var(--color-text); color: var(--color-background);`;

const searchHero = block((at, { heading, to }) => {
  const loaded = load(at, {
    listing: {
      optional: true,
      request:
        "{ filters: { status: 'live' }, sort: '-publishedAt', pageSize: 12 }",
      with: "status: 'live'",
    },
  });
  const search =
    '<blocks-block-search [placeholder]="options().placeholder" />';
  return {
    ...loaded,
    mount: { ...loaded.mount, providers: ['provideApiClientFake()'] },
    doc: 'A question, and a field to answer it.',
    options: [
      ...words({
        title: 'Find your next favourite',
        text: 'Everything people here have for sale, in one place.',
      }),
      text(
        'placeholder',
        'What the field says while it is empty',
        'What are you looking for?',
      ),
    ],
    proof: { by: 'Role', text: "'search'" },
    tests: [],
    designs: {
      centred: {
        doc: 'The question in the middle, with new things peeking in from the sides.',
        template: `<div class="hero">
  <ul aria-hidden="true">
    @for (listing of listings().slice(0, 6); track listing.id) {
      <li>${image('listing.pictures[0]', '30vw', '12rem')}</li>
    }
  </ul>
  <div class="words">
    ${heading(' centred [level]="1"')}
    ${search}
  </div>
</div>`,
        styles: `.hero { position: relative; display: grid; align-items: center; overflow: hidden; border-radius: var(--radius); background: radial-gradient(60% 90% at 50% 100%, color-mix(in srgb, var(--color-primary) 16%, transparent), transparent), var(--color-surface); color: var(--color-text); }
.words { position: relative; display: grid; gap: s(6); inline-size: min(100%, 38rem); margin-inline: auto; padding: s(12) s(4); ${BIG} }
ul { margin: 0; padding: 0; list-style: none; }
li { overflow: hidden; border-radius: calc(var(--radius) * 2); background: var(--color-border); box-shadow: var(--shadow); }
core-media-image { block-size: 100%; }
ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: s(2); inline-size: min(100% + s(6), 34rem); margin: s(-4) auto 0; justify-self: center; }
li { aspect-ratio: 1; }
li:nth-child(n + 4) { display: none; }
li:nth-child(2) { margin-block-start: s(6); }
@container (width >= 62rem) {
  .hero { min-block-size: ${tall('clamp(26rem, 45cqi, 36rem)')}; }
  ul { display: contents; }
  li:nth-child(n) { position: absolute; display: block; inline-size: 14cqi; margin: 0; }
  li:nth-child(1) { inset: 8% auto auto 3%; rotate: -7deg; }
  li:nth-child(2) { inset: 6% 5% auto auto; rotate: 6deg; }
  li:nth-child(3) { inset: 44% auto auto -4%; rotate: 5deg; }
  li:nth-child(4) { inset: 42% -3% auto auto; rotate: -5deg; }
}
@container (width >= 78rem) {
  li:nth-child(5) { inset: auto auto -9% 13%; rotate: -4deg; }
  li:nth-child(6) { inset: auto 14% -10% auto; rotate: 8deg; }
}
@container (width >= 62rem) and (width < 78rem) { li:nth-child(n + 5) { display: none; } }`,
      },
      split: {
        doc: 'The question on a colored half, and one new thing on the other, with its price.',
        template: `<div class="hero">
  <div class="words">
    ${heading(' [level]="1"')}
    ${search}
  </div>
  @if (listings()[0]; as listing) {
    <a class="picture" ${to('listing', 'listing')}>
      ${image('listing.pictures[0]', '100vw', '50vw', ' priority')}
      <span class="tag"><b>{{ listing | listingTitle }}</b> {{ listing.price | money }}</span>
    </a>
  } @else {
    <span class="picture"></span>
  }
</div>`,
        styles: `.hero { display: grid; overflow: hidden; border-radius: var(--radius); background: var(--color-primary); color: var(--color-on-primary); }
.words { display: grid; align-content: center; gap: s(6); padding: s(10) ${SPACE}; ${BIG} --search-radius: var(--radius); }
.picture { position: relative; min-block-size: 16rem; background: color-mix(in srgb, var(--color-primary), var(--color-text) 25%); color: var(--color-text); text-decoration: none; }
core-media-image { position: absolute; inset: 0; }
.tag { position: absolute; inset: auto auto s(5) 0; padding: s(2.5) s(4); border-start-end-radius: var(--radius); border-end-end-radius: var(--radius); background: var(--color-surface); font: 400 0.9375rem var(--font-body); }
b { display: block; }
.picture:focus-visible { outline: 3px solid var(--color-focus); outline-offset: -3px; }
@wide { .hero { grid-template-columns: 1.1fr 1fr; min-block-size: ${tall('clamp(24rem, 44cqi, 34rem)')}; } }`,
      },
      'with map': {
        doc: 'A map of what is close, and the question on a card above it.',
        template: `<div class="hero">
  <core-map [label]="'What there is, on a map' | text" [places]="places()" [shapes]="ground()" [(selected)]="selected" (areaChange)="area.set($event)" />
  <div class="words">
    ${heading(' [level]="1"')}
    ${search}
  </div>
  @if (chosen(); as listing) {
    <a class="chosen" ${to('listing', 'listing')}>
      <span class="picture">${image('listing.pictures[0]', '25vw', '6rem')}</span>
      <span><b>{{ listing | listingTitle }}</b> {{ listing.price | money }} · {{ listing.location.city }}</span>
    </a>
  }
</div>`,
        styles: `.hero { position: relative; display: grid; color: var(--color-text); }
core-map { display: block; block-size: 22rem; overflow: hidden; border-radius: var(--radius); }
.words { z-index: 1; display: grid; gap: s(5); margin: s(-14) s(3) 0; padding: s(5); border-radius: calc(var(--radius) + var(--space)); background: var(--color-surface); box-shadow: var(--shadow); --heading-size: clamp(1.625rem, 1rem + 2.5cqi, 2.75rem); }
.chosen { display: flex; align-items: center; gap: s(3); margin: s(3) s(3) 0; padding: s(2); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); font: 400 0.9375rem / 1.4 var(--font-body); text-decoration: none; box-shadow: var(--shadow); }
.picture { flex: none; inline-size: 4rem; block-size: 4rem; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
core-media-image { block-size: 100%; }
b { display: block; }
${linked('.chosen')}
@wide {
  .hero > * { grid-area: 1 / 1; }
  core-map { block-size: clamp(28rem, 46cqi, 36rem); margin-inline-start: 10rem; }
  .words { align-self: center; inline-size: 24rem; margin: 0; padding: s(7); }
  .chosen { align-self: end; justify-self: end; margin: s(6); max-inline-size: 20rem; }
}`,
        members: join(
          onMap('this.listings()'),
          `  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly chosen = computed(() => this.listings().find(({ id }) => id === this.selected()));`,
        ),
      },
    },
  };
});

const VIDEO = `<ds-video cover [src]="options().video" [poster]="pictures()[0]?.src" [label]="options().title | text" [playLabel]="'Play' | text"`;

const videoHero = block((at, { heading, action }) => {
  const feed = pictured(at, 1);
  return {
    ...feed,
    doc: 'A moving picture to open a page with. For people who like less movement it stands still.',
    options: [
      ...words({
        title: 'Made to be used',
        text: 'Bought here, repaired here, passed on here.',
        label: 'Start looking',
        link: 'search/results',
      }),
      text(
        'video',
        'Address of the video, or empty for only the picture',
        '/demo/tour.mp4',
      ),
      ...feed.options,
    ],
    proof: { by: 'Text', text: '/^Made to be used$/' },
    tests: [
      `  it('has a button to play it with, and one can stop what moves by itself', async () => {
    mount${at.name}();

    expect(await screen.findByRole('button', { name: 'Play: Made to be used' })).toBeInstanceOf(HTMLElement);
  });`,
      `  it('shows only the picture without a video', async () => {
    mount${at.name}({ options: { video: '', pictures: [{ address: '/orchard.webp', shows: 'An orchard' }] } });

    expect(await screen.findByRole('img', { name: 'An orchard' })).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: /Play/ })).toBeNull();
  });`,
    ],
    designs: {
      background: {
        doc: 'The video from edge to edge, with the words in the middle of it.',
        template: `<div class="hero">
  @if (options().video) {
    ${VIDEO} [pauseLabel]="'Pause' | text" ambient ratio="auto" />
  } @else {
    ${image('pictures()[0]', '100vw', '100vw', ' priority')}
  }
  <div class="words">
    ${heading(' [level]="1"')}
    ${action('secondary')}
  </div>
</div>`,
        styles: `.hero { ${FRAME} display: grid; align-items: end; min-block-size: ${tall('clamp(26rem, 52cqi, 40rem)')}; }
ds-video, core-media-image { position: absolute; inset: 0; border-radius: 0; }
.words { position: relative; display: grid; justify-items: start; gap: s(5); padding: 0 ${SPACE} s(10); ${shaded('s(24)')} pointer-events: none; ${BIG} }
.words > * { pointer-events: auto; }`,
      },
    },
  };
});

const SHOWN_SLIDE = `/** A slide of the market's own, or one made of a listing. */
export interface ShownSlide {
  readonly id: string;
  readonly title: string;
  readonly text: string;
  readonly price?: Money;
  /** The page of this market it leads to. */
  readonly link: string;
  readonly picture?: Picture;
}
`;

const sliderHero = block((at) => {
  const loaded = load(at, {
    listing: {
      optional: true,
      request:
        "this.options.slides.length ? undefined : { filters: { status: 'live' }, sort: '-favorites', pageSize: this.options.count }",
      with: "status: 'live', favorites: 12",
    },
  });
  const title = '{{ slide.title | text }}';
  const more = `@if (slide.price; as price) { {{ price | money }} } @else { {{ slide.text | text }} }`;
  const link = `[coreMarketLink]="slide.link"`;
  const picture = (sizes) => image('slide.picture', '100vw', sizes);
  const NAMES = `role="region" aria="Highlights"`;
  const TURNS = `coreTurns #turns="turns" [count]="slides().length" [seconds]="options().seconds"`;
  const off = `[attr.inert]="$index === turns.at() ? null : ''"`;
  const TITLE =
    'font: 700 clamp(2rem, 1rem + 4.5cqi, 4.5rem) / 1.05 var(--font-heading); letter-spacing: -0.025em; text-wrap: balance;';
  return {
    ...loaded,
    doc: 'A few things that take turns at the top of a page: what the market wrote, or else what people save most.',
    options: [
      number('count', 'How many listings, without slides of your own', 5, 2, 8),
      number('seconds', 'Seconds for each, or 0 to stand still', 6, 0, 30),
      items(
        'slides',
        'Slides',
        'WrittenSlide',
        { title: 'text', text: 'text', link: 'text', picture: 'text' },
        [],
      ),
    ],
    inputs: [
      { name: 'slides', type: 'readonly ShownSlide[]', value: 'slides()' },
    ],
    parts: [plain('ShownSlide', SHOWN_SLIDE, { isPrivate: true })],
    members: join(
      loaded.members,
      `  protected readonly slides = computed((): readonly ShownSlide[] =>
    this.options.slides.length
      ? this.options.slides.map(({ title, text, link, picture }, index) => ({
          id: String(index),
          title,
          text,
          link,
          picture: picture ? { src: picture, alt: '', width: 1600, height: 900 } : undefined,
        }))
      : this.listings().map((listing) => ({
          id: listing.id,
          title: listingTitle(listing),
          text: '',
          price: listing.price,
          link: '${pathTo(at, 'listing')}/' + listing.id,
          picture: listing.pictures[0],
        })),
  );`,
    ),
    proof: 'listingMother.list(1)[0].title',
    tests: [
      `  it('shows the next one when somebody asks for it', async () => {
    mount${at.name}({ options: { seconds: 0 } });
    const [first, second] = listingMother.list(2);
    const isShown = (name: string) => !screen.getByText(name).closest('[inert]');
    await screen.findByText(first.title);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(() => isShown(second.title)).toBe(true);
    expect(isShown(first.title)).toBe(false);
  });`,
      `  it('shows the slides of a market that has its own', async () => {
    mount${at.name}({ options: { slides: [{ title: 'Winter fair', text: 'Two days', link: 'discovery/events', picture: '' }] } });

    expect(await screen.findByRole('link', { name: /Winter fair/ })).toHaveProperty('pathname', '/wheels/discovery/events');
    expect(screen.queryByText(listingMother.list(1)[0].title)).toBeNull();
  });`,
    ],
    designs: {
      fade: {
        doc: 'One picture melts into the next, while it slowly comes closer.',
        template: `<div class="hero" ${TURNS} ${NAMES}>
  @for (slide of slides(); track slide.id) {
    <a [class.on]="$index === turns.at()" ${link} ${off}>
      ${picture('100vw')}
      <div class="words">@if ($first) { <h1>${title}</h1> } @else { <h2>${title}</h2> } <span>${more}</span></div>
    </a>
  }
  <div class="buttons">
    ${turning()}
  </div>
</div>`,
        styles: `.hero { ${FRAME} display: grid; min-block-size: ${tall('clamp(26rem, 50cqi, 40rem)')}; }
a { grid-area: 1 / 1; position: relative; display: grid; align-items: end; overflow: hidden; color: inherit; text-decoration: none; opacity: 0; transition: opacity calc(var(--motion) * 5); }
a.on { opacity: 1; }
core-media-image { position: absolute; inset: 0; }
@moving { a.on core-media-image { animation: closer 12s ease-out both; } }
@keyframes closer { to { scale: 1.12; } }
.words { position: relative; display: grid; gap: s(2); padding: 0 ${SPACE} s(20); ${shaded('s(24)')} font: 400 1.125rem var(--font-body); }
h1, h2 { margin: 0; ${TITLE} }
.buttons { position: absolute; inset: auto ${SPACE} s(5) auto; display: flex; gap: s(2); }
a:focus-visible .words { text-decoration: underline; }
${ROUND}
@wide { .words { padding-block-end: s(12); padding-inline-end: 14rem; } .buttons { inset-block-end: s(12); } }`,
      },
    },
  };
});

const productHero = block((at, { to }) => {
  const loaded = load(at, {
    listing: {
      request:
        "{ filters: { status: 'live' }, sort: this.options.show === 'newest' ? '-publishedAt' : '-favorites', pageSize: 3 }",
      empty: 'Nothing for sale right now',
      with: "status: 'live', favorites: 9",
    },
  });
  const say = (level) => `<h${level}>{{ one | listingTitle }}</h${level}>`;
  const price = '<p class="price">{{ one.price | money }}</p>';
  const see = `<a dsButton size="large" ${to('listing', 'one')}>{{ options().label | text }}</a>`;
  return {
    ...loaded,
    doc: 'One thing the page is about, larger than anything else on it.',
    options: [
      {
        name: 'show',
        label: 'What to show',
        kind: 'choice',
        value: 'most-wanted',
        choices: ['most-wanted', 'newest'],
      },
      text('label', 'Text of the button', 'Have a closer look'),
    ],
    proof: 'listingMother.list(1)[0].title',
    tests: [
      `  it('leads to what it shows', async () => {
    mount${at.name}();

    expect(await screen.findByRole('link', { name: 'Have a closer look' })).toHaveProperty('pathname', '/wheels/${pathTo(at, 'listing')}/demo:1');
  });`,
    ],
    designs: {
      single: {
        doc: 'The picture on a color, with the name running behind it.',
        template: `@let one = listings()[0];
<div class="hero">
  <p class="behind" aria-hidden="true">{{ one | listingTitle }}</p>
  <div class="picture">${image('one.pictures[0]', '100vw', '55vw', ' priority')}</div>
  <div class="words">
    ${say(1)}
    ${price}
    ${see}
  </div>
</div>`,
        styles: `.hero { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; overflow: hidden; padding: s(8) s(5); border-radius: var(--radius); background: var(--color-primary); color: var(--color-on-primary); }
.behind { grid-area: 1 / 1; place-self: start; margin: 0; font: 800 clamp(4rem, 24cqi, 18rem) / 0.8 var(--font-heading); letter-spacing: -0.05em; text-transform: uppercase; white-space: nowrap; opacity: 0.22; }
.picture { grid-area: 1 / 1; inline-size: min(100%, 44rem); margin-block-start: 12cqi; aspect-ratio: 4 / 3; overflow: hidden; border-radius: calc(var(--radius) * 2); box-shadow: 0 2rem 4rem -2rem color-mix(in srgb, var(--color-text) 60%, transparent); }
core-media-image { block-size: 100%; }
.words { display: grid; justify-items: center; gap: s(3); padding-block-start: s(6); text-align: center; }
h1 { margin: 0; font: 600 1.5rem / 1.2 var(--font-heading); }
.price { margin: 0; font: 400 1.125rem var(--font-body); }
.words a { background: var(--color-surface); color: var(--color-text); }
@wide {
  .words { display: flex; align-items: center; justify-content: space-between; inline-size: min(100%, 44rem); text-align: start; }
  h1 { flex: 1; }
}`,
      },
      trio: {
        doc: 'Three things on a podium. The first one stands higher and has the button.',
        template: `<div class="hero">
  @for (one of listings(); track one.id) {
    <article [class.first]="$first">
      <a class="picture" ${to('listing', 'one')} [attr.aria-label]="one | listingTitle">${image('one.pictures[0]', '90vw', '35vw')}</a>
      <div class="step">
        @if ($first) {
          ${say(1)}
          ${price}
          ${see}
        } @else {
          ${say(2)}
          ${price}
        }
      </div>
    </article>
  }
</div>`,
        styles: `.hero { display: grid; grid-template-columns: 1fr 1fr; gap: s(3); color: var(--color-text); }
article { display: grid; align-content: end; }
.first { grid-column: 1 / -1; }
.picture { display: block; aspect-ratio: 1; overflow: hidden; border-radius: calc(var(--radius) * 2) calc(var(--radius) * 2) 0 0; background: var(--color-border); }
.first .picture { aspect-ratio: 4 / 3; }
core-media-image { block-size: 100%; transition: scale calc(var(--motion) * 2); }
@media (hover: hover) { .picture:hover core-media-image { scale: 1.05; } }
${linked()}
.step { display: grid; justify-items: center; align-content: start; gap: s(2); padding: s(5) s(3) s(6); background: linear-gradient(var(--color-surface), var(--color-background)); border-block-start: s(1) solid var(--color-primary); text-align: center; }
h1, h2 { margin: 0; font: 600 1.125rem / 1.25 var(--font-heading); }
h1 { font-size: clamp(1.5rem, 1rem + 2cqi, 2.25rem); }
.price { margin: 0; color: var(--color-text-muted); font: 400 1rem var(--font-body); }
@wide {
  .hero { grid-template-columns: 1fr 1.35fr 1fr; gap: s(5); align-items: end; }
  article { order: 2; }
  .first { grid-column: auto; order: 1; }
  article:nth-child(2) { order: 0; }
  .first .picture { aspect-ratio: 1; }
  .first .step { min-block-size: 15rem; }
  article:nth-child(2) .step { min-block-size: 9rem; }
}`,
      },
    },
  };
});

const editorialHero = block((at, { to }) => {
  const loaded = load(at, {
    guide: {
      request:
        "{ filters: { status: 'published', ...(this.options.topic && { topic: this.options.topic }) }, sort: '-publishedAt', pageSize: 5 }",
      empty: 'Nothing to read yet',
      with: "status: 'published', publishedAt: '2026-03-01T09:00:00Z'",
    },
  });
  const link = to('guide', 'one');
  const by = `<span class="by">{{ one.topic | text }} · [[{count} min|count: one.minutes]]</span>`;
  return {
    ...loaded,
    doc: 'The newest story of the market, told like the front of a magazine.',
    options: [
      text('topic', 'Only about this topic, or empty for all', ''),
      text('masthead', 'Name at the top of the magazine', 'The Reader'),
    ],
    proof: 'guideMother.list(1)[0].title',
    tests: [
      `  it('leads to the story', async () => {
    mount${at.name}();

    const [first] = guideMother.list(1);
    const [link] = await screen.findAllByRole('link', { name: new RegExp(first.title) });
    expect(link).toHaveProperty('pathname', '/wheels/discovery/guides/guide/demo:1');
  });`,
    ],
    designs: {
      magazine: {
        doc: 'A cover: the name across the top, the lead story below, and more lines at the side.',
        template: `<div class="cover" [class.plain]="!guides()[0].cover">
  ${image('guides()[0].cover', '100vw', '100vw', ' priority')}
  <p class="masthead">{{ options().masthead | text }}</p>
  @for (one of guides(); track one.id) {
    <a [class.lead]="$first" ${link}>
      ${by}
      @if ($first) {
        <h1>{{ one | guideTitle }}</h1>
        <span class="summary">{{ one.summary }}</span>
      } @else {
        <h2>{{ one | guideTitle }}</h2>
      }
    </a>
  }
</div>`,
        styles: `.cover { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); gap: s(4); overflow: hidden; padding: s(5); border-radius: var(--radius); background: var(--color-text); color: var(--color-background); isolation: isolate; --name: clamp(2.75rem, 15cqi, 12rem); --open: 65cqi; }
.cover::before { position: absolute; z-index: -1; inset: 0; block-size: calc(s(5) + var(--name) + var(--open)); background: linear-gradient(${SHADE} calc(s(5) + var(--name)), transparent calc(s(5) + var(--name) + 20%) 60%, var(--color-text)); content: ''; }
core-media-image { position: absolute; z-index: -2; inset: 0 0 auto; block-size: calc(s(5) + var(--name) + var(--open)); }
.masthead { margin: 0 0 var(--open); border-block-end: 1px solid currentcolor; font: 800 var(--name) / 1 var(--font-heading); letter-spacing: -0.05em; text-align: center; white-space: nowrap; }
a { display: grid; align-content: start; gap: s(2); color: inherit; text-decoration: none; }
.by { font: 600 0.8125rem var(--font-body); letter-spacing: 0.06em; text-transform: uppercase; }
h1, h2 { margin: 0; font: 700 clamp(1.875rem, 1rem + 4cqi, 4rem) / 1.05 var(--font-heading); letter-spacing: -0.02em; text-wrap: balance; }
h2 { font-size: 1.125rem; line-height: 1.25; letter-spacing: 0; }
.summary { max-inline-size: 40ch; font: 400 1.0625rem / 1.5 var(--font-body); }
a:not(.lead) { padding-block-start: s(3); border-block-start: 1px solid color-mix(in srgb, currentcolor 40%, transparent); }
a:focus-visible { outline: 2px solid currentcolor; outline-offset: 4px; }
@media (hover: hover) { a:hover :is(h1, h2) { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.15em; } }
.plain { --open: 8cqi; }
@wide {
  .cover { --open: 0px; min-block-size: ${tall('0px')}; grid-template: auto minmax(8cqi, 1fr) / minmax(0, 1fr) 19rem; gap: 0; padding: 0; }
  .cover::before { block-size: calc(s(6) + var(--name)); background: linear-gradient(${SHADE} 80%, transparent); }
  core-media-image { block-size: 100%; }
  .masthead { grid-column: 1 / -1; margin: s(6) s(10) 0; }
  a:not(.lead) { grid-column: 2; align-content: end; padding: s(4) s(6); background: ${SHADE}; }
  .lead + a { border: 0; }
  .lead { grid-area: 2 / 1 / 7 / 2; align-self: end; padding: 0 s(10) s(10); ${shaded('s(20)')} }
  .lead:focus-visible, a:not(.lead):focus-visible { outline-offset: -4px; }
}`,
      },
      portrait: {
        doc: 'A tall picture, and the start of the story beside it with a large first letter.',
        template: `@let one = guides()[0];
<article>
  <div class="picture">${image('one.cover', '100vw', '40vw', ' priority')}</div>
  <div class="words">
    ${by}
    <h1>{{ one | guideTitle }}</h1>
    <p class="start">{{ one.sections[0]?.text || one.summary }}</p>
    <a dsLink ${link} [attr.aria-label]="'Read on: {title}' | text: { title: (one | guideTitle) }">[[Read on]]</a>
  </div>
</article>`,
        styles: `article { display: grid; gap: s(6); color: var(--color-text); }
.picture { aspect-ratio: 4 / 5; overflow: hidden; background: var(--color-border); }
core-media-image { block-size: 100%; }
.words { display: grid; align-content: end; justify-items: start; gap: s(4); }
.by { color: var(--color-primary); font: 600 0.875rem var(--font-body); }
h1 { margin: 0; font: 600 clamp(2rem, 1rem + 5cqi, 5rem) / 1.02 var(--font-heading); letter-spacing: -0.03em; text-wrap: balance; }
.start { max-inline-size: 48ch; margin: 0; font: 400 1.125rem / 1.65 var(--font-body); }
.start::first-letter { float: inline-start; margin-inline-end: 0.08em; color: var(--color-primary); font: 700 4.4em / 0.8 var(--font-heading); }
a { font: 600 1.0625rem var(--font-body); }
@wide {
  article { grid-template-columns: 38cqi 1fr; gap: s(10); }
  h1 { z-index: 1; margin-inline-start: -14cqi; padding: s(4) s(6) s(2); background: var(--color-background); }
}`,
      },
    },
  };
});

const eventHero = block((at, { to }) => {
  const loaded = load(at, {
    guide: {
      request:
        "{ filters: { status: 'published', kind: 'event' }, sort: 'startsAt', pageSize: 50 }",
      empty: 'Nothing planned right now',
      with: "status: 'published', kind: 'event', startsAt: '2099-05-20T19:30:00Z', place: 'Eastmere Hall'",
    },
  });
  const link = to('guide', 'one');
  const day = (options) => `{{ one.startsAt | heroesDay: { ${options} } }}`;
  const where = `@if (one.place) { <span class="place"><ds-icon name="map-pin" /> {{ one.place }}</span> }`;
  return {
    ...loaded,
    doc: 'What happens next, and when: the events of the market that are still to come.',
    options: [text('label', 'Text of the button', 'See the details')],
    resources: loaded.resources.map((one) => ({
      ...one,
      isEmpty: '!coming().length',
    })),
    inputs: [{ name: 'events', type: 'readonly Guide[]', value: 'coming()' }],
    members: `  /** What is over stays out, and what has no day yet too. */
  protected readonly coming = computed(() =>
    (this.guides.hasValue() ? this.guides.value().items : []).filter(({ startsAt }) => startsAt && Date.parse(startsAt) > Date.now()),
  );`,
    proof: 'guideMother.list(1)[0].title',
    tests: [
      `  it('leaves out what is over', async () => {
    const [first, second] = guideMother.list(2, { status: 'published', kind: 'event' });
    mount${at.name}({ seed: { guides: [{ ...first, startsAt: '2020-01-01T10:00:00Z' }, { ...second, startsAt: '2099-01-01T10:00:00Z' }] } });

    expect(await screen.findByText(second.title)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(first.title)).toBeNull();
  });`,
    ],
    designs: {
      poster: {
        doc: 'A printed poster with an enormous day, torn from the calendar.',
        template: `@let one = events()[0];
<a class="poster" ${link}>
  <time [attr.datetime]="one.startsAt">
    <span class="weekday">${day("weekday: 'long'")}</span>
    <span class="day">${day("day: 'numeric'")}</span>
    <span class="month">${day("month: 'long', year: 'numeric'")}</span>
  </time>
  <span class="picture">${image('one.cover', '100vw', '45vw')}</span>
  <div class="words">
    <h1>{{ one | guideTitle }}</h1>
    <span class="facts">${day("hour: 'numeric', minute: '2-digit'")} ${where}</span>
    <span class="more">{{ options().label | text }} <ds-icon name="arrow-right" /></span>
  </div>
</a>`,
        styles: `.poster { display: grid; grid-template-columns: minmax(0, 1fr); border: s(1) solid var(--color-text); background: var(--color-surface); color: var(--color-text); text-decoration: none; }
time { display: grid; align-content: center; justify-items: center; padding: s(6); background: var(--color-primary); color: var(--color-on-primary); font: 600 1.125rem var(--font-body); text-transform: uppercase; letter-spacing: 0.12em; }
.day { font: 800 clamp(9rem, 48cqi, 22rem) / 0.8 var(--font-heading); letter-spacing: -0.07em; padding-block: 0.12em 0.16em; }
.picture { display: block; min-block-size: 14rem; position: relative; border-block: s(1) solid var(--color-text); background: var(--color-border); }
core-media-image { position: absolute; inset: 0; }
@media (hover: hover) { .poster:hover .more { text-decoration: underline; } }
.words { display: grid; align-content: space-between; gap: s(4); padding: s(6); }
h1 { margin: 0; font: 800 clamp(1.75rem, 1rem + 3cqi, 3.5rem) / 1 var(--font-heading); letter-spacing: -0.025em; text-transform: uppercase; overflow-wrap: anywhere; }
.facts { display: flex; flex-wrap: wrap; gap: s(1) s(5); font: 600 1.0625rem var(--font-body); }
.place, .more { display: inline-flex; align-items: center; gap: s(1); }
.more { color: var(--color-primary); font: 600 1rem var(--font-body); }
${linked()}
@wide {
  .poster { min-block-size: ${tall('0px')}; grid-template: 1fr auto / minmax(0, 0.9fr) minmax(0, 1fr); }
  time { grid-row: 1 / 3; }
  .day { font-size: clamp(11rem, 28cqi, 22rem); }
  .picture { border: 0; border-inline-start: s(1) solid var(--color-text); }
  .words { border-block-start: s(1) solid var(--color-text); border-inline-start: s(1) solid var(--color-text); }
}`,
      },
    },
  };
});

export const HEROES = {
  'search-hero': searchHero,
  'video-hero': videoHero,
  'slider-hero': sliderHero,
  'product-hero': productHero,
  'editorial-hero': editorialHero,
  'event-hero': eventHero,
};
