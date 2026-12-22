/** `blocks/heroes`: what a page opens with. */
import {
  ROUND,
  block,
  facts,
  image,
  join,
  linked,
  load,
  onMap,
  pathTo,
  pictured,
  round,
  turning,
  words,
} from '../families/block.mjs';
import { plain } from '../code.mjs';
import { items, lines, number, text } from '../options.mjs';

const SPACE = 'clamp(calc(var(--space) * 5), 5cqi, calc(var(--space) * 14))';
const BIG = '--heading-size: clamp(2.25rem, 1.25rem + 5cqi, 5rem);';
/** Dark enough below white words, whatever the picture shows. */
const SHADE = 'color-mix(in srgb, var(--color-text) 78%, transparent)';
const FRAME = `position: relative; overflow: hidden; border-radius: var(--radius); background: var(--color-text); color: var(--color-background);`;

const searchHero = block((at, { heading, to }) => {
  const loaded = load(at, {
    category: {
      optional: true,
      request:
        "{ filters: { status: 'visible' }, sort: 'position', pageSize: this.options.count }",
      with: "status: 'visible'",
    },
    listing: {
      optional: true,
      request:
        "{ filters: { status: 'live' }, sort: '-publishedAt', pageSize: 12 }",
      with: "status: 'live'",
    },
  });
  const search =
    '<blocks-heroes-search [placeholder]="options().placeholder" />';
  return {
    ...loaded,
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
      number('count', 'How many categories', 8, 3, 12),
    ],
    proof: { by: 'Role', text: "'search'" },
    tests: [
      `  it('puts the words of a sentence together', async () => {
    mount${at.name}({ design: 'conversational', seed: { categories: [categoryMother.build({ status: 'visible', name: 'Garden' })] } });
    TestBed.inject(Router).resetConfig([{ path: '**', children: [] }]);
    const user = userEvent.setup();

    await user.type(await screen.findByRole('textbox', { name: 'What it is' }), 'bench');
    await screen.findByRole('option', { name: 'Garden' });
    await user.selectOptions(screen.getByRole('combobox', { name: 'What kind' }), 'Garden');
    await user.click(screen.getByRole('button', { name: /Show me/ }));

    await expect.poll(() => TestBed.inject(Router).url).toBe('/wheels/search/results?q=bench%20Garden');
  });`,
      `  it('leads to the categories', async () => {
    mount${at.name}({ design: 'with-categories' });

    const [first] = categoryMother.list(1);
    expect(await screen.findByRole('link', { name: new RegExp(first.name) })).toHaveProperty('pathname', \`/wheels/discovery/categories/category/\${first.id}\`);
  });`,
    ],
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
    ${heading(' centred')}
    ${search}
  </div>
</div>`,
        styles: `.hero { position: relative; display: grid; align-items: center; overflow: hidden; border-radius: var(--radius); background: radial-gradient(60% 90% at 50% 100%, color-mix(in srgb, var(--color-primary) 16%, transparent), transparent), var(--color-surface); color: var(--color-text); }
.words { position: relative; display: grid; gap: s(6); inline-size: min(100%, 38rem); margin-inline: auto; padding: s(12) s(4); ${BIG} }
ul { margin: 0; padding: 0; list-style: none; }
li { overflow: hidden; border-radius: calc(var(--radius) * 2); background: var(--color-border); box-shadow: var(--shadow); }
core-media-image { block-size: 100%; }
@narrow {
  ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: s(2); margin: s(-4) s(-3) 0; }
  li { aspect-ratio: 1; }
  li:nth-child(n + 4) { display: none; }
  li:nth-child(2) { margin-block-start: s(6); }
}
@wide {
  .hero { min-block-size: clamp(26rem, 45cqi, 36rem); }
  li { position: absolute; inline-size: 14cqi; aspect-ratio: 1; }
  li:nth-child(1) { inset: 8% auto auto 3%; rotate: -7deg; }
  li:nth-child(2) { inset: 6% 5% auto auto; rotate: 6deg; }
  li:nth-child(3) { inset: 44% auto auto -4%; rotate: 5deg; }
  li:nth-child(4) { inset: 42% -3% auto auto; rotate: -5deg; }
  li:nth-child(5) { inset: auto auto -9% 13%; rotate: -4deg; }
  li:nth-child(6) { inset: auto 14% -10% auto; rotate: 8deg; }
}
@container (width >= 40rem) and (width < 62rem) { li:nth-child(5), li:nth-child(6) { display: none; } }`,
      },
      split: {
        doc: 'The question on a colored half, and one new thing on the other, with its price.',
        template: `<div class="hero">
  <div class="words">
    ${heading()}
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
@wide { .hero { grid-template-columns: 1.1fr 1fr; min-block-size: clamp(24rem, 44cqi, 34rem); } }`,
      },
      'with categories': {
        doc: 'The question in ink, and a shelf of categories that stands half in it.',
        template: `<div class="hero">
  <div class="words">
    ${heading(' centred')}
    ${search}
  </div>
  @if (categories().length) {
    <ul>
      @for (category of categories(); track category.id) {
        <li>
          <a ${to('category', 'category')}>
            <span class="picture">${image('category.picture', '30vw', '10rem')}</span>
            {{ category | categoryTitle }}
          </a>
        </li>
      }
    </ul>
  }
</div>`,
        styles: `.words { display: grid; gap: s(6); justify-items: center; padding: s(12) ${SPACE} s(24); border-radius: var(--radius); background: var(--color-text); color: var(--color-background); ${BIG} }
blocks-heroes-search { inline-size: min(100%, 38rem); }
ul { display: flex; gap: s(3); margin: s(-16) 0 0; padding: s(1) ${SPACE} s(4); overflow-x: auto; list-style: none; scroll-snap-type: x proximity; scrollbar-width: none; }
li { flex: 0 0 8rem; scroll-snap-align: center; }
a { display: grid; gap: s(2); block-size: 100%; padding: s(2) s(2) s(3); border: 1px solid var(--color-border); border-radius: calc(var(--radius) + var(--space)); background: var(--color-surface); color: var(--color-text); font: 600 0.875rem / 1.3 var(--font-body); text-align: center; text-decoration: none; box-shadow: var(--shadow); transition: translate var(--motion); }
.picture { display: block; aspect-ratio: 1; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
core-media-image { block-size: 100%; }
@media (hover: hover) { a:hover { translate: 0 -4px; color: var(--color-primary); } }
${linked()}
@wide { ul { justify-content: safe center; } li { flex: 0 1 9rem; min-inline-size: 7rem; } }`,
      },
      'with map': {
        doc: 'A map of what is close, and the question on a card above it.',
        template: `<div class="hero">
  <core-map [label]="'What there is, on a map' | text" [places]="places()" [shapes]="ground()" [(selected)]="selected" (areaChange)="area.set($event)" />
  <div class="words">
    ${heading()}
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
      conversational: {
        doc: 'One sentence with gaps to fill in, as large as a headline.',
        template: `<form blocksHeroesSearching class="hero">
  <p>
    <span>[[I am looking for]]</span>
    <input name="q" autocomplete="off" enterkeyhint="search" [placeholder]="'something special' | text" aria="What it is" />
    <span>[[in]]</span>
    <span class="select">
      <select name="q" aria="What kind">
        <option value="">[[any category]]</option>
        @for (category of categories(); track category.id) {
          <option [value]="category | categoryTitle">{{ category | categoryTitle }}</option>
        }
      </select>
      <ds-icon name="chevron-down" />
    </span>
  </p>
  <button dsButton type="submit" size="large">[[Show me]] <ds-icon name="arrow-right" /></button>
</form>`,
        styles: `.hero { display: grid; justify-items: start; gap: s(8); padding: s(12) 0; border-block: 1px solid var(--color-border); color: var(--color-text); }
p { margin: 0; font: 600 clamp(1.75rem, 1rem + 4.5cqi, 4.25rem) / 1.35 var(--font-heading); letter-spacing: -0.02em; }
input, select { max-inline-size: 100%; padding: 0; border: 0; border-block-end: 3px solid var(--color-primary); border-radius: 0; appearance: none; background: transparent; color: var(--color-primary); font: inherit; letter-spacing: inherit; field-sizing: content; }
input { min-inline-size: 6ch; margin-inline: 0.25em; }
.select { margin-inline-start: 0.25em; }
input::placeholder { color: color-mix(in srgb, var(--color-primary) 55%, var(--color-background)); opacity: 1; }
input:focus-visible, select:focus-visible { outline: 0; background: color-mix(in srgb, var(--color-primary) 12%, transparent); }
.select { position: relative; display: inline-flex; align-items: center; max-inline-size: 100%; }
select { padding-inline-end: 1em; cursor: pointer; }
option { background: var(--color-surface); color: var(--color-text); font-size: 1rem; }
.select ds-icon { position: absolute; inset-inline-end: 0; color: var(--color-primary); pointer-events: none; }
@wide { .hero { padding: s(20) 0; } }`,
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
      text('video', 'Address of the video', '/demo/tour.mp4'),
      lines('lines', 'Lines that take turns with the title', [
        'Find it.',
        'Love it.',
        'Pass it on.',
      ]),
      ...feed.options,
    ],
    proof: { by: 'Text', text: '/^Made to be used$/' },
    tests: [
      `  it('has a button to play it with, and one can stop what moves by itself', async () => {
    mount${at.name}({ design: 'framed' });

    expect(await screen.findByRole('button', { name: 'Play: Made to be used' })).toBeInstanceOf(HTMLElement);
  });`,
    ],
    designs: {
      background: {
        doc: 'The video from edge to edge, with the words in the middle of it.',
        template: `<div class="hero">
  ${VIDEO} [pauseLabel]="'Pause' | text" ambient ratio="auto" />
  <div class="words">
    ${heading()}
    ${action('secondary')}
  </div>
</div>`,
        styles: `.hero { ${FRAME} display: grid; align-items: end; min-block-size: clamp(26rem, 52cqi, 40rem); }
ds-video { position: absolute; inset: 0; border-radius: 0; }
.words { position: relative; display: grid; justify-items: start; gap: s(5); padding: s(24) ${SPACE} s(10); background: linear-gradient(transparent, ${SHADE} 70%); pointer-events: none; ${BIG} }
.words > * { pointer-events: auto; }`,
      },
      framed: {
        doc: 'A strip of film with the video in its middle picture, to play with sound.',
        template: `<div class="hero">
  <div class="words">
    ${heading()}
    ${action()}
  </div>
  <div class="film">
    <span class="frame" aria-hidden="true">${image('pictures()[0]', '20vw', '20vw')}</span>
    ${VIDEO} />
    <span class="frame" aria-hidden="true">${image('pictures()[0]', '20vw', '20vw')}</span>
  </div>
</div>`,
        styles: `.hero { display: grid; gap: s(8); overflow: hidden; color: var(--color-text); }
.words { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: s(5); ${BIG} }
.film { --hole: s(3); display: grid; grid-template-columns: 1fr min(82cqi, 58rem) 1fr; gap: s(3); padding-block: s(8); background: var(--color-text); }
.film { position: relative; }
.film::before, .film::after { position: absolute; inset-inline: 0; block-size: s(3); background: repeating-linear-gradient(90deg, transparent 0 s(3), var(--color-background) s(3) s(8), transparent s(8) s(11)); content: ''; }
.film::before { inset-block-start: s(2.5); }
.film::after { inset-block-end: s(2.5); }
.frame { overflow: hidden; border-radius: s(1); opacity: 0.45; }
core-media-image { block-size: 100%; }
ds-video { border-radius: s(1); }`,
      },
      'loop with text': {
        doc: 'Large words take turns beside a round window with the video in it.',
        template: `<div class="hero" blocksHeroesTurns #turns="turns" [count]="options().lines.length" [seconds]="3">
  <div class="window">${VIDEO} [pauseLabel]="'Pause' | text" ambient ratio="1" /></div>
  <div class="words">
    ${heading()}
    <ul aria-hidden="true">
      @for (line of options().lines; track $index) {
        <li [class.on]="$index === turns.at()">{{ line | text }}</li>
      }
    </ul>
    <div class="buttons">
      ${action()}
      @if (options().lines.length > 1) {
        ${round(`[name]="turns.isPlaying() ? 'pause' : 'play'"`, '', 'turns.toggle()', ` [attr.aria-label]="(turns.isPlaying() ? 'Stop the words' : 'Move the words') | text"`)}
      }
    </div>
  </div>
</div>`,
        styles: `.hero { display: grid; gap: s(6); overflow: hidden; color: var(--color-text); }
.window { inline-size: min(100%, 24rem); margin-inline: auto; }
ds-video { border-radius: 50%; }
.words { display: grid; align-content: center; gap: s(5); --heading-size: clamp(1.25rem, 1rem + 1cqi, 1.75rem); }
ul { display: grid; margin: 0; padding: 0; list-style: none; color: var(--color-primary); font: 700 clamp(3rem, 13cqi, 9rem) / 1 var(--font-heading); letter-spacing: -0.04em; }
li { grid-area: 1 / 1; translate: 0 30%; clip-path: inset(0 0 100% 0); opacity: 0; transition: translate calc(var(--motion) * 2), clip-path calc(var(--motion) * 2), opacity calc(var(--motion) * 2); }
li.on { translate: 0 0; clip-path: inset(-20% -10% -20% -10%); opacity: 1; }
.buttons { display: flex; flex-wrap: wrap; align-items: center; gap: s(3); }
${ROUND}
@wide {
  .hero { grid-template-columns: 38cqi 1fr; align-items: center; min-block-size: 38cqi; }
  .window { inline-size: 100%; }
  .words { z-index: 1; }
  ul { margin-inline-start: -10cqi; }
}`,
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

const sliderHero = block((at, { to }) => {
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
  const TURNS = `blocksHeroesTurns #turns="turns" [count]="slides().length" [seconds]="options().seconds"`;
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
    mount${at.name}({ design: 'fade', options: { seconds: 0 } });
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
      <span class="words"><b>${title}</b> <span>${more}</span></span>
    </a>
  }
  <div class="buttons">
    ${turning()}
  </div>
</div>`,
        styles: `.hero { ${FRAME} display: grid; min-block-size: clamp(26rem, 50cqi, 40rem); }
a { grid-area: 1 / 1; position: relative; display: grid; align-items: end; overflow: hidden; color: inherit; text-decoration: none; opacity: 0; transition: opacity calc(var(--motion) * 5); }
a.on { opacity: 1; }
core-media-image { position: absolute; inset: 0; }
@moving { a.on core-media-image { animation: closer 12s ease-out both; } }
@keyframes closer { to { scale: 1.12; } }
.words { position: relative; display: grid; gap: s(2); padding: s(24) ${SPACE} s(20); background: linear-gradient(transparent, ${SHADE}); font: 400 1.125rem var(--font-body); }
b { ${TITLE} }
.buttons { position: absolute; inset: auto ${SPACE} s(5) auto; display: flex; gap: s(2); }
a:focus-visible .words { text-decoration: underline; }
${ROUND}
@wide { .words { padding-block-end: s(12); padding-inline-end: 14rem; } .buttons { inset-block-end: s(12); } }`,
      },
      slide: {
        doc: 'Wide cards side by side, moved with a finger, the arrows or the keyboard.',
        template: `<ds-swiper
  interactionMoving
  #moving="interactionMoving"
  #swiper
  itemsPerView="1.08"
  [itemsPerViewWide]="1.25"
  loop
  [label]="'Highlights' | text"
  [previousLabel]="'Previous' | text"
  [nextLabel]="'Next' | text"
  [pauseLabel]="'Pause' | text"
  [playLabel]="'Play' | text"
  [autoplay]="moving.controls().autoplay"
  (moved)="$event === 'next' ? swiper.next() : swiper.previous()"
>
  @for (slide of slides(); track slide.id) {
    <ds-swiper-slide>
      <a ${link}>
        ${picture('80vw')}
        <span class="words"><b>${title}</b> <span>${more}</span></span>
      </a>
    </ds-swiper-slide>
  }
</ds-swiper>`,
        styles: `a { display: grid; grid-template-rows: auto 1fr; block-size: 100%; overflow: hidden; border-radius: calc(var(--radius) * 2); background: var(--color-surface); color: var(--color-text); text-decoration: none; }
core-media-image { aspect-ratio: 4 / 3; }
.words { display: grid; align-content: center; gap: s(2); padding: s(5); font: 400 1.0625rem var(--font-body); }
b { font: 700 clamp(1.5rem, 1rem + 2.6cqi, 3rem) / 1.1 var(--font-heading); letter-spacing: -0.02em; text-wrap: balance; }
${linked()}
@wide { a { grid-template: 1fr / 1.6fr 1fr; } core-media-image { aspect-ratio: auto; min-block-size: clamp(20rem, 38cqi, 30rem); } .words { padding: s(8); } }`,
      },
      'stacked cards': {
        doc: 'A pile of cards. The one on top flies off and goes to the bottom.',
        template: `<div class="hero" ${TURNS} ${NAMES}>
  <div class="words">
    @for (slide of slides(); track slide.id) {
      <a [class.on]="$index === turns.at()" ${link} ${off}><b>${title}</b> <span>${more}</span></a>
    }
  </div>
  <div class="pile" aria-hidden="true">
    @for (slide of slides(); track slide.id) {
      @let place = ($index - turns.at() + slides().length) % slides().length;
      <span class="card" [class.gone]="slides().length > 1 && place === slides().length - 1" [style.--place]="place" [style.z-index]="slides().length - place">${picture('40vw')}</span>
    }
  </div>
  <div class="buttons">
    ${turning()}
  </div>
</div>`,
        styles: `.hero { display: grid; gap: s(6); padding: s(10) ${SPACE}; overflow: hidden; border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 10%, var(--color-surface)); color: var(--color-text); }
.words { display: grid; }
.words a { grid-area: 1 / 1; display: grid; align-content: center; gap: s(2); color: inherit; font: 400 1.125rem var(--font-body); text-decoration: none; translate: 0 s(3); opacity: 0; transition: opacity var(--motion), translate calc(var(--motion) * 2); }
.words a.on { translate: 0 0; opacity: 1; }
b { ${TITLE} }
${linked('.words a')}
.pile { display: grid; inline-size: min(78%, 24rem); margin: s(4) auto s(10); aspect-ratio: 4 / 5; }
.card { grid-area: 1 / 1; overflow: hidden; border: s(1.5) solid var(--color-surface); border-radius: calc(var(--radius) * 2); background: var(--color-border); box-shadow: var(--shadow); translate: calc(min(var(--place), 3) * 7%) calc(min(var(--place), 3) * 3%); rotate: calc(min(var(--place), 3) * 4deg); transition: translate calc(var(--motion) * 2.5), rotate calc(var(--motion) * 2.5), opacity calc(var(--motion) * 2.5); }
.gone { translate: -70% -8%; rotate: -14deg; opacity: 0; }
core-media-image { block-size: 100%; }
.buttons { display: flex; justify-content: center; gap: s(2); }
${ROUND}
@wide {
  .hero { grid-template: 1fr auto / 1.1fr 1fr; min-block-size: 30rem; }
  .pile { grid-area: 1 / 2 / 3 / 3; margin: auto; }
  .words { align-content: end; }
  .buttons { justify-content: start; }
}`,
      },
      'with thumbnails': {
        doc: 'A large picture, and small ones beside it to choose from.',
        template: `<div class="hero" ${TURNS} ${NAMES}>
  <div class="stage">
    @for (slide of slides(); track slide.id) {
      <a [class.on]="$index === turns.at()" ${link} ${off}>
        ${picture('75vw')}
        <span class="words"><b>${title}</b> <span>${more}</span></span>
      </a>
    }
  </div>
  <ul>
    @for (slide of slides(); track slide.id) {
      <li>
        <button type="button" [attr.aria-pressed]="$index === turns.at()" (click)="turns.at.set($index)">
          <span class="small">${image('slide.picture', '20vw', '7rem')}</span>
          <span class="name">${title}</span>
        </button>
      </li>
    }
  </ul>
</div>`,
        styles: `.hero { display: grid; gap: s(2); color: var(--color-text); }
.stage { ${FRAME} display: grid; min-block-size: clamp(22rem, 46cqi, 36rem); }
.stage a { grid-area: 1 / 1; position: relative; display: grid; align-items: end; color: inherit; text-decoration: none; clip-path: inset(0 0 0 100%); transition: clip-path calc(var(--motion) * 3); }
.stage a.on { z-index: 1; clip-path: inset(0); }
.stage core-media-image { position: absolute; inset: 0; }
.words { position: relative; display: grid; gap: s(1); padding: s(20) s(6) s(6); background: linear-gradient(transparent, ${SHADE}); font: 400 1.0625rem var(--font-body); }
b { font: 700 clamp(1.625rem, 1rem + 2.6cqi, 3rem) / 1.1 var(--font-heading); }
a:focus-visible .words { text-decoration: underline; }
ul { display: flex; gap: s(2); margin: 0; padding: s(1); overflow-x: auto; list-style: none; scrollbar-width: none; }
li { flex: 1 0 4rem; }
button { display: grid; gap: s(2); inline-size: 100%; padding: s(1); border: 2px solid transparent; border-radius: calc(var(--radius) + var(--space)); background: transparent; color: inherit; font: 600 0.875rem / 1.3 var(--font-body); text-align: start; cursor: pointer; }
button[aria-pressed='true'] { border-color: var(--color-primary); }
button:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 1px; }
.small { aspect-ratio: 1; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
.small core-media-image { block-size: 100%; }
@narrow { .name { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); } }
@wide {
  .hero { grid-template-columns: 1fr 17rem; gap: s(3); }
  ul { flex-direction: column; justify-content: space-between; padding: 0; }
  li { flex: 1 1 0; }
  button { grid-template-columns: 4.5rem 1fr; align-items: center; gap: s(3); block-size: 100%; padding: s(2); }
  button[aria-pressed='true'] { background: var(--color-surface); }
  @media (hover: hover) { button:hover { background: var(--color-surface); } }
}`,
      },
      'with progress': {
        doc: 'Names in a row below the picture. A line fills up above the one that shows.',
        template: `<div class="hero" ${TURNS} ${NAMES}>
  @for (slide of slides(); track slide.id) {
    <a [class.on]="$index === turns.at()" ${link} ${off}>${picture('100vw')}<span class="price">${more}</span></a>
  }
  <ol [style.--seconds]="options().seconds + 's'">
    @for (slide of slides(); track slide.id) {
      <li>
        <button type="button" [class.over]="$index < turns.at()" [class.playing]="turns.isPlaying()" [attr.aria-pressed]="$index === turns.at()" (click)="turns.at.set($index)">
          <span class="line"><span></span></span>
          <span class="name">${title}</span>
        </button>
      </li>
    }
  </ol>
</div>`,
        styles: `.hero { ${FRAME} display: grid; grid-template-rows: 1fr auto; min-block-size: clamp(26rem, 50cqi, 40rem); }
a { grid-area: 1 / 1 / 3 / 2; position: relative; opacity: 0; transition: opacity calc(var(--motion) * 2); }
a.on { opacity: 1; }
core-media-image { position: absolute; inset: 0; }
.price { position: absolute; inset: s(5) s(5) auto auto; padding: s(1.5) s(4); border-radius: 99px; background: var(--color-surface); color: var(--color-text); font: 600 1rem var(--font-body); }
.price:empty { display: none; }
a:focus-visible .price { outline: 3px solid var(--color-focus); outline-offset: 2px; }
ol { grid-area: 2 / 1; position: relative; display: flex; gap: s(2); margin: 0; padding: s(16) s(4) s(4); background: linear-gradient(transparent, ${SHADE} 70%); list-style: none; }
li { flex: 1; }
li:has([aria-pressed='true']) { flex-grow: 4; }
button { display: grid; align-content: start; gap: s(3); inline-size: 100%; min-block-size: 44px; padding: s(3) 0 0; border: 0; background: transparent; color: inherit; font: 600 clamp(1rem, 0.75rem + 1cqi, 1.375rem) / 1.25 var(--font-heading); text-align: start; cursor: pointer; opacity: 0.75; }
button[aria-pressed='true'] { opacity: 1; }
button:focus-visible { outline: 2px solid currentcolor; outline-offset: 4px; }
.line { block-size: 3px; overflow: hidden; border-radius: 3px; background: color-mix(in srgb, currentcolor 35%, transparent); }
.line span { display: block; block-size: 100%; background: currentcolor; scale: 0 1; transform-origin: left; }
.over .line span, [aria-pressed='true'] .line span { scale: 1 1; }
@moving { .playing[aria-pressed='true'] .line span { animation: fill var(--seconds) linear both; } }
.hero:hover .line span, .hero:focus-within .line span { animation-play-state: paused; }
@keyframes fill { from { scale: 0 1; } }
@narrow { button:not([aria-pressed='true']) .name { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); } }
@wide { li, li:has([aria-pressed='true']) { flex-grow: 1; } ol { gap: s(4); padding: s(24) ${SPACE} s(6); } }`,
      },
    },
  };
});

const productHero = block((at, { action, to }) => {
  const loaded = load(at, {
    listing: {
      request:
        "{ filters: { status: 'live' }, sort: this.options.show === 'newest' ? '-publishedAt' : '-favorites', pageSize: 3 }",
      empty: 'Nothing for sale right now',
      with: "status: 'live', favorites: 9",
    },
  });
  const say = `<h2>{{ one | listingTitle }}</h2>`;
  const price = '<p class="price">{{ one.price | money }}</p>';
  const see = `<a dsButton size="large" ${to('listing', 'one')}>{{ options().label | text }}</a>`;
  const fact = `<dt>{{ fact.attribute.label | text }}</dt><dd><core-field [attribute]="fact.attribute" [value]="fact.value" /></dd>`;
  const TITLE =
    'margin: 0; font: 700 clamp(2rem, 1rem + 4.5cqi, 4.5rem) / 1.02 var(--font-heading); letter-spacing: -0.03em; text-wrap: balance;';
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
    ${say}
    ${price}
    ${see}
  </div>
</div>`,
        styles: `.hero { position: relative; display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; overflow: hidden; padding: s(8) s(5); border-radius: var(--radius); background: var(--color-primary); color: var(--color-on-primary); }
.behind { grid-area: 1 / 1; place-self: start; margin: 0; font: 800 clamp(4rem, 24cqi, 18rem) / 0.8 var(--font-heading); letter-spacing: -0.05em; text-transform: uppercase; white-space: nowrap; opacity: 0.22; }
.picture { grid-area: 1 / 1; inline-size: min(100%, 44rem); margin-block-start: 12cqi; aspect-ratio: 4 / 3; overflow: hidden; border-radius: calc(var(--radius) * 2); box-shadow: 0 2rem 4rem -2rem color-mix(in srgb, var(--color-text) 60%, transparent); }
core-media-image { block-size: 100%; }
.words { display: grid; justify-items: center; gap: s(3); padding-block-start: s(6); text-align: center; }
h2 { margin: 0; font: 600 1.5rem / 1.2 var(--font-heading); }
.price { margin: 0; font: 400 1.125rem var(--font-body); }
.words a { background: var(--color-surface); color: var(--color-text); }
@wide {
  .words { display: flex; align-items: center; justify-content: space-between; inline-size: min(100%, 44rem); text-align: start; }
  h2 { flex: 1; }
}`,
      },
      trio: {
        doc: 'Three things on a podium. The first one stands higher and has the button.',
        template: `<div class="hero">
  @for (one of listings(); track one.id) {
    <article [class.first]="$first">
      <a class="picture" ${to('listing', 'one')} [attr.aria-label]="one | listingTitle">${image('one.pictures[0]', '90vw', '35vw')}</a>
      <div class="step">
        ${say}
        ${price}
        @if ($first) {
          ${see}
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
h2 { margin: 0; font: 600 1.125rem / 1.25 var(--font-heading); }
.first h2 { font-size: clamp(1.5rem, 1rem + 2cqi, 2.25rem); }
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
      hotspots: {
        doc: 'Points on the picture open what there is to know about it.',
        template: `@let one = listings()[0];
<div class="hero">
  <div class="picture">
    ${image('one.pictures[0]', '100vw', '65vw', ' priority')}
    @for (fact of facts(); track fact.attribute.name) {
      <button type="button" class="point" [style.inset-inline-start.%]="spots[$index].x" [style.inset-block-start.%]="spots[$index].y" [attr.aria-expanded]="open() === $index" [attr.aria-label]="fact.attribute.label | text" (click)="open.set(open() === $index ? -1 : $index)"><ds-icon name="plus" /></button>
    }
  </div>
  <div class="words">
    ${say}
    ${price}
    @if (facts().length) {
      <dl>
        @for (fact of facts(); track fact.attribute.name) {
          <div [class.on]="open() === $index">${fact}</div>
        }
      </dl>
    }
    ${see}
  </div>
</div>`,
        styles: `.hero { display: grid; gap: s(5); color: var(--color-text); }
.picture { position: relative; min-block-size: 20rem; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
core-media-image { position: absolute; inset: 0; }
.point { position: absolute; display: grid; place-items: center; inline-size: 44px; block-size: 44px; padding: 0; border: 0; border-radius: 50%; background: var(--color-surface); color: var(--color-text); box-shadow: 0 0 0 s(2) color-mix(in srgb, var(--color-surface) 45%, transparent); cursor: pointer; translate: -50% -50%; transition: rotate var(--motion), background var(--motion), color var(--motion); }
.point[aria-expanded='true'] { background: var(--color-primary); color: var(--color-on-primary); rotate: 45deg; }
.point:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 3px; }
.words { display: grid; align-content: center; justify-items: start; gap: s(4); }
h2 { ${TITLE} font-size: clamp(1.75rem, 1rem + 3cqi, 3.25rem); }
.price { margin: 0; font: 400 1.25rem var(--font-body); }
dl { inline-size: 100%; margin: 0; font: 400 1rem var(--font-body); }
dl div { display: flex; justify-content: space-between; gap: s(4); padding: s(3) s(2); border-block-end: 1px solid var(--color-border); transition: background var(--motion), box-shadow var(--motion); }
dl .on { background: color-mix(in srgb, var(--color-primary) 12%, transparent); box-shadow: inset s(1) 0 var(--color-primary); }
dt { color: var(--color-text-muted); }
dd { margin: 0; font-weight: 600; text-align: end; }
@wide { .hero { grid-template-columns: 1.7fr 1fr; gap: s(10); min-block-size: 34rem; } }`,
        before: `/** In per cent of the picture, from the start and the top. */
const SPOTS = [
  { x: 28, y: 34 },
  { x: 66, y: 26 },
  { x: 76, y: 66 },
  { x: 38, y: 76 },
];`,
        members: join(
          facts('this.listings()[0]', 4),
          `  protected readonly spots = SPOTS;
  protected readonly open = signal(0);`,
        ),
      },
      'exploded view': {
        doc: 'The picture comes apart in slices, and each has something to say.',
        template: `@let one = listings()[0];
<div class="hero">
  <header>
    ${say}
    ${price}
  </header>
  <ol coreReveal="fade">
    @for (fact of facts().length ? facts() : [undefined]; track $index) {
      <li [style.--at]="$index" [style.--of]="facts().length || 1">
        <span class="slice" aria-hidden="true"><span class="whole">${image('one.pictures[0]', '90vw', '50vw')}</span></span>
        @if (fact) {
          <dl>${fact}</dl>
        }
      </li>
    }
  </ol>
  ${see}
</div>`,
        styles: `.hero { display: grid; justify-items: center; gap: s(8); padding: s(10) s(4); border-radius: var(--radius); background: var(--color-text); color: var(--color-background); }
header { display: grid; justify-items: center; gap: s(3); text-align: center; }
h2 { ${TITLE} }
.price { margin: 0; font: 400 1.25rem var(--font-body); }
ol { display: grid; gap: s(3); inline-size: min(100%, 60rem); margin: 0; padding: 0; list-style: none; perspective: 60rem; }
li { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); align-items: center; gap: s(4); }
.slice { display: block; aspect-ratio: calc(4 * var(--of)) / 3; overflow: hidden; border-radius: s(1); transition: translate calc(var(--motion) * 2); }
.whole { display: block; block-size: calc(100% * var(--of)); translate: 0 calc(-100% * var(--at) / var(--of)); }
core-media-image { block-size: 100%; }
dl { display: grid; gap: s(1); margin: 0; padding-inline-start: s(4); border-inline-start: 1px solid currentcolor; font: 400 1rem / 1.3 var(--font-body); }
dt { font-size: 0.8125rem; opacity: 0.75; }
dd { margin: 0; font-weight: 600; }
@media (hover: hover) { li:hover .slice { translate: s(-3) 0; } }
@wide {
  ol { gap: s(4); }
  li:nth-child(even) { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1fr); }
  li:nth-child(odd) { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr) minmax(0, 1fr); }
  .slice { grid-area: 1 / 2; }
  li:nth-child(odd) .slice { margin-inline: 0 s(6); }
  li:nth-child(even) .slice { margin-inline: s(6) 0; }
  li:nth-child(odd) dl { grid-area: 1 / 3; }
  li:nth-child(even) dl { grid-area: 1 / 1; padding-inline: 0 s(4); border-inline: 0 1px solid currentcolor; border-inline-end: 1px solid currentcolor; border-inline-start: 0; text-align: end; }
  dd { font-size: 1.25rem; }
}`,
        members: facts('this.listings()[0]', 4),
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
        template: `<div class="cover">
  ${image('guides()[0].cover', '100vw', '100vw', ' priority')}
  <p class="masthead">{{ options().masthead | text }}</p>
  @for (one of guides(); track one.id) {
    <a [class.lead]="$first" ${link}>
      ${by}
      @if ($first) {
        <h2>{{ one | guideTitle }}</h2>
        <span class="summary">{{ one.summary }}</span>
      } @else {
        <h3>{{ one | guideTitle }}</h3>
      }
    </a>
  }
