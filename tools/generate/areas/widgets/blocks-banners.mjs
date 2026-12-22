/** `blocks/banners`: bands, tiles and boxes that point at something. */
import { plain } from '../code.mjs';
import {
  block,
  join,
  load,
  pictured,
  words,
  written,
} from '../families/block.mjs';
import { lines, number, text } from '../options.mjs';
import { codeParts } from './own/code-image.mjs';

const ACTIVE = "filters: { status: 'active' }, sort: 'endsAt'";
const running = (count) => ({
  promotion: {
    request: `{ ${ACTIVE}, pageSize: ${count} }`,
    empty: 'There are no promotions right now',
    // All until the same day, so they stay in their order.
    with: "status: 'active', endsAt: '2027-04-20T12:00:00Z'",
  },
});
const FIRST = 'promotionMother.list(1)[0].name';
const LABELS = `{ days: ('days' | text), hours: ('hrs' | text), minutes: ('min' | text), seconds: ('sec' | text) }`;
const countdown = (more = '') =>
  `<ds-countdown${more} [until]="one.endsAt" [labels]="${LABELS}" [label]="'Ends in' | text" />`;

const CLOSE = `<button type="button" class="close" aria="Close" (click)="closed.emit()"><ds-icon name="close" /></button>`;
const CLOSE_LOOK = `.close { flex: none; display: grid; place-items: center; inline-size: 36px; block-size: 36px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; }
.close:focus-visible { outline: 2px solid currentcolor; outline-offset: -2px; }
@media (hover: hover) { .close:hover { background: color-mix(in srgb, currentcolor 15%, transparent); } }
@media (pointer: coarse) { .close { inline-size: 44px; block-size: 44px; } }`;
/** What people can send away stays away until they come back to the market. */
const CLOSING = {
  outputs: [{ name: 'closed', call: 'isClosed.set(true)' }],
  members: '  protected readonly isClosed = signal(false);',
  wrapDesigns: (inside) => `@if (!isClosed()) {
  ${inside}
}`,
};
const goesAway = (
  name,
  more = '',
) => `  it('goes away when somebody closes it', async () => {
    mount${name}();
    await screen.findAllByText(${FIRST});

    await userEvent.click(screen.getByRole('button', { name: 'Close'${more} }));

    expect(screen.queryByText(${FIRST})).toBeNull();
  });`;

const announcementStrip = block((at, { offer, code, action }) => {
  const loaded = load(at, running('this.options.count'));
  const line = (more = '') =>
    `<strong>{{ one | promotionTitle }}</strong> <span>${offer('one')}</span>${more}`;
  const band = `display: flex; align-items: center; min-block-size: 44px; font-family: var(--font-body); font-size: 0.875rem; line-height: 1.4;`;
  return {
    ...loaded,
    ...CLOSING,
    doc: 'A band for the news of the day: the promotions that run right now.',
    options: [
      number('count', 'How many at most', 5, 1, 10),
      number('seconds', 'Seconds for each', 6, 3, 30),
      ...words({ label: 'Have a look', link: 'search/results' }),
    ],
    styles: ':host { display: block; container-type: inline-size; }',
    members: join(loaded.members, CLOSING.members),
    skeleton: 'bar',
    proof: FIRST,
    tests: [
      goesAway(at.name),
      `  it('brings the next one when somebody asks for it', async () => {
    mount${at.name}({ design: 'rotating' });
    const [first, second] = promotionMother.list(2);
    const isShown = (name: string) => !screen.getByText(name).closest('[inert]');
    await screen.findByText(first.name);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(() => isShown(second.name)).toBe(true);
    expect(isShown(first.name)).toBe(false);
  });`,
    ],
    designs: {
      'single line': {
        doc: 'One line in ink, with the one that ends first.',
        template: `@let one = promotions()[0];
<div class="strip">
  <p>
    ${line()}
    @if (options().label) {
      <a [coreMarketLink]="options().link">{{ options().label | text }} <ds-icon name="arrow-right" /></a>
    }
  </p>
  ${CLOSE}
</div>`,
        styles: `.strip { ${band} padding-inline: s(4) s(2); background: var(--color-text); color: var(--color-background); }
p { flex: 1; display: flex; flex-wrap: wrap; justify-content: center; gap: 0 s(3); margin: 0; padding-block: s(2); }
a { display: inline-flex; align-items: center; gap: s(1); color: inherit; font-weight: 600; text-underline-offset: 3px; }
a:focus-visible { outline: 2px solid currentcolor; outline-offset: 2px; }
${CLOSE_LOOK}
@narrow { p { justify-content: flex-start; } }`,
      },
      rotating: {
        doc: 'One after the other rolls into view, like the drum of a slot machine.',
        template: `<div class="strip" blocksBannersTurns #turns="turns" role="region" aria="Announcements" [count]="promotions().length" [seconds]="options().seconds">
  <button type="button" class="close" aria="Previous" (click)="turns.previous()"><ds-icon name="chevron-up" /></button>
  <ul [attr.aria-live]="turns.isPlaying() ? 'off' : 'polite'">
    @for (one of promotions(); track one.id) {
      <li [attr.data-place]="$index === turns.at() ? 'here' : $index < turns.at() ? 'above' : 'below'" [attr.inert]="$index === turns.at() ? null : ''">
        ${line()}
      </li>
    }
  </ul>
  <button type="button" class="close" aria="Next" (click)="turns.next()"><ds-icon name="chevron-down" /></button>
  <button type="button" class="close" [attr.aria-label]="(turns.isPlaying() ? 'Pause' : 'Play') | text" (click)="turns.toggle()"><ds-icon [name]="turns.isPlaying() ? 'pause' : 'play'" /></button>
</div>`,
        styles: `.strip { ${band} gap: s(1); padding-inline: s(2); border-block: 1px solid var(--color-border); background: var(--color-surface); color: var(--color-text); }
ul { flex: 1; display: grid; margin: 0; padding: 0; overflow: hidden; list-style: none; }
li { grid-area: 1 / 1; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 0 s(3); padding-block: s(2.5); transition: translate calc(var(--motion) * 2), opacity calc(var(--motion) * 2); }
li span { color: var(--color-primary); font-weight: 600; }
[data-place='above'] { translate: 0 -100%; opacity: 0; }
[data-place='below'] { translate: 0 100%; opacity: 0; }
${CLOSE_LOOK}`,
      },
      'with countdown': {
        doc: 'A band in the color of the market, with the time that is left.',
        template: `@let one = promotions()[0];
<div class="strip">
  <p class="offer">${offer('one')}</p>
  <p class="name">{{ one | promotionTitle }}</p>
  ${countdown()}
  ${action('secondary')}
</div>`,
        styles: `.strip { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: s(2) s(6); padding: s(3) s(4); background: linear-gradient(100deg, var(--color-primary), color-mix(in oklab, var(--color-primary), var(--color-text) 35%)); color: var(--color-on-primary); font-family: var(--font-body); }
p { margin: 0; }
.offer { font: 700 1.5rem / 1.1 var(--font-heading); letter-spacing: -0.02em; }
ds-countdown { padding: s(1.5) s(4); border-radius: 99px; background: var(--color-surface); }
@narrow { .strip { justify-content: space-between; } .name { order: -1; flex: 1 0 100%; font-size: 0.875rem; } }`,
      },
      'with buttons': {
        doc: 'Two lines, a code to copy and a button to use it.',
        template: `@let one = promotions()[0];
<div class="strip">
  <span class="sign"><ds-icon name="tag" [size]="22" /></span>
  <div class="words">
    <p>${line()}</p>
    @if (one.terms; as terms) {
      <p class="terms">{{ terms }}</p>
    }
  </div>
  <div class="buttons">
    @if (one.code; as code) {
      ${code('code')}
    }
    ${action()}
  </div>
  ${CLOSE}
</div>`,
        styles: `.strip { position: relative; display: flex; align-items: center; gap: s(4); padding: s(3) s(3) s(3) s(4); border: 1px solid color-mix(in srgb, var(--color-primary) 35%, var(--color-border)); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 8%, var(--color-surface)); color: var(--color-text); font: 400 0.9375rem / 1.4 var(--font-body); }
.sign { display: grid; flex: none; place-items: center; inline-size: 44px; block-size: 44px; border-radius: 50%; background: var(--color-primary); color: var(--color-on-primary); }
.words { flex: 1; min-inline-size: 0; }
p { margin: 0; }
.terms { color: var(--color-text-muted); font-size: 0.8125rem; }
.buttons { display: flex; flex-wrap: wrap; align-items: center; gap: s(2); }
${CLOSE_LOOK}
@narrow {
  .strip { flex-wrap: wrap; }
  .words { padding-inline-end: s(10); }
  .buttons { flex: 1 0 100%; }
  .close { position: absolute; inset-block-start: s(2); inset-inline-end: s(2); }
}`,
      },
    },
  };
});

