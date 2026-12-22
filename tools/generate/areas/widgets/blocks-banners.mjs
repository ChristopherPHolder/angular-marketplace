/** `blocks/banners`: bands, tiles and boxes that point at something. */
import {
  block,
  load,
  pictured,
  shaded,
  words,
  written,
} from '../families/block.mjs';
import { text } from '../options.mjs';
import { codeParts } from './own/code-image.mjs';

const FIRST = 'promotionMother.list(1)[0].name';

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
        styles: `.banner { position: relative; display: grid; align-items: end; min-block-size: max(var(--hero-height, 0px), clamp(22rem, 56cqi, 36rem)); overflow: hidden; background: var(--color-text); }
core-media-image { position: absolute; inset: 0; }
.words { position: relative; display: grid; justify-items: start; gap: s(5); padding: 0 clamp(calc(var(--space) * 5), 6cqi, calc(var(--space) * 16)) clamp(calc(var(--space) * 6), 5cqi, calc(var(--space) * 12)); ${shaded('s(24)')} color: var(--color-background); --heading-size: clamp(2rem, 1rem + 5cqi, 4.5rem); }`,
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
    },
  };
});

const promoTile = block((at, { offer, code, action }) => {
  const loaded = load(at, {
    promotion: {
      request: "{ filters: { status: 'active' }, sort: 'endsAt', pageSize: 1 }",
      empty: 'There are no promotions right now',
      // All until the same day, so they stay in their order.
      with: "status: 'active', endsAt: '2027-04-20T12:00:00Z'",
    },
  });
  const until = `<time [attr.datetime]="one.endsAt">[[Until {day}|day: (one.endsAt | date)]]</time>`;
  return {
    ...loaded,
    doc: 'The promotion that ends first, as a ticket that stands between other things.',
    options: [...words({ label: 'Have a look', link: 'search/results' })],
    proof: FIRST,
    tests: [
      `  it('says until when, and leaves out a code it doesn’t have', async () => {
    const promotion = promotionMother.build({ status: 'active', code: undefined, endsAt: '2026-04-20T12:00:00Z' });
    mount${at.name}({ design: 'wide', seed: { promotions: [promotion] } });

    expect(await screen.findByText(/Until .*20/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button')).toBeNull();
  });`,
    ],
    designs: {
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
    },
  };
});

const appDownload = block((at, { heading }) => {
  const stores = `<div class="stores">
      @if (options().apple; as address) {
        <a dsButton [coreMarketLink]="address"><ds-icon name="download" /> [[For iPhone and iPad]]</a>
      }
      @if (options().android; as address) {
        <a dsButton variant="secondary" [coreMarketLink]="address"><ds-icon name="download" /> [[For Android]]</a>
      }
    </div>`;
  const STORES = '.stores { display: flex; flex-wrap: wrap; gap: s(3); }';
  return {
    ...written(at),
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
    mount${at.name}();

    expect(await screen.findByRole('link', { name: 'For Android' })).toHaveProperty('href', 'https://example.com/app/android');
    expect(screen.getByRole('img', { name: 'Code that leads to the app' })).toBeInstanceOf(Element);
  });`,
    ],
    designs: {
      'scan a code': {
        doc: 'A code to point a phone at. A phone gets only the buttons.',
        template: `<div class="block">
  @if (squares(); as rows) {
    <svg role="img" aria="Code that leads to the app" [attr.viewBox]="'-2 -2 ' + (rows.length + 4) + ' ' + (rows.length + 4)">
      <path [attr.d]="path()" />
    </svg>
  }
  <div class="words">
    ${heading()}
    ${stores}
    <p class="how"><ds-icon name="camera" /> [[Or point the camera of your phone at the code.]]</p>
  </div>
</div>`,
        styles: `.block { display: grid; gap: s(6); align-items: center; padding: s(6); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: var(--color-text); font-family: var(--font-body); }
/* A camera needs dark squares on light, whatever the theme. */
svg { inline-size: min(100%, 13rem); padding: s(2); border: s(1) solid var(--color-primary); border-radius: calc(var(--radius) * 2); background: white; fill: black; shape-rendering: crispedges; }
.words { display: grid; justify-items: start; gap: s(4); }
${STORES}
.how { display: flex; align-items: center; gap: s(2); margin: 0; color: var(--color-text-muted); }
@narrow { .block { text-align: center; } .words { justify-items: center; } .stores { justify-content: center; } svg, .how { display: none; } }
@wide { .block { grid-template-columns: 13rem 1fr; gap: s(10); padding: s(8) s(10); } }`,
        members: `  protected readonly squares = computed(() => drawCode(this.options().code));
  /** Every dark square, as one line to draw. */
  protected readonly path = computed(() =>
    (this.squares() ?? [])
      .flatMap((row, y) => row.map((isDark, x) => (isDark ? \`M\${x} \${y}h1v1h-1z\` : '')))
      .join(''),
  );`,
      },
    },
  };
});

export const BANNERS = {
  'image-banner': imageBanner,
  'promo-tile': promoTile,
  'app-download': appDownload,
};