</div>`,
        styles: `.cover { position: relative; display: grid; gap: s(4); overflow: hidden; padding: s(5); border-radius: var(--radius); background: var(--color-text); color: var(--color-background); isolation: isolate; }
.cover::before { position: absolute; z-index: -1; inset: 0; background: linear-gradient(color-mix(in srgb, var(--color-text) 60%, transparent), color-mix(in srgb, var(--color-text) 25%, transparent) 30%, color-mix(in srgb, var(--color-text) 85%, transparent) 75%); content: ''; }
core-media-image { position: absolute; z-index: -2; inset: 0; }
.masthead { margin: 0 0 28cqi; border-block-end: 1px solid currentcolor; font: 800 clamp(2.75rem, 15cqi, 12rem) / 1 var(--font-heading); letter-spacing: -0.05em; text-align: center; white-space: nowrap; }
a { display: grid; gap: s(2); color: inherit; text-decoration: none; }
.by { font: 600 0.8125rem var(--font-body); letter-spacing: 0.06em; text-transform: uppercase; }
h2, h3 { margin: 0; font: 700 clamp(1.875rem, 1rem + 4cqi, 4rem) / 1.05 var(--font-heading); letter-spacing: -0.02em; text-wrap: balance; }
h3 { font-size: 1.125rem; line-height: 1.25; letter-spacing: 0; }
.summary { max-inline-size: 40ch; font: 400 1.0625rem / 1.5 var(--font-body); }
a:not(.lead) { padding-block-start: s(3); border-block-start: 1px solid color-mix(in srgb, currentcolor 40%, transparent); }
a:focus-visible { outline: 2px solid currentcolor; outline-offset: 4px; }
@media (hover: hover) { a:hover :is(h2, h3) { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.15em; } }
@wide {
  .cover { grid-template-columns: 1fr 16rem; column-gap: s(16); padding: s(6) s(10) s(10); }
  .masthead { grid-column: 1 / -1; margin-block-end: 10cqi; }
  .lead { grid-area: 2 / 1 / 7 / 2; align-self: end; }
}`,
      },
      quote: {
        doc: 'No picture. The first sentence of the story, set as large as it can be.',
        template: `@let one = guides()[0];