const image = (index, sizes, more = '') =>
  `@if (pictures()[${index}]; as picture) {
    <core-media-image ratio="auto" [picture]="picture" [sizes]="{ phone: '100vw', desktop: '${sizes}' }"${more} />
  }`;

const imageBanner = block((at, { heading, action }) => {
  const feed = pictured(at, 2);
  return {
    ...feed,
    doc: 'A picture with a few words and one button.',
    options: [
      ...words({
        title: 'Have a look around',
        text: 'See what people here have for sale, and save what you like.',
        label: 'Start looking',
        link: 'search/results',
      }),
      ...feed.options,
    ],
    proof: "'Have a look around'",
    tests: [
      `  it('shows the pictures of a market that has its own', async () => {
    mount${at.name}({ options: { pictures: [{ address: 'data:,', shows: 'Our street' }] } });

    expect(await screen.findByAltText('Our street')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByAltText(listingMother.list(1)[0].pictures[0].alt)).toBeNull();
  });`,
      `  it('shows something new from the market until then', async () => {
    mount${at.name}();

    expect(await screen.findByAltText(listingMother.list(1)[0].pictures[0].alt)).toBeInstanceOf(HTMLElement);
  });`,
    ],
    designs: {
      'full width': {
        doc: 'The picture from side to side, with large words at its foot.',
        template: `<div class="banner">
  ${image(0, '100vw')}
  <div class="words">
    ${heading()}
    ${action('secondary')}
  </div>
</div>`,
        styles: `.banner { position: relative; display: grid; align-items: end; min-block-size: clamp(22rem, 56cqi, 36rem); overflow: hidden; background: var(--color-text); }
core-media-image { position: absolute; inset: 0; }
.words { position: relative; display: grid; justify-items: start; gap: s(5); padding: s(24) clamp(calc(var(--space) * 5), 6cqi, calc(var(--space) * 16)) clamp(calc(var(--space) * 6), 5cqi, calc(var(--space) * 12)); background: linear-gradient(transparent, color-mix(in srgb, var(--color-text) 82%, transparent) 65%); color: var(--color-background); --heading-size: clamp(2rem, 1rem + 5cqi, 4.5rem); }`,
      },
      split: {
        doc: 'Half color, half picture, with a slanted cut between them.',
        template: `<div class="banner">
  <div class="words">
    ${heading()}
    ${action('secondary')}
  </div>
  <div class="picture">${image(0, '55vw')}</div>
</div>`,
        styles: `.banner { display: grid; overflow: hidden; border-radius: var(--radius); background: var(--color-primary); color: var(--color-on-primary); }
.words { display: grid; align-content: center; justify-items: start; gap: s(5); padding: s(8) s(6); --heading-size: clamp(1.75rem, 1rem + 3.5cqi, 3.25rem); }
core-media-image { block-size: 100%; }
@narrow { .picture { order: -1; block-size: 15rem; clip-path: polygon(0 0, 100% 0, 100% 84%, 0 100%); } }
@wide {
  .banner { grid-template-columns: 1fr 1.15fr; min-block-size: 24rem; }
  .words { padding: s(12); }
  .picture { clip-path: polygon(14% 0, 100% 0, 100% 100%, 0 100%); }
}`,
      },
      overlay: {
        doc: 'A card that lies half over the edge of the picture.',
        template: `<div class="banner">
  <div class="picture">${image(0, '80vw')}</div>
  <div class="words">
    ${heading()}
    ${action()}
  </div>
</div>`,
        styles: `.banner { display: grid; }
.picture { overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
core-media-image { block-size: 100%; }
.words { z-index: 1; display: grid; justify-items: start; gap: s(4); padding: s(6); border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); box-shadow: var(--shadow); }
@narrow { .picture { block-size: 16rem; } .words { margin: s(-14) s(4) 0; } }
@wide {
  .banner { grid-template-columns: 1fr 20rem 6cqi; grid-template-rows: s(10) minmax(20rem, auto) s(10); }
  .picture { position: relative; grid-area: 1 / 1 / -2 / 3; margin-inline-end: s(24); }
  core-media-image { position: absolute; inset: 0; }
  .words { grid-area: 2 / 2 / -1 / 3; align-content: center; padding: s(8); }
}`,
      },
      framed: {
        doc: 'A picture in an arch, inside a thin frame, with the words around it.',
        template: `<div class="banner">
  ${heading(' centred')}
  <div class="arch">${image(0, '30rem')}</div>
  ${action('secondary')}
</div>`,
        styles: `.banner { position: relative; display: grid; justify-items: center; gap: s(6); padding: s(12) s(6); background: color-mix(in srgb, var(--color-primary) 7%, var(--color-surface)); color: var(--color-text); --heading-size: clamp(1.75rem, 1rem + 3cqi, 3rem); }
.banner::after { position: absolute; inset: s(3); border: 1px solid color-mix(in srgb, var(--color-text) 45%, transparent); pointer-events: none; content: ''; }
.arch { inline-size: min(100%, 26rem); aspect-ratio: 5 / 6; overflow: hidden; border-radius: 50cqi 50cqi 0 0; background: var(--color-border); }
core-media-image { block-size: 100%; }
@wide { .banner { padding-block: s(16); } }`,
      },
      'two images': {
        doc: 'Two pictures of different sizes that overlap, and words in the corner they leave.',
        template: `<div class="banner">
  <div class="large">${image(0, '50vw')}</div>
  <div class="small">${image(1, '30vw')}</div>
  <div class="words">
    ${heading()}
    ${action()}
  </div>
</div>`,
        styles: `.banner { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); color: var(--color-text); }
.large, .small { overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
.large { grid-area: 1 / 1 / 3 / 9; aspect-ratio: 4 / 5; }
.small { grid-area: 2 / 7 / 4 / 13; aspect-ratio: 1; align-self: end; border: s(2) solid var(--color-background); }
core-media-image { block-size: 100%; }
.words { grid-area: 4 / 1 / 5 / 13; display: grid; justify-items: start; gap: s(4); padding-block-start: s(6); --heading-size: clamp(1.75rem, 1rem + 3cqi, 3rem); }
@wide {
  .banner { grid-template-rows: auto s(28); align-items: start; }
  .large { grid-area: 1 / 1 / 3 / 7; aspect-ratio: 5 / 4; }
  .small { grid-area: 1 / 6 / 3 / 9; inline-size: 100%; border-width: s(3); }
  .words { grid-area: 1 / 9 / 2 / 13; align-self: center; padding: 0 0 0 s(8); }
}`,
      },
    },
  };
});