<a ${link}>
  <span class="mark" aria-hidden="true">“</span>
  <span class="words">{{ one.summary }}</span>
  <span class="from">
    <h2>{{ one | guideTitle }}</h2>
    <span>[[By {name}|name: one.authorName]] <ds-icon name="arrow-right" /></span>
  </span>
</a>`,
        styles: `a { position: relative; display: grid; gap: s(8); padding: s(16) ${SPACE} s(10); overflow: hidden; border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); text-decoration: none; }
.mark { position: absolute; inset: s(-2) auto auto s(3); color: var(--color-primary); font: 700 clamp(12rem, 40cqi, 30rem) / 0.9 var(--font-heading); opacity: 0.18; }
.words { position: relative; font: 600 clamp(2rem, 1rem + 5cqi, 5rem) / 1.12 var(--font-heading); letter-spacing: -0.025em; text-wrap: balance; }
.from { position: relative; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: s(2) s(8); padding-block-start: s(4); border-block-start: 2px solid var(--color-primary); font: 400 1rem var(--font-body); }
h2 { margin: 0; font: 600 1.125rem / 1.3 var(--font-body); }
.from span { display: inline-flex; align-items: center; gap: s(2); color: var(--color-text-muted); }
${linked()}
@moving { .from ds-icon { transition: translate var(--motion); } }
@media (hover: hover) { a:hover .from ds-icon { translate: s(2) 0; } }`,
      },
      portrait: {
        doc: 'A tall picture, and the start of the story beside it with a large first letter.',
        template: `@let one = guides()[0];