const promoTile = block((at, { offer, code, action }) => {
  const loaded = load(
    at,
    running("this.design === 'stacked' ? this.options.count : 1"),
  );
  const until = `<time [attr.datetime]="one.endsAt">[[Until {day}|day: (one.endsAt | date)]]</time>`;
  return {
    ...loaded,
    doc: 'One promotion as a tile that stands between other things.',
    options: [
      number('count', 'How many in the stack', 4, 2, 6),
      ...words({ label: 'Have a look', link: 'search/results' }),
    ],
    proof: FIRST,
    tests: [
      `  it('says until when, and leaves out a code it doesn’t have', async () => {
    const promotion = promotionMother.build({ status: 'active', code: undefined, endsAt: '2026-04-20T12:00:00Z' });
    mount${at.name}({ design: 'wide', seed: { promotions: [promotion] } });

    expect(await screen.findByText(/Until .*20/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button')).toBeNull();
  });`,
      `  it('leaves out what doesn’t run', async () => {
    const [first, second] = promotionMother.list(2, { status: 'active' });
    mount${at.name}({ design: 'stacked', seed: { promotions: [first, { ...second, status: 'paused' }] } });

    await screen.findByText(first.name);
    expect(screen.queryByText(second.name)).toBeNull();
  });`,
    ],
    designs: {
      square: {
        doc: 'What it gives, as large as the tile allows, on a sun of the market’s color.',
        template: `@let one = promotions()[0];
<a class="tile" [coreMarketLink]="options().link">
  <span class="name">{{ one | promotionTitle }}</span>
  <strong>${offer('one')}</strong>
  <span class="foot">${until} <ds-icon name="arrow-right" [size]="22" /></span>
</a>`,
        styles: `.tile { position: relative; display: grid; grid-template-rows: auto 1fr auto; box-sizing: border-box; max-inline-size: 26rem; aspect-ratio: 1; overflow: hidden; padding: s(5); border-radius: var(--radius); background: color-mix(in srgb, var(--color-primary) 88%, var(--color-text)); color: var(--color-on-primary); font: 500 0.9375rem / 1.4 var(--font-body); text-decoration: none; isolation: isolate; container-type: inline-size; }
.tile::before { position: absolute; z-index: -1; inset: 14% -22% -30% 14%; border-radius: 50%; background: var(--color-primary); transition: scale calc(var(--motion) * 2); content: ''; }
.tile:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }
strong { align-self: center; font: 800 clamp(2.5rem, 24cqi, 6rem) / 0.92 var(--font-heading); letter-spacing: -0.04em; text-wrap: balance; }
.foot { display: flex; align-items: center; justify-content: space-between; }
@media (hover: hover) { .tile:hover::before { scale: 1.12; } }`,
      },
      wide: {
        doc: 'A ticket: a stub to tear off, and the small print beside it.',
        template: `@let one = promotions()[0];
<div class="ticket">
  <strong class="stub">${offer('one')}</strong>
  <div class="rest">
    <h3>{{ one | promotionTitle }}</h3>
    <p>
      ${until}
      @if (one.terms; as terms) { <span>{{ terms }}</span> }
    </p>
    <div class="buttons">
      @if (one.code; as code) { ${code('code')} }
      ${action('secondary')}
    </div>
  </div>
</div>`,
        styles: `.ticket { --hole: s(2.5); display: grid; border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); font: 400 0.875rem / 1.5 var(--font-body); filter: drop-shadow(0 1px 1px color-mix(in srgb, var(--color-text) 25%, transparent)); }
.stub { display: grid; place-items: center; padding: s(6) s(5); border-radius: var(--radius) var(--radius) 0 0; background: var(--color-primary); color: var(--color-on-primary); font: 800 clamp(1.75rem, 7cqi, 2.75rem) / 1 var(--font-heading); text-align: center; text-wrap: balance; mask: radial-gradient(circle var(--hole) at 0 100%, transparent 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle var(--hole) at 100% 100%, transparent 97%, #000) right / 51% 100% no-repeat; }
.rest { padding: s(5) s(6); border-block-start: 2px dashed var(--color-border); mask: radial-gradient(circle var(--hole) at 0 0, transparent 97%, #000) left / 51% 100% no-repeat, radial-gradient(circle var(--hole) at 100% 0, transparent 97%, #000) right / 51% 100% no-repeat; }
h3 { margin: 0; font: 600 1.25rem / 1.25 var(--font-heading); }
p { display: grid; margin: s(1) 0 s(4); color: var(--color-text-muted); }
.buttons { display: flex; flex-wrap: wrap; gap: s(2); }
@container (width >= 30rem) {
  .ticket { grid-template-columns: minmax(9rem, 2fr) 5fr; }
  .stub { border-radius: var(--radius) 0 0 var(--radius); mask: radial-gradient(circle var(--hole) at 100% 0, transparent 97%, #000) top / 100% 51% no-repeat, radial-gradient(circle var(--hole) at 100% 100%, transparent 97%, #000) bottom / 100% 51% no-repeat; }
  .rest { border-block-start: 0; border-inline-start: 2px dashed var(--color-border); mask: radial-gradient(circle var(--hole) at 0 0, transparent 97%, #000) top / 100% 51% no-repeat, radial-gradient(circle var(--hole) at 0 100%, transparent 97%, #000) bottom / 100% 51% no-repeat; }
}`,
      },
      tall: {
        doc: 'A poster: the offer runs up the side, and everything else stands at the foot.',
        template: `@let one = promotions()[0];
<div class="poster">
  <strong>${offer('one')}</strong>
  <div class="foot">
    <h3>{{ one | promotionTitle }}</h3>
    <p>${until}</p>
    ${action()}
  </div>
</div>`,
        styles: `.poster { display: grid; grid-template-columns: auto 1fr; box-sizing: border-box; max-inline-size: 22rem; min-block-size: 30rem; overflow: hidden; border: 1px solid var(--color-border); border-radius: var(--radius); background: repeating-linear-gradient(-45deg, transparent 0 s(3), color-mix(in srgb, var(--color-primary) 9%, transparent) s(3) s(6)), var(--color-surface); color: var(--color-text); font-family: var(--font-body); }
strong { padding: s(5) s(3); background: var(--color-text); color: var(--color-background); font: 800 clamp(2.25rem, 13cqi, 3.5rem) / 1 var(--font-heading); letter-spacing: -0.03em; writing-mode: vertical-rl; rotate: 180deg; }
.foot { align-self: end; display: grid; justify-items: start; gap: s(3); padding: s(5); background: linear-gradient(transparent, var(--color-surface) 30%); }
h3 { margin: 0; font: 600 1.625rem / 1.15 var(--font-heading); overflow-wrap: anywhere; }
p { margin: 0; color: var(--color-text-muted); font-size: 0.875rem; }`,
      },
      stacked: {
        doc: 'All that run right now as a pile of cards. Each comes forward when it is touched.',
        template: `<ul [style.--count]="promotions().length">
  @for (one of promotions(); track one.id) {
    <li [style.--at]="$index">
      <a [coreMarketLink]="options().link">
        <strong>${offer('one')}</strong>
        <span>{{ one | promotionTitle }}</span>
        ${until}
      </a>
    </li>
  }
</ul>`,
        styles: `ul { display: grid; margin: 0; padding: s(2); list-style: none; }
li { transition: translate var(--motion); }
li + li { margin-block-start: s(-6); }
a { display: grid; grid-template-columns: 1fr auto; gap: 0 s(4); min-block-size: 5.5rem; padding: s(4) s(5) s(9); border-radius: calc(var(--radius) * 2) calc(var(--radius) * 2) 0 0; background: color-mix(in oklab, var(--color-primary), var(--color-surface) calc(55% + var(--at) / var(--count) * 40%)); color: var(--color-text); font: 500 0.9375rem / 1.4 var(--font-body); text-decoration: none; box-shadow: 0 -6px 18px color-mix(in srgb, var(--color-text) 14%, transparent); }
li:first-child a { background: var(--color-primary); color: var(--color-on-primary); }
li:last-child a { padding-block-end: s(5); border-radius: calc(var(--radius) * 2); }
strong { font: 700 1.5rem / 1.15 var(--font-heading); }
span { grid-row: 2; }
time { grid-area: 1 / 2 / 3; align-self: start; font-size: 0.8125rem; }
a:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }
li:focus-within { translate: 0 s(-3); }
@media (hover: hover) { li:hover { translate: 0 s(-3); } }`,
      },
    },
  };
});

const FLOATING = `/**
 * Lifts its element above the page, whatever is around it there. It takes no
 * room in the page, so nothing moves when it comes or goes. The server doesn't
 * show it: what covers a page can wait until the page works.
 */
@Directive({ selector: '[blocksFloating]', host: { popover: 'manual' } })
export class StickyBannerFloating {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => element.showPopover?.());
  }
}`;

const stickyBanner = block((at, { offer, code, action }) => {
  const loaded = load(at, running(1));
  const place = `position: fixed; box-sizing: border-box; margin: 0; border: 0; color: var(--color-text); font-family: var(--font-body);`;
  const bottom =
    'calc(var(--frame-bottom, 0px) + var(--frame-safe-bottom, env(safe-area-inset-bottom)))';
  const comes = (from) => `@moving {
  [blocksFloating] { transition: translate calc(var(--motion) * 2), opacity calc(var(--motion) * 2); }
  @starting-style { [blocksFloating]:popover-open { translate: ${from}; opacity: 0; } }
}`;
  return {
    ...loaded,
    ...CLOSING,
    doc: 'A promotion that stays in view while somebody looks around, until they close it.',
    options: words({ label: 'Have a look', link: 'search/results' }),
    styles: ':host { display: contents; }',
    parts: [plain('StickyBannerFloating', FLOATING, { isPrivate: true })],
    // It never takes room, and neither does waiting for it.
    skeleton: { template: '<span hidden></span>', styles: '' },
    proof: FIRST,
    tests: [
      // What floats is closed until the browser opens it, and jsdom can't.
      goesAway(at.name, ', hidden: true'),
      `  it('opens the tab at the side on request', async () => {
    mount${at.name}({ design: 'side-tab' });
    const tab = await screen.findByRole('button', { expanded: false, hidden: true });

    await userEvent.click(tab);

    expect(tab.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('link', { name: 'Have a look', hidden: true }).closest('[inert]')).toBeNull();
  });`,
    ],
    designs: {
      'bottom bar': {
        doc: 'A bar over the whole width, above the menu of a phone.',
        template: `@let one = promotions()[0];
<div class="bar" blocksFloating role="region" [attr.aria-label]="one | promotionTitle">
  <p><strong>${offer('one')}</strong> <span>{{ one | promotionTitle }}</span></p>
  ${countdown(' class="left"')}
  ${action()}
  ${CLOSE}
</div>`,
        styles: `.bar { ${place} inset: auto 0 ${bottom}; display: none; align-items: center; justify-content: center; gap: s(2) s(5); inline-size: 100%; max-inline-size: none; padding: s(2.5) s(4); border-block-start: 3px solid var(--color-primary); background: var(--color-surface); box-shadow: var(--shadow); }
.bar:popover-open { display: flex; }
p { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 s(3); margin: 0; }
strong { font: 700 1.125rem / 1.2 var(--font-heading); }
${CLOSE_LOOK}
@media (width < 40rem) { p { flex: 1; font-size: 0.8125rem; } .left { display: none; } .bar { gap: s(2); padding-inline: s(4) s(1); } }
${comes('0 100%')}`,
      },
      'corner card': {
        doc: 'A small card in the corner, with the code and the time that is left.',
        template: `@let one = promotions()[0];
<div class="card" blocksFloating role="region" [attr.aria-label]="one | promotionTitle">
  <div class="top">
    <strong>${offer('one')}</strong>
    ${CLOSE}
  </div>
  <div class="rest">
    <p>{{ one | promotionTitle }}</p>
    ${countdown()}
    @if (one.code; as code) { ${code('code')} }
    ${action()}
  </div>
</div>`,
        styles: `.card { ${place} inset: auto s(4) calc(${bottom} + s(4)) auto; inline-size: min(19rem, calc(100vw - s(8))); overflow: hidden; padding: 0; border-radius: calc(var(--radius) * 2); background: var(--color-surface); box-shadow: var(--shadow), 0 12px 32px color-mix(in srgb, var(--color-text) 22%, transparent); }
.top { display: flex; align-items: flex-start; justify-content: space-between; padding: s(6) s(2) s(5) s(5); background: radial-gradient(circle at 85% 120%, color-mix(in srgb, var(--color-on-primary) 28%, transparent) 0 30%, transparent 31%), var(--color-primary); color: var(--color-on-primary); }
strong { font: 800 1.75rem / 1.05 var(--font-heading); }
.top .close { margin-block-start: s(-3); }
.rest { display: grid; justify-items: start; gap: s(3); padding: s(4) s(5) s(5); }
p { margin: 0; font-weight: 600; }
${CLOSE_LOOK}
${comes('0 s(8)')}`,
      },
      'side tab': {
        doc: 'Only a tab at the side of the screen. What it says slides out when somebody asks.',
        template: `@let one = promotions()[0];
<div class="side" blocksFloating [class.open]="isOpen()">
  <button type="button" class="tab" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
    <ds-icon name="gift" /> <span>${offer('one')}</span>
  </button>
  <div class="panel" [attr.inert]="isOpen() ? null : ''">
    <h3>{{ one | promotionTitle }}</h3>
    @if (one.terms; as terms) { <p>{{ terms }}</p> }
    @if (one.code; as code) { ${code('code')} }
    ${action()}
    <button type="button" dsButton variant="ghost" size="small" (click)="closed.emit()">[[Don’t show this again]]</button>
  </div>
</div>`,
        styles: `.side { ${place} inset: 30% 0 auto auto; display: none; align-items: flex-start; max-inline-size: 100vw; padding: 0; overflow: visible; background: none; translate: 17rem 0; transition: translate calc(var(--motion) * 1.5); }
.side:popover-open { display: flex; }
.side.open { translate: 0 0; }
.tab { display: flex; align-items: center; gap: s(2); padding: s(4) s(2.5); border: 0; border-radius: var(--radius) 0 0 var(--radius); background: var(--color-primary); color: var(--color-on-primary); font: 600 0.9375rem / 1.2 var(--font-body); writing-mode: vertical-rl; cursor: pointer; box-shadow: var(--shadow); }
.tab:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }
@media (pointer: coarse) { .tab { min-inline-size: 44px; } }
.panel { display: grid; justify-items: start; gap: s(3); box-sizing: border-box; inline-size: 17rem; padding: s(5); background: var(--color-surface); box-shadow: var(--shadow); }
h3 { margin: 0; font: 600 1.25rem / 1.25 var(--font-heading); }
p { margin: 0; color: var(--color-text-muted); font-size: 0.875rem; }
:host-context([dir='rtl']) .side { translate: -17rem 0; }
:host-context([dir='rtl']) .side.open { translate: 0 0; }`,
        host: "{ '(keydown.escape)': 'isOpen.set(false)' }",
        members: '  protected readonly isOpen = signal(false);',
      },
    },
  };
});