<article>
  <div class="picture">${image('one.cover', '100vw', '40vw', ' priority')}</div>
  <div class="words">
    ${by}
    <h2>{{ one | guideTitle }}</h2>
    <p class="start">{{ one.sections[0]?.text || one.summary }}</p>
    <a dsLink ${link} [attr.aria-label]="'Read on: {title}' | text: { title: (one | guideTitle) }">[[Read on]]</a>
  </div>
</article>`,
        styles: `article { display: grid; gap: s(6); color: var(--color-text); }
.picture { aspect-ratio: 4 / 5; overflow: hidden; background: var(--color-border); }
core-media-image { block-size: 100%; }
.words { display: grid; align-content: end; justify-items: start; gap: s(4); }
.by { color: var(--color-primary); font: 600 0.875rem var(--font-body); }
h2 { margin: 0; font: 600 clamp(2rem, 1rem + 5cqi, 5rem) / 1.02 var(--font-heading); letter-spacing: -0.03em; text-wrap: balance; }
.start { max-inline-size: 48ch; margin: 0; font: 400 1.125rem / 1.65 var(--font-body); }
.start::first-letter { float: inline-start; margin-inline-end: 0.08em; color: var(--color-primary); font: 700 4.4em / 0.8 var(--font-heading); }
a { font: 600 1.0625rem var(--font-body); }
@wide {
  article { grid-template-columns: 38cqi 1fr; gap: s(10); }
  h2 { z-index: 1; margin-inline-start: -14cqi; padding: s(4) s(6) s(2); background: var(--color-background); }
}`,
      },
      index: {
        doc: 'A table of contents. The picture follows whoever points at a line.',
        template: `<div class="hero">
  <div class="pictures" aria-hidden="true">
    @for (one of guides(); track one.id) {
      <span [class.on]="$index === shown()">${image('one.cover', '100vw', '40vw')}</span>
    }
  </div>
  <ol>
    @for (one of guides(); track one.id) {
      <li [class.on]="$index === shown()" (mouseenter)="shown.set($index)" (focusin)="shown.set($index)">
        <a ${link}>
          <span class="number" aria-hidden="true">{{ $index + 1 | number: { minimumIntegerDigits: 2 } }}</span>
          <span class="name">{{ one | guideTitle }}</span>
          ${by}
        </a>
      </li>
    }
  </ol>