const categoryBanner = block((at, { to }) => {
  const loaded = load(at, {
    category: {
      named: 'chosen',
      request: `{ filters: { status: 'visible', ...(this.options.category ? { name: this.options.category } : { featured: 'true' }) }, pageSize: 1 }`,
      empty: 'There is no such category yet',
    },
  });
  const inside = `  private readonly category = computed(() =>
    this.chosen.hasValue() ? this.chosen.value()?.items[0] : undefined,
  );
  private readonly insidePage = this.store.categories(() => {
    const category = this.category();
    return category && { filters: { status: 'visible', parentId: category.id }, pageSize: 8 };
  });
  /** What the category is divided in. */
  protected readonly inside = computed(() =>
    this.insidePage.hasValue() ? (this.insidePage.value()?.items ?? []) : [],
  );
  private readonly wantedPage = this.store.listings(() => {
    const category = this.category();
    return category && this.design === 'with-top-sellers'
      ? { filters: { status: 'live', categoryId: category.id }, sort: '-favorites', pageSize: 4 }
      : undefined;
  });
  /** Nothing yet while they load. */
  protected readonly wanted = computed(() =>
    this.wantedPage.error() ? [] : this.wantedPage.hasValue() ? this.wantedPage.value()?.items : undefined,
  );`;
  const picture = (sizes) => `@if (one.picture; as picture) {
    <core-media-image ratio="auto" [picture]="picture" [sizes]="{ phone: '100vw', desktop: '${sizes}' }" />
  }`;
  return {
    ...loaded,
    doc: 'The way into one category: its picture, what it is divided in and what people want most.',
    options: [
      text('category', 'Name of the category, or empty for a featured one', ''),
      lines('spots', 'Where the pins go, as two percentages: 20 60', [
        '22 34',
        '58 22',
        '74 62',
        '34 72',
        '88 34',
        '12 78',
        '50 48',
        '64 84',
      ]),
    ],
    inputs: [
      ...loaded.inputs,
      { name: 'inside', type: 'readonly Category[]', value: 'inside()' },
      {
        name: 'wanted',
        type: 'readonly Listing[] | undefined',
        value: 'wanted()',
      },
    ],
    members: inside,
    mount: {
      seed: {
        ...loaded.mount.seed,
        value: `{ categories: [garden, chairs], listings: [bench] }`,
      },
      repository: 'CategoryRepositoryFake',
      emptySeed: '{ categories: [] }',
      fixtures: `const garden = categoryMother.build({ id: 'demo:1', status: 'visible', name: 'Garden', featured: true, parentId: undefined });
const chairs = categoryMother.build({ id: 'demo:2', status: 'visible', name: 'Chairs', featured: false, parentId: 'demo:1' });
const bench = listingMother.build({ status: 'live', title: 'Oak bench', categoryId: 'demo:1' });`,
    },
    testing: [
      ...loaded.testing,
      'entities/listing/testing',
      'entities/listing/data-access',
    ],
    proof: "'Garden'",
    tests: [
      `  it.each(['with-chips', 'with-image-map'])('leads to what is inside as “%s”', async (design) => {
    mount${at.name}({ design });

    expect(await screen.findByRole('link', { name: 'Chairs' })).toHaveProperty(
      'pathname',
      '/wheels/discovery/categories/category/demo:2',
    );
  });`,
      `  it('shows what people save most of it', async () => {
    mount${at.name}({ design: 'with-top-sellers' });

    expect(await screen.findByRole('link', { name: /Oak bench/ })).toBeInstanceOf(HTMLElement);
  });`,
    ],
    designs: {
      'with chips': {
        doc: 'The name across the picture, and everything inside as chips below it.',
        template: `@let one = chosen()[0];
<div class="banner">
  <a class="picture" ${to('category', 'one')}>
    ${picture('70vw')}
    <h2>{{ one | categoryTitle }}</h2>
  </a>
  @if (inside().length) {
    <ul>
      @for (part of inside(); track part.id) {
        <li><a ${to('category', 'part')}>{{ part | categoryTitle }}</a></li>
      }
    </ul>
  }
</div>`,
        styles: `.banner { display: grid; }
.picture { position: relative; display: grid; place-items: center; min-block-size: clamp(13rem, 34cqi, 22rem); overflow: hidden; border-radius: calc(var(--radius) * 2); background: var(--color-text); text-decoration: none; }
core-media-image { position: absolute; inset: 0; transition: scale calc(var(--motion) * 3); }
.picture::after { position: absolute; inset: 0; background: color-mix(in srgb, var(--color-text) 42%, transparent); content: ''; }
h2 { position: relative; z-index: 1; margin: 0; padding: s(4); color: var(--color-background); font: 700 clamp(2.25rem, 9cqi, 5.5rem) / 1 var(--font-heading); letter-spacing: -0.03em; text-align: center; text-wrap: balance; }
.picture:focus-visible { outline: 3px solid var(--color-focus); outline-offset: 2px; }
@media (hover: hover) { .picture:hover core-media-image { scale: 1.04; } }
ul { z-index: 1; display: flex; flex-wrap: wrap; justify-content: center; gap: s(2); margin: s(-5) s(4) 0; padding: 0; list-style: none; }
li a { display: grid; align-items: center; min-block-size: 40px; padding-inline: s(4); border: 1px solid var(--color-border); border-radius: 99px; background: var(--color-surface); color: var(--color-text); font: 600 0.875rem var(--font-body); text-decoration: none; box-shadow: var(--shadow); }
li a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
@media (hover: hover) { li a:hover { border-color: var(--color-primary); color: var(--color-primary); } }
@media (pointer: coarse) { li a { min-block-size: 44px; } }`,
      },
      'with image map': {
        doc: 'Pins on the picture lead to the parts of the category. A phone lists their names below.',
        template: `@let one = chosen()[0];
<h2><a ${to('category', 'one')}>{{ one | categoryTitle }}</a></h2>
<div class="map">
  <div class="picture">${picture('80vw')}</div>
  <ol>
    @for (part of inside(); track part.id) {
      <li [class.end]="(spots()[$index % spots().length]?.x ?? 0) > 70" [style.inset-inline-start.%]="spots()[$index % spots().length]?.x" [style.inset-block-start.%]="spots()[$index % spots().length]?.y">
        <a ${to('category', 'part')}><span class="pin" aria-hidden="true">{{ $index + 1 }}</span> <span class="name">{{ part | categoryTitle }}</span></a>
      </li>
    }
  </ol>
</div>`,
        styles: `h2 { margin: 0 0 s(4); font: 600 clamp(1.5rem, 4cqi, 2.25rem) / 1.2 var(--font-heading); }
h2 a { color: var(--color-text); text-decoration: none; }
.map { position: relative; container-type: inline-size; }
.picture { aspect-ratio: 16 / 8; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
core-media-image { block-size: 100%; }
ol { margin: 0; padding: 0; list-style: none; }
ol a { display: flex; align-items: center; gap: s(2); color: var(--color-text); font: 600 0.875rem / 1.3 var(--font-body); text-decoration: none; }
.pin { display: grid; flex: none; place-items: center; inline-size: 28px; block-size: 28px; border: 2px solid var(--color-surface); border-radius: 50%; background: var(--color-primary); color: var(--color-on-primary); font-size: 0.8125rem; box-shadow: 0 0 0 s(1.5) color-mix(in srgb, var(--color-primary) 30%, transparent); }
ol a:focus-visible { border-radius: 99px; outline: 2px solid var(--color-focus); outline-offset: 2px; }
@narrow {
  .picture { aspect-ratio: 4 / 3; }
  ol { display: grid; grid-template-columns: 1fr 1fr; gap: s(4); margin-block-start: s(4); }
}
@wide {
  li { position: absolute; translate: -14px -14px; }
  li.end { translate: calc(-100% + 14px) -14px; }
  li.end a { flex-direction: row-reverse; padding-inline: s(3) 0; }
  ol a { padding-inline-end: s(3); border-radius: 99px; background: var(--color-surface); box-shadow: var(--shadow); }
}`,
        members: `  /** Texts such as "20 60", as places on the picture. */
  protected readonly spots = computed(() =>
    this.options()
      .spots.map((spot) => spot.split(/\\s+/).map(Number))
      .filter(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100)
      .map(([x, y]) => ({ x, y })),
  );`,
      },
      'with top sellers': {
        doc: 'The category on one side, and a chart of what people save most on the other.',
        template: `@let one = chosen()[0];
<div class="banner">
  <a class="picture" ${to('category', 'one')}>
    ${picture('40vw')}
    <h2>{{ one | categoryTitle }} <ds-icon name="arrow-right" /></h2>
  </a>
  @if (!wanted() || wanted()?.length) {
    <div class="chart">
      <h3>[[What people save most]]</h3>
      <ol>
        @for (listing of wanted(); track listing.id) {
          <li>
            <a ${to('listing', 'listing')}>
              @if (listing.pictures[0]; as picture) {
                <core-media-image ratio="1" [picture]="picture" [sizes]="{ phone: '20vw', desktop: '5rem' }" />
              }
              <span class="name">{{ listing | listingTitle }}</span>
              <span class="price">{{ listing.price | money }}</span>
            </a>
          </li>
        } @empty {
          @for (row of [1, 2, 3, 4]; track row) {
            <li><ds-skeleton shape="block" height="3.5rem" /></li>
          }
        }
      </ol>
    </div>
  }
</div>`,
        styles: `.banner { display: grid; overflow: hidden; border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); font-family: var(--font-body); }
.picture { position: relative; display: grid; align-items: end; min-block-size: 14rem; overflow: hidden; background: var(--color-text); color: var(--color-background); text-decoration: none; }
.picture core-media-image { position: absolute; inset: 0; }
h2 { position: relative; margin: 0; padding: s(12) s(5) s(5); background: linear-gradient(transparent, color-mix(in srgb, var(--color-text) 80%, transparent)); font: 600 clamp(1.5rem, 4cqi, 2.25rem) / 1.15 var(--font-heading); }
.chart { padding: s(5); }
h3 { margin: 0 0 s(3); color: var(--color-text-muted); font: 600 0.8125rem var(--font-body); letter-spacing: 0.08em; text-transform: uppercase; }
ol { margin: 0; padding: 0; list-style: none; counter-reset: place; }
li + li { border-block-start: 1px solid var(--color-border); }
li a { display: grid; grid-template-columns: 1.5rem 3.5rem 1fr auto; align-items: center; gap: s(3); padding-block: s(2.5); color: inherit; text-decoration: none; counter-increment: place; }
li a::before { color: var(--color-primary); font: 700 1.5rem var(--font-heading); content: counter(place); }
li core-media-image { border-radius: var(--radius); }
li ds-skeleton { margin-block: s(2.5); }
.name { overflow: hidden; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: -2px; }
@media (hover: hover) { li a:hover .name { text-decoration: underline; } }
@wide { .banner:has(.chart) { grid-template-columns: 2fr 3fr; } .chart { padding: s(6) s(8); } }`,
      },
    },
  };
});

const appDownload = block((at, { heading }) => {
  const loaded = load(at, {
    listing: {
      optional: true,
      request: `this.design === 'phone-preview' ? { filters: { status: 'live' }, sort: '-publishedAt', pageSize: 4 } : undefined`,
    },
  });
  const stores = `<div class="stores">
      @if (options().apple; as address) {
        <a dsButton [href]="address" target="_blank" rel="noopener"><ds-icon name="download" /> [[For iPhone and iPad]]</a>
      }
      @if (options().android; as address) {
        <a dsButton variant="secondary" [href]="address" target="_blank" rel="noopener"><ds-icon name="download" /> [[For Android]]</a>
      }
    </div>`;
  const STORES = '.stores { display: flex; flex-wrap: wrap; gap: s(3); }';
  return {
    ...loaded,
    doc: 'Where to get the app of the market.',
    options: [
      ...words({
        title: 'Take the market with you',
        text: 'Everything you saved, and a message as soon as somebody answers.',
      }),
      text(
        'apple',
        'Address of the app for iPhone',
        'https://example.com/app/ios',
      ),
      text(
        'android',
        'Address of the app for Android',
        'https://example.com/app/android',
      ),
      text('code', 'Address in the code to scan', 'https://example.com/app'),
    ],
    parts: codeParts('AppDownloadCode'),
    proof: "'Take the market with you'",
    tests: [
      `  it('leaves out a store the app isn’t in', async () => {
    mount${at.name}({ options: { android: '' } });

    expect(await screen.findByRole('link', { name: 'For iPhone and iPad' })).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link', { name: 'For Android' })).toBeNull();
  });`,
      `  it('has a link beside the code, for the phone somebody holds already', async () => {
    mount${at.name}({ design: 'scan-a-code' });

    expect(await screen.findByRole('link', { name: 'Get the app' })).toHaveProperty('href', 'https://example.com/app');
    expect(screen.getByRole('img', { name: 'Code that leads to the app' })).toBeInstanceOf(Element);
  });`,
    ],
    designs: {
      'store buttons': {
        doc: 'Words and buttons in front of rings that spread like a signal.',
        template: `<div class="block">
  <span class="sign" aria-hidden="true"><ds-icon name="download" [size]="34" /></span>
  ${heading(' centred')}
  ${stores}
</div>`,
        styles: `.block { position: relative; display: grid; justify-items: center; gap: s(5); overflow: hidden; padding: s(12) s(5); border-radius: calc(var(--radius) * 2); background: repeating-radial-gradient(circle at 50% s(18), transparent 0 s(14), color-mix(in srgb, var(--color-primary) 12%, transparent) s(14) calc(s(14) + 1.5px)), color-mix(in srgb, var(--color-primary) 7%, var(--color-surface)); color: var(--color-text); }
.sign { display: grid; place-items: center; inline-size: 4.5rem; block-size: 4.5rem; border-radius: 1.25rem; background: var(--color-primary); color: var(--color-on-primary); box-shadow: var(--shadow); }
${STORES}
.stores { justify-content: center; }`,
      },
      'scan a code': {
        doc: 'A code to point a phone at, with a link for people who are on that phone.',
        template: `<div class="block">
  @if (squares(); as rows) {
    <svg role="img" aria="Code that leads to the app" [attr.viewBox]="'-2 -2 ' + (rows.length + 4) + ' ' + (rows.length + 4)">
      <path [attr.d]="path()" />
    </svg>
  }
  <div class="words">
    ${heading()}
    <p class="how"><ds-icon name="camera" /> [[Point the camera of your phone at the code.]]</p>
    <a dsLink look="standalone" [href]="options().code" target="_blank" rel="noopener">[[Get the app]]</a>
  </div>
</div>`,
        styles: `.block { display: grid; gap: s(6); align-items: center; padding: s(6); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); font-family: var(--font-body); }
/* A camera needs dark squares on light, whatever the theme. */
svg { inline-size: min(100%, 13rem); padding: s(2); border: s(1) solid var(--color-primary); border-radius: calc(var(--radius) * 2); background: white; fill: black; shape-rendering: crispedges; }
.words { display: grid; justify-items: start; gap: s(4); }
.how { display: flex; align-items: center; gap: s(2); margin: 0; color: var(--color-text-muted); }
@wide { .block { grid-template-columns: 13rem 1fr; gap: s(10); padding: s(8) s(10); } }`,
        members: `  protected readonly squares = computed(() => drawCode(this.options().code));
  /** Every dark square, as one line to draw. */
  protected readonly path = computed(() =>
    (this.squares() ?? [])
      .flatMap((row, y) => row.map((isDark, x) => (isDark ? \`M\${x} \${y}h1v1h-1z\` : '')))
      .join(''),
  );`,
      },
      'phone preview': {
        doc: 'A phone that shows what is new in the market, and the buttons beside it.',
        template: `<div class="block">
  <div class="words">
    ${heading()}
    ${stores}
  </div>
  <div class="phone" aria-hidden="true">
    <div class="screen">
      <span class="bar"></span>
      @for (listing of listings(); track listing.id) {
        <span class="card">
          @if (listing.pictures[0]; as picture) {
            <core-media-image ratio="1" [picture]="picture" [sizes]="{ phone: '30vw', desktop: '9rem' }" />
          }
          {{ listing.price | money }}
        </span>
      }
    </div>
  </div>
</div>`,
        styles: `.block { display: grid; gap: s(8); overflow: hidden; padding: s(8) s(6) 0; border-radius: calc(var(--radius) * 2); background: linear-gradient(160deg, var(--color-primary), color-mix(in oklab, var(--color-primary), var(--color-text) 45%)); color: var(--color-on-primary); --heading-size: clamp(1.75rem, 1rem + 3cqi, 2.75rem); }
.words { display: grid; align-content: center; justify-items: start; gap: s(6); }
${STORES}
.stores a:first-child { background: var(--color-text); color: var(--color-background); }
.phone { justify-self: center; box-sizing: border-box; inline-size: 15rem; block-size: 19rem; padding: s(2.5) s(2.5) 0; border-radius: 2rem 2rem 0 0; background: var(--color-text); box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-on-primary) 45%, transparent), var(--shadow); }
.screen { display: grid; grid-template-columns: 1fr 1fr; align-content: start; gap: s(2.5); block-size: 100%; box-sizing: border-box; overflow: hidden; padding: s(3); border-radius: 1.4rem 1.4rem 0 0; background: var(--color-background); color: var(--color-text); font: 600 0.75rem / 1.6 var(--font-body); }
.bar { grid-column: 1 / -1; justify-self: center; inline-size: 4rem; block-size: s(3); margin-block-end: s(2); border-radius: 99px; background: var(--color-text); }
.card { display: grid; }
.card core-media-image { border-radius: var(--radius); }
@wide { .block { grid-template-columns: 1fr auto; padding: s(10) s(16) 0 s(12); } .words { padding-block-end: s(10); } .phone { rotate: 5deg; translate: 0 s(4); } }`,
      },
    },
  };
});