</div>`,
        styles: `.hero { display: grid; gap: s(5); color: var(--color-text); }
.pictures { display: grid; aspect-ratio: 16 / 9; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
.pictures span { grid-area: 1 / 1; opacity: 0; transition: opacity calc(var(--motion) * 2); }
.pictures .on { opacity: 1; }
core-media-image { block-size: 100%; }
ol { margin: 0; padding: 0; list-style: none; }
li { border-block-start: 1px solid var(--color-border); }
li:last-child { border-block-end: 1px solid var(--color-border); }
a { display: grid; grid-template-columns: 2.5rem 1fr; gap: s(1) s(3); padding: s(4) 0; color: inherit; text-decoration: none; transition: padding var(--motion); }
.number { grid-row: 1 / 3; color: var(--color-text-muted); font: 400 1rem / 1.6 ui-monospace, monospace; }
.name { font: 600 clamp(1.25rem, 1rem + 1.4cqi, 2rem) / 1.2 var(--font-heading); }
.by { color: var(--color-text-muted); font: 400 0.875rem var(--font-body); }
${linked()}
@wide {
  .hero { grid-template-columns: 1fr 36cqi; align-items: stretch; gap: s(10); }
  .pictures { order: 1; aspect-ratio: auto; min-block-size: 28rem; }
  li.on a { padding-inline-start: s(4); }
  li.on .name { color: var(--color-primary); }
}`,
        members: '  protected readonly shown = signal(0);',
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
  const LABELS = `{ days: ('days' | text), hours: ('hours' | text), minutes: ('minutes' | text), seconds: ('seconds' | text) }`;
  return {
    ...loaded,
    doc: 'What happens next, and when: the events of the market that are still to come.',
    options: [
      text('label', 'Text of the button', 'See the details'),
      number('count', 'How many in the line-up', 7, 3, 12),
    ],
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
    mount${at.name}({ design: 'line-up', seed: { guides: [{ ...first, startsAt: '2020-01-01T10:00:00Z' }, { ...second, startsAt: '2099-01-01T10:00:00Z' }] } });

    expect(await screen.findByText(second.title)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(first.title)).toBeNull();
  });`,
    ],
    designs: {
      countdown: {
        doc: 'The next event across its picture, and how long it still takes.',
        template: `@let one = events()[0];
<div class="hero">
  ${image('one.cover', '100vw', '100vw', ' priority')}
  <div class="words">
    <p class="when">${day("weekday: 'long', day: 'numeric', month: 'long'")} ${where}</p>
    <h2>{{ one | guideTitle }}</h2>
    @if (one.startsAt; as start) {
      <ds-countdown [until]="start" [labels]="${LABELS}" [label]="'Until it starts' | text" />
    }
    <a dsButton size="large" ${link}>{{ options().label | text }}</a>
  </div>
</div>`,
        styles: `.hero { ${FRAME} display: grid; align-items: end; min-block-size: clamp(28rem, 52cqi, 42rem); }
core-media-image { position: absolute; inset: 0; }
.words { position: relative; display: grid; justify-items: start; gap: s(5); padding: s(24) ${SPACE} ${SPACE}; background: linear-gradient(transparent, ${SHADE} 55%); }
.when { display: flex; flex-wrap: wrap; gap: s(1) s(4); margin: 0; font: 600 1rem var(--font-body); }
.place { display: inline-flex; align-items: center; gap: s(1); }
h2 { margin: 0; font: 700 clamp(2.25rem, 1rem + 6cqi, 6rem) / 1 var(--font-heading); letter-spacing: -0.03em; text-wrap: balance; }
ds-countdown { padding: s(3) s(5); border-radius: var(--radius); background: var(--color-surface); font-size: clamp(1.125rem, 0.5rem + 2.4cqi, 2.25rem); }`,
      },
      'line-up': {
        doc: 'A bill like the one of a festival: the next one largest, the others smaller and smaller.',
        template: `<div class="hero">
  <ol>
    @for (one of events().slice(0, options().count); track one.id) {
      <li>
        <a ${link}>
          <time [attr.datetime]="one.startsAt">${day("day: 'numeric', month: 'short'")}</time>
          <span class="name">{{ one | guideTitle }}</span>
          @if ($first) {
            ${where}
          }
        </a>
      </li>
    }
  </ol>
</div>`,
        styles: `.hero { position: relative; overflow: hidden; padding: s(12) ${SPACE}; border-radius: var(--radius); background: conic-gradient(from 200deg at 50% 120%, var(--color-primary), color-mix(in oklab, var(--color-primary), var(--color-text) 55%) 90deg, var(--color-primary)); color: var(--color-on-primary); }
ol { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: s(3) s(6); margin: 0; padding: 0; list-style: none; }
li:first-child { flex: 1 0 100%; }
a { display: inline-flex; align-items: baseline; gap: s(2); color: inherit; font: 700 clamp(1.125rem, 0.75rem + 1.6cqi, 2rem) / 1.1 var(--font-heading); text-decoration: none; }
time { font: 600 0.8125rem var(--font-body); white-space: nowrap; }
li:first-child a { display: grid; justify-items: center; gap: s(3); font-size: clamp(2.5rem, 1rem + 8cqi, 7.5rem); line-height: 0.95; letter-spacing: -0.035em; text-align: center; text-transform: uppercase; }
li:first-child time { padding: s(1.5) s(4); border: 2px solid currentcolor; border-radius: 99px; font-size: 1.125rem; letter-spacing: 0; }
li:nth-child(2) a, li:nth-child(3) a { font-size: clamp(1.5rem, 0.75rem + 3cqi, 3.25rem); }
.place { display: inline-flex; align-items: center; gap: s(1); font: 600 1rem var(--font-body); letter-spacing: 0; text-transform: none; }
a:focus-visible { outline: 2px solid currentcolor; outline-offset: 6px; }
@media (hover: hover) { a:hover .name { text-decoration: underline; text-decoration-thickness: 0.06em; text-underline-offset: 0.12em; } }`,
      },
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
  <span class="words">
    <h2>{{ one | guideTitle }}</h2>
    <span class="facts">${day("hour: 'numeric', minute: '2-digit'")} ${where}</span>
    <span class="more">{{ options().label | text }} <ds-icon name="arrow-right" /></span>
  </span>
</a>`,
        styles: `.poster { display: grid; border: s(1) solid var(--color-text); background: var(--color-surface); color: var(--color-text); text-decoration: none; }
time { display: grid; align-content: center; justify-items: center; padding: s(6); background: var(--color-primary); color: var(--color-on-primary); font: 600 1.125rem var(--font-body); text-transform: uppercase; letter-spacing: 0.12em; }
.day { font: 800 clamp(9rem, 48cqi, 22rem) / 0.8 var(--font-heading); letter-spacing: -0.07em; padding-block: 0.12em 0.16em; }
.picture { display: block; min-block-size: 14rem; position: relative; border-block: s(1) solid var(--color-text); background: var(--color-border); }
core-media-image { position: absolute; inset: 0; }
@media (hover: hover) { .poster:hover .more { text-decoration: underline; } }
.words { display: grid; align-content: space-between; gap: s(4); padding: s(6); }
h2 { margin: 0; font: 800 clamp(1.75rem, 1rem + 3cqi, 3.5rem) / 1 var(--font-heading); letter-spacing: -0.025em; text-transform: uppercase; }
.facts { display: flex; flex-wrap: wrap; gap: s(1) s(5); font: 600 1.0625rem var(--font-body); }
.place, .more { display: inline-flex; align-items: center; gap: s(1); }
.more { color: var(--color-primary); font: 600 1rem var(--font-body); }
${linked()}
@wide {
  .poster { grid-template: 1fr 1fr / 0.9fr 1fr; }
  time { grid-row: 1 / 3; }
  .day { font-size: clamp(12rem, 32cqi, 24rem); }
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