const signInNudge = block((at, { heading, action }) => {
  const base = written(at);
  const reasons = `@for (reason of options().reasons; track reason) {
        <li><ds-icon name="check" /> {{ reason | text }}</li>
      }`;
  return {
    ...base,
    doc: 'Why it is worth having an account. People who are signed in don’t see it.',
    injects: '  protected readonly session = inject(Session);',
    host: "{ '[hidden]': 'session.isSignedIn()' }",
    options: [
      ...words({
        title: 'Keep what you like',
        text: 'Sign in, and find it again on every device.',
        label: 'Sign in',
        link: 'sign-in',
      }),
      lines('reasons', 'What it is good for', [
        'Save what you want to see again',
        'Follow sellers you like',
        'Hear about it when a price drops',
      ]),
    ],
    skeleton: 'bar',
    wrapDesigns: (inside) => `@if (!session.isSignedIn()) {
  ${inside}
}`,
    proof: "'Keep what you like'",
    tests: [
      `  it('leaves people alone who are signed in', async () => {
    mount${at.name}();
    await screen.findByText('Keep what you like');

    signIn();

    await expect.poll(() => screen.queryByText('Keep what you like')).toBeNull();
  });`,
    ],
    testing: [...base.testing, 'core/session/testing'],
    designs: {
      inline: {
        doc: 'One quiet line that fits between other things.',
        template: `<p class="line">
  <ds-icon name="heart" />
  <strong>{{ options().title | text }}</strong>
  <span>{{ options().text | text }}</span>
  <a dsLink look="standalone" [coreMarketLink]="options().link">{{ options().label | text }}</a>
</p>`,
        styles: `.line { display: flex; flex-wrap: wrap; align-items: center; gap: s(1) s(3); margin: 0; padding: s(3) 0; border-block: 1px solid var(--color-border); color: var(--color-text); font: 400 0.9375rem / 1.5 var(--font-body); }
ds-icon { color: var(--color-primary); }
span { color: var(--color-text-muted); }
@wide { a { margin-inline-start: auto; } }`,
      },
      card: {
        doc: 'A card with everything an account is good for.',
        template: `<div class="card">
  <span class="sign" aria-hidden="true"><ds-icon name="user" [size]="30" /></span>
  ${heading(' centred')}
  <ul>
      ${reasons}
  </ul>
  ${action()}
</div>`,
        styles: `.card { display: grid; justify-items: center; gap: s(5); max-inline-size: 24rem; margin: s(9) auto 0; padding: 0 s(6) s(7); border: 1px solid var(--color-border); border-radius: calc(var(--radius) * 2); background: var(--color-surface); color: var(--color-text); font-family: var(--font-body); box-shadow: var(--shadow); }
.sign { display: grid; place-items: center; inline-size: 4.5rem; block-size: 4.5rem; margin-block-start: -2.25rem; border: s(1.5) solid var(--color-background); border-radius: 50%; background: var(--color-primary); color: var(--color-on-primary); }
ul { display: grid; gap: s(2.5); margin: 0; padding: 0; list-style: none; }
li { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: s(3); }
li ds-icon { color: var(--color-success); }`,
      },
      bar: {
        doc: 'A band over the full width, with the reasons beside each other.',
        template: `<div class="bar">
  <h2>{{ options().title | text }}</h2>
  <ul>
      ${reasons}
  </ul>
  ${action('secondary')}
</div>`,
        styles: `.bar { display: grid; gap: s(4) s(8); align-items: center; padding: s(6) s(5); border-radius: var(--radius); background: var(--color-primary); color: var(--color-on-primary); font: 400 0.9375rem / 1.4 var(--font-body); }
h2 { margin: 0; font: 700 1.5rem / 1.15 var(--font-heading); }
ul { display: flex; flex-wrap: wrap; gap: s(2) s(6); margin: 0; padding: 0; list-style: none; }
li { display: flex; align-items: center; gap: s(2); }
@narrow { ul { display: grid; } }
@container (width >= 56rem) { .bar { grid-template-columns: auto 1fr auto; padding: s(5) s(8); } ul { justify-content: center; } }`,
      },
    },
  };
});

export const BANNERS = {
  'announcement-strip': announcementStrip,
  'image-banner': imageBanner,
  'promo-tile': promoTile,
  'sticky-banner': stickyBanner,
  'category-banner': categoryBanner,
  'app-download': appDownload,
  'sign-in-nudge': signInNudge,
};
