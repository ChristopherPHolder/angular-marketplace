/** What people look at: pictures, things from all sides, videos, plans, maps, sizes and months. */
import { camel } from '../../names.mjs';
import { plain } from '../code.mjs';
import { number, quote } from '../options.mjs';
import { about, several } from './about.mjs';
import {
  BOX,
  MUTED,
  PLAIN_LIST,
  SMALL_HEADING,
  boxes,
  dress,
  family,
} from './dress.mjs';
import { attributesOf, rowsFrom } from './rows.mjs';

const cells = (row) => row.split('|').map((cell) => cell.trim());

const PICTURE_ROWS = 'src:Address|alt:What one sees';

/**
 * The pictures of the listing a page is about, of several things such as
 * reviews, or those in an attribute of its own: `<address> | <what one sees>`.
 */
function picturesFrom(at, say) {
  const { of } = say;
  if (say.attribute) {
    const feed = rowsFrom(
      at,
      { columns: PICTURE_ROWS, ...say },
      'shots',
      'Shot',
    );
    return {
      ...feed,
      inputs: [],
      base: { ...feed.base, inputs: [] },
      members: `${feed.members}
  protected readonly pictures = computed((): readonly Picture[] =>
    this.shots().map((shot) => ({ ...shot, width: 960, height: 720 })),
  );`,
      first: quote(cells(say.rows[0])[1]),
      count: say.rows.length,
    };
  }
  if (!of) {
    return {
      base: {
        ...about(at, 'listing', {
          isEmpty: '!pictures().length',
          empty: say.empty ?? 'There are no pictures yet',
          without: 'pictures: []',
        }),
        inputs: [],
      },
      members: `  protected readonly pictures = computed((): readonly Picture[] =>
    this.listing.hasValue() ? (this.listing.value()?.pictures ?? []) : [],
  );`,
      first: 'listing.pictures[0].alt',
      count: 3,
    };
  }
  const base = several(at, of.entity, {
    request: of.request,
    empty: say.empty,
    with: of.with,
  });
  const [one] = base.resources;
  return {
    base: {
      ...base,
      inputs: [],
      injects: [base.injects, of.injects].filter(Boolean).join('\n'),
      resources: [{ ...one, isEmpty: '!pictures().length' }],
      mount: { ...base.mount, ...of.mount },
    },
    members: `  protected readonly pictures = computed((): readonly Picture[] =>
    (this.${one.name}.hasValue() ? (this.${one.name}.value()?.items ?? []) : []).flatMap(${of.pictures}),
  );`,
    first: of.first,
    count: of.count,
  };
}

const picturesAsked = (say) => attributesOf({ columns: PICTURE_ROWS, ...say });

const SHOW = `[attr.aria-label]="'Show picture {number} in full screen' | text: { number: $index + 1 }" (click)="opened.emit($index)"`;
const IMAGE_BUTTON = `button { display: block; inline-size: 100%; overflow: hidden; padding: 0; border: 0; border-radius: var(--radius); background: var(--color-border); cursor: zoom-in; }`;
const image = (ratio, phone, desktop, more = '') =>
  `<core-media-image ratio="${ratio}" [picture]="picture" [sizes]="{ phone: '${phone}', desktop: '${desktop}' }"${more} />`;

/**
 * Pictures on a subject, all of them in full screen when somebody presses one.
 *
 * @param say.of pictures of several things instead of the listing's:
 *   `{ entity, request, pictures: '({ pictures }) => pictures', first, count }`
 * @param say.attribute `{ name, label }` for pictures of their own, with `rows`
 */
export const pictures = family((at, say) => {
  const feed = picturesFrom(at, say);
  return dress(at, say, feed, {
    skeleton: 'grid',
    inputs: [
      { name: 'pictures', type: 'readonly Picture[]', value: 'pictures()' },
    ],
    outputs: [{ name: 'opened', type: 'number', call: 'open($event)' }],
    members: `  protected readonly isOpen = signal(false);
  protected readonly index = signal(0);

  protected open(index: number): void {
    this.index.set(index);
    this.isOpen.set(true);
  }`,
    below: `<ds-lightbox [pictures]="pictures()" [(open)]="isOpen" [(index)]="index" [label]="options.title | text" [closeLabel]="'Close' | text" [previousLabel]="'Previous picture' | text" [nextLabel]="'Next picture' | text" />`,
    designs: {
      full: {
        doc: 'The first one large, with what is on it, and the others beside it.',
        template: `<div class="pictures">
  @for (picture of pictures(); track $index) {
    <figure>
      <button type="button" ${SHOW}>
        ${image('4 / 3', '50vw', '30vw')}
      </button>
      @if ($first) {
        <figcaption>{{ picture.alt }}</figcaption>
      }
    </figure>
  }
</div>`,
        styles: `.pictures { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(45%, 11rem), 1fr)); gap: calc(var(--space) * 3); }
figure { margin: 0; }
figure:first-child { grid-column: span 2; grid-row: span 2; }
figcaption { margin-block-start: var(--space); ${MUTED} font-size: 0.875rem; }
${IMAGE_BUTTON}`,
      },
      compact: {
        doc: 'Three small ones, and how many more there are.',
        template: `<ul>
  @for (picture of pictures().slice(0, 3); track $index) {
    <li>
      <button type="button" ${SHOW}>${image('1', '20vw', '5rem')}</button>
    </li>
  }
</ul>
<button type="button" dsButton variant="ghost" size="small" (click)="opened.emit(0)">
  {{ 'All {count} pictures' | text: { count: pictures().length } }}
</button>`,
        styles: `${PLAIN_LIST}
:host { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }
ul { display: flex; gap: calc(var(--space) * 2); }
li { inline-size: 4.5rem; }
li ${IMAGE_BUTTON}`,
      },
      strip: {
        doc: 'All of the same height in one row, to push along.',
        template: `<div class="strip" role="group" tabindex="0" [attr.aria-label]="options().title | text">
  @for (picture of pictures(); track $index) {
    <button type="button" ${SHOW}>${image('auto', '70vw', '22rem')}</button>
  }
</div>`,
        styles: `.strip { display: flex; gap: calc(var(--space) * 2); overflow-x: auto; scroll-snap-type: x proximity; }
button { flex: none; block-size: 13rem; inline-size: 18rem; overflow: hidden; padding: 0; border: 0; border-radius: var(--radius); background: var(--color-border); cursor: zoom-in; scroll-snap-align: start; }
core-media-image { block-size: 100%; }`,
      },
      mosaic: {
        doc: 'Tiles of different sizes without gaps.',
        template: `<div class="mosaic">
  @for (picture of pictures(); track $index) {
    <button type="button" ${SHOW}>${image('auto', '50vw', '25vw')}</button>
  }
</div>`,
        styles: `.mosaic { display: grid; grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr)); grid-auto-rows: 7rem; grid-auto-flow: dense; gap: 3px; overflow: hidden; border-radius: var(--radius); }
button { overflow: hidden; padding: 0; border: 0; background: var(--color-border); cursor: zoom-in; }
button:nth-child(3n + 1) { grid-column: span 2; grid-row: span 2; }
core-media-image { block-size: 100%; }`,
      },
      'one by one': {
        doc: 'One at a time with what is on it, like in an album.',
        template: `<ds-carousel [label]="options().title | text" [previousLabel]="'Previous picture' | text" [nextLabel]="'Next picture' | text">
  @for (picture of pictures(); track $index) {
    <ds-carousel-slide [label]="picture.alt">
      <button type="button" ${SHOW}>${image('16 / 9', '100vw', '60vw')}</button>
      <p>{{ picture.alt }}</p>
    </ds-carousel-slide>
  }
</ds-carousel>`,
        styles: `${IMAGE_BUTTON}
p { margin: calc(var(--space) * 2) 0 0; text-align: center; }`,
      },
    },
    proof: { by: 'AltText', text: feed.first },
    tests: [
      `  it('opens the picture somebody pressed in full screen', async () => {
    mount${at.name}();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show picture 1 in full screen' }),
    );

    const dialog = within(await screen.findByRole('dialog'));
    expect(dialog.getAllByAltText(${feed.first})[0]).toBeInstanceOf(HTMLElement);
  });`,
      `  it('says how many there are where it shows three', async () => {
    mount${at.name}({ design: 'compact' });

    expect(await screen.findByRole('button', { name: 'All ${feed.count} pictures' })).toBeInstanceOf(HTMLElement);
  });`,
    ],
  });
}, picturesAsked);

/** Something seen from all sides: the pictures somebody took while walking around it. */
export const turn = family((at, say) => {
  const feed = picturesFrom(at, {
    empty: 'There are no pictures from all sides yet',
    ...say,
  });
  const directive = `${at.name}Turning`;
  const selector = camel(`${at.prefix} ${at.widget} turning`);
  const picture = (more = '') =>
    `<core-media-image ratio="4 / 3" [picture]="pictures()[side()]" [sizes]="{ phone: '100vw', desktop: '50vw' }"${more} />`;
  const SIDE = '  protected readonly side = signal(0);';
  const FRAME = `.frame { overflow: hidden; border-radius: var(--radius); background: var(--color-border); }`;
  return dress(at, say, feed, {
    skeleton: 'picture',
    inputs: [
      { name: 'pictures', type: 'readonly Picture[]', value: 'pictures()' },
    ],
    parts: [
      ...(feed.parts ?? []),
      plain(
        directive,
        `/** Turns what is on the pictures while somebody drags across it. */
@Directive({
  selector: '[${selector}]',
  host: {
    '[style.touch-action]': '"pan-y"',
    '(pointerdown)': 'hold($event)',
    '(pointermove)': 'turn($event)',
    '(pointerup)': 'release()',
    '(pointercancel)': 'release()',
  },
})
export class ${directive} {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  /** How many pictures make it all the way around. */
  readonly ${selector} = input.required<number>();
  readonly side = model(0);

  private held?: { readonly x: number; readonly side: number };

  protected hold(event: PointerEvent): void {
    event.preventDefault();
    this.held = { x: event.clientX, side: this.side() };
  }

  protected turn(event: PointerEvent): void {
    if (!this.held) return;
    const count = this.${selector}();
    const width = this.element.clientWidth || 1;
    const turned = Math.round(((event.clientX - this.held.x) / width) * count);
    this.side.set((((this.held.side - turned) % count) + count) % count);
  }

  protected release(): void {
    this.held = undefined;
  }
}`,
        { isPrivate: true },
      ),
    ],
    designs: {
      full: {
        doc: 'Drag it, or use the buttons below it.',
        template: `<div class="frame" [${selector}]="pictures().length" [(side)]="side">${picture()}</div>
<div class="buttons">
  <button type="button" dsButton variant="secondary" (click)="turn(-1)">{{ 'Turn left' | text }}</button>
  <span aria-live="polite">{{ 'Side {number} of {count}' | text: { number: side() + 1, count: pictures().length } }}</span>
  <button type="button" dsButton variant="secondary" (click)="turn(1)">{{ 'Turn right' | text }}</button>
</div>`,
        styles: `${FRAME}
.frame { cursor: grab; }
.buttons { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: calc(var(--space) * 3); margin-block-start: calc(var(--space) * 3); }
span { ${MUTED} }`,
        members: `${SIDE}

  protected turn(by: number): void {
    const count = this.pictures().length;
    this.side.update((side) => (side + by + count) % count);
  }`,
      },
      compact: {
        doc: 'A small one that turns once when somebody presses it.',
        template: `<button type="button" [attr.aria-label]="'Turn it' | text" (click)="side.set((side() + 1) % pictures().length)">
  ${picture()}
  <ds-icon name="refresh" />
</button>`,
        styles: `:host { display: block; max-inline-size: 16rem; }
button { position: relative; display: block; inline-size: 100%; overflow: hidden; padding: 0; border: 0; border-radius: var(--radius); background: var(--color-border); cursor: pointer; }
ds-icon { position: absolute; inset-block-end: calc(var(--space) * 2); inset-inline-end: calc(var(--space) * 2); padding: calc(var(--space) * 2); border-radius: 50%; background: var(--color-surface); }`,
        members: SIDE,
      },
      drag: {
        doc: 'Nothing but the thing itself, which follows the finger.',
        template: `<div class="frame" [${selector}]="pictures().length" [(side)]="side">${picture()}</div>
<p><ds-icon name="drag" /> {{ 'Drag to turn it' | text }}</p>`,
        styles: `${FRAME}
.frame { cursor: grab; }
p { display: flex; justify-content: center; align-items: center; gap: calc(var(--space) * 2); margin: calc(var(--space) * 2) 0 0; ${MUTED} }`,
        members: SIDE,
      },
      slider: {
        doc: 'With a slider below it, which also works with a keyboard.',
        template: `<div class="frame">${picture()}</div>
<ds-slider [label]="'Turn it' | text" [min]="0" [max]="pictures().length - 1" [(value)]="side" />`,
        styles: `${FRAME}
ds-slider { display: block; margin-block-start: calc(var(--space) * 4); }`,
        members: SIDE,
      },
      'all sides': {
        doc: 'Every side at once, for who wants to compare them.',
        template: `<ol>
  @for (picture of pictures(); track $index) {
    <li>
      <core-media-image ratio="4 / 3" [picture]="picture" [sizes]="{ phone: '50vw', desktop: '20vw' }" />
      <span>{{ 'Side {number}' | text: { number: $index + 1 } }}</span>
    </li>
  }
</ol>`,
        styles: `${PLAIN_LIST}
ol { ${boxes('10rem')} }
li { overflow: hidden; border-radius: var(--radius); background: var(--color-surface); }
span { display: block; padding: calc(var(--space) * 2); font-size: 0.875rem; text-align: center; }`,
      },
    },
    proof: { by: 'AltText', text: feed.first },
    tests: [
      `  it('turns to the next side', async () => {
    mount${at.name}();
    await screen.findByText('Side 1 of ${feed.count}');

    await userEvent.click(screen.getByRole('button', { name: 'Turn right' }));

    expect(await screen.findByText('Side 2 of ${feed.count}')).toBeInstanceOf(HTMLElement);
  });`,
      `  it('goes all the way around', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: 'Turn left' }));

    expect(await screen.findByText('Side ${feed.count} of ${feed.count}')).toBeInstanceOf(HTMLElement);
  });`,
    ],
  });
}, picturesAsked);

/**
 * Something to hear or to watch.
 *
 * @param say.rows `Title | address | length`, from an attribute or the market.
 *   Without them it is the video of the listing.
 * @param say.kind `video` or `audio`
 */
const TRACKS = 'title:Title|address:Address|length:Length';
export const player = family(
  (at, given) => {
    const say = { kind: 'video', columns: TRACKS, ...given };
    const type = `${at.name}Track`;
    const own = !say.rows;
    const base =
      own &&
      about(at, 'listing', {
        with: "videoAddress: '/media/walk-around.mp4'",
        without: 'videoAddress: undefined',
        isEmpty: '!tracks().length',
        empty: say.empty ?? 'There is no video yet',
      });
    const feed = own
      ? {
          base: { ...base, inputs: [] },
          parts: [
            plain(
              type,
              `/** One thing to play. */
export interface ${type} {
  readonly title: string;
  readonly address: string;
  /** Such as \`2:30\`, if anybody knows. */
  readonly length: string;
}`,
              { isPrivate: true },
            ),
          ],
          inputs: [
            { name: 'tracks', type: `readonly ${type}[]`, value: 'tracks()' },
          ],
          members: `  protected readonly tracks = computed((): readonly ${type}[] => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing?.videoAddress
      ? [{ title: listing.title, address: listing.videoAddress, length: '' }]
      : [];
  });`,
          title: 'listing.title',
        }
      : rowsFrom(at, { rowsLabel: 'What to play', ...say }, 'tracks', 'Track');
    const translate = own || say.attribute ? '' : ' | text';
    const title = feed.title ?? quote(cells(say.rows[0])[0]);
    const count = say.rows?.length ?? 1;
    const play = (track, more = '') =>
      say.kind === 'audio'
        ? `<audio controls preload="none" [attr.aria-label]="${track}.title${translate}" [src]="${track}.address"></audio>`
        : `<ds-video [src]="${track}.address" [label]="${track}.title${translate}" [playLabel]="'Play' | text" [pauseLabel]="'Pause' | text"${more} />`;
    const FRAME =
      say.kind === 'audio'
        ? 'audio { display: block; inline-size: 100%; }'
        : 'ds-video { display: block; overflow: hidden; border-radius: var(--radius); }';
    return dress(at, say, feed, {
      headless: ['large'],
      skeleton: say.kind === 'audio' ? 'bar' : 'picture',
      designs: {
        full: {
          doc: 'Each with its name below it.',
          template: `<div class="tracks">
  @for (track of tracks(); track track.address) {
    <figure>
      ${play('track')}
      <figcaption>{{ track.title${translate} }} <small>{{ track.length }}</small></figcaption>
    </figure>
  }
</div>`,
          styles: `.tracks { ${boxes('18rem')} }
figure { margin: 0; }
figcaption { display: flex; justify-content: space-between; margin-block-start: calc(var(--space) * 2); font-weight: 600; }
small { ${MUTED} font-weight: 400; }
${FRAME}`,
        },
        compact: {
          doc: 'A button, which opens it on top of the page.',
          template: `<button type="button" dsButton variant="secondary" (click)="isOpen.set(true)">
  <ds-icon name="play" />
  {{ tracks()[0].title${translate} }}
</button>
<ds-dialog size="large" [heading]="tracks()[0].title${translate}" [closeLabel]="'Close' | text" [(open)]="isOpen">
  @if (isOpen()) {
    @for (track of tracks(); track track.address) {
      ${play('track')}
    }
  }
</ds-dialog>`,
          styles: FRAME,
          members: '  protected readonly isOpen = signal(false);',
        },
        large: {
          doc: 'As wide as the page, with the name on top.',
          template: `<h2>{{ tracks()[0].title${translate} }}</h2>
${play('tracks()[0]', ' cover')}`,
          styles: `:host { display: grid; margin-inline: calc(50% - 50vw); }
h2 { margin: 0; padding: calc(var(--space) * 5); font: 600 clamp(1.5rem, 5vw, 2.5rem) / 1.2 var(--font-heading); text-align: center; }
${say.kind === 'audio' ? 'audio { inline-size: min(100% - 2rem, 46rem); margin-inline: auto; }' : 'ds-video { display: block; }'}`,
        },
        playlist: {
          doc: 'What is playing on one side, the list of all on the other.',
          template: `<div class="list">
  @let playing = tracks()[index()];
  <div>${play('playing')}</div>
  <ol>
    @for (track of tracks(); track track.address) {
      <li>
        <button type="button" [attr.aria-current]="$index === index() || null" (click)="index.set($index)">
          <span>{{ track.title${translate} }}</span>
          <small>{{ track.length }}</small>
        </button>
      </li>
    }
  </ol>
</div>`,
          styles: `${PLAIN_LIST}
.list { display: grid; gap: calc(var(--space) * 4); }
@container (width >= 40rem) { .list { grid-template-columns: 2fr 1fr; } }
li button { display: flex; justify-content: space-between; gap: calc(var(--space) * 3); inline-size: 100%; min-block-size: 44px; padding: calc(var(--space) * 2) calc(var(--space) * 3); border: 0; border-radius: var(--radius); background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
[aria-current] { background: color-mix(in srgb, var(--color-primary) 12%, transparent); font-weight: 600; }
small { ${MUTED} }
${FRAME}`,
          members: '  protected readonly index = signal(0);',
        },
        bar: {
          doc: 'One line with a button to play, for beside a text.',
          template: `<div class="bar">
  <button type="button" dsButton iconOnly [attr.aria-label]="(isPlaying() ? 'Close' : 'Play') | text" [attr.aria-expanded]="isPlaying()" (click)="isPlaying.set(!isPlaying())">
    <ds-icon [name]="isPlaying() ? 'close' : 'play'" />
  </button>
  <strong>{{ tracks()[0].title${translate} }}</strong>
  <small>{{ tracks()[0].length }}</small>
</div>
@if (isPlaying()) {
  ${play('tracks()[0]')}
}`,
          styles: `.bar { display: flex; align-items: center; gap: calc(var(--space) * 3); padding: calc(var(--space) * 2) calc(var(--space) * 3); border-radius: 99px; background: var(--color-surface); box-shadow: var(--shadow); }
strong { flex: 1; }
small { ${MUTED} }
${FRAME}
audio, ds-video { margin-block-start: calc(var(--space) * 3); }`,
          members: '  protected readonly isPlaying = signal(false);',
        },
      },
      proof: title,
      tests: [
        `  it('opens on top of the page where there is little room', async () => {
    mount${at.name}({ design: 'compact' });

    await userEvent.click(await screen.findByRole('button', { name: ${title} }));

    expect(await screen.findByRole('dialog', { name: ${title} })).toBeInstanceOf(HTMLElement);
  });`,
        `  it('says which one is playing in the list', async () => {
    mount${at.name}({ design: 'playlist' });
    const choices = await within(await screen.findByRole('list')).findAllByRole('button');

    expect(choices).toHaveLength(${count});
    expect(choices[0].getAttribute('aria-current')).toBe('true');
  });`,
      ],
    });
  },
  (say) => (say.rows ? attributesOf({ columns: TRACKS, ...say }) : []),
);

/**
 * What happens in which month, or in which year. Columns: name | how much, from
 * 0 to 3 | what.
 *
 * @param say.now which row is the one that counts: that of this `month`, that
 *   called like this `year`, or the `best`
 */
const MONTHS = 'name:Month|level:How much, 0 to 3:number|text:What happens';
export const season = family(
  (at, given) => {
    const say = {
      columns: MONTHS,
      words: ['Rest', 'A little', 'Good', 'Best'],
      now: 'month',
      ...given,
    };
    const feed = rowsFrom(
      at,
      { rowsLabel: 'Twelve months', ...say },
      'months',
      'Month',
    );
    const { table } = feed;
    const translate = say.attribute ? '' : ' | text';
    const [name, text] = [
      table.show('name', 'month'),
      table.show('text', 'month'),
    ];
    const rows = say.rows.map(cells);
    const best = rows.find(([, level]) => level === '3') ?? rows[0];
    const levels = rows.map(([, level]) => Number(level));
    // The tests say that it is June 2026.
    const current =
      rows[
        {
          month: 5,
          year: Math.max(
            0,
            rows.findIndex(([name]) => name === '2026'),
          ),
          best: levels.indexOf(Math.max(...levels)),
        }[say.now]
      ];
    const NOW = {
      month: 'new Date().getMonth()',
      year: `Math.max(0, ${feed.value}.findIndex(({ name }) => name === String(new Date().getFullYear())))`,
      best: `indexOfHighest(${feed.value}.map(({ level }) => level))`,
    }[say.now];
    const WORDS = `  protected readonly words = ${JSON.stringify(say.words)} as const;`;
    const COLOURS = `[data-level='0'] { --much: 6%; }
[data-level='1'] { --much: 25%; }
[data-level='2'] { --much: 55%; }
[data-level='3'] { --much: 100%; }`;
    return dress(at, say, feed, {
      skeleton: 'bar',
      before:
        say.now === 'best'
          ? `const indexOfHighest = (levels: readonly number[]) =>
  levels.indexOf(Math.max(...levels));`
          : undefined,
      inputs: [{ name: 'now', type: 'number', value: 'now()' }],
      members: `  /** Which of them counts today. */
  protected readonly now = computed(() => ${NOW});`,
      designs: {
        full: {
          doc: 'A column for each month, as high as it is good.',
          template: `<ol>
  @for (month of months(); track month.name) {
    <li [attr.aria-current]="$index === now() || null">
      <span class="bar" [style.block-size.%]="10 + month.level * 30"></span>
      ${say.now === 'month' ? `<abbr [title]="month.name${translate}">{{ (month.name${translate}).slice(0, 3) }}</abbr>` : `<abbr>${name}</abbr>`}
      <span class="hidden">{{ words[month.level] | text }}</span>
    </li>
  }
</ol>
<p>{{ '{level} in {months}' | text: { level: words[3] | text, months: best() } }}</p>`,
          styles: `ol { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 3px; block-size: 9rem; margin: 0; padding: 0; list-style: none; }
li { display: grid; grid-template-rows: 1fr auto; align-items: end; text-align: center; }
.bar { border-radius: calc(var(--radius) / 2) calc(var(--radius) / 2) 0 0; background: var(--color-primary); opacity: 0.75; }
[aria-current] .bar { opacity: 1; }
[aria-current] abbr { font-weight: 700; }
abbr { overflow: hidden; font-size: clamp(0.625rem, 2.5cqi, 0.8125rem); text-decoration: none; }
.hidden { position: absolute; overflow: hidden; inline-size: 1px; block-size: 1px; clip-path: inset(50%); }
p { margin: calc(var(--space) * 3) 0 0; ${MUTED} }`,
          members: `${WORDS}
  protected readonly best = computed(() =>
    this.months().filter(({ level }) => level >= 3).map(({ name }) => name).join(', '),
  );`,
        },
        compact: {
          doc: 'Only the best months.',
          template: `<p><ds-icon name="calendar" /> <strong>{{ '${say.words[3]}' | text }}:</strong> {{ best() }}</p>`,
          styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); margin: 0; }
ds-icon { color: var(--color-primary); }`,
          members: `  protected readonly best = computed(() =>
    this.months().filter(({ level }) => level >= 3).map(({ name }) => name).join(', '),
  );`,
        },
        strip: {
          doc: 'The year as a band of colour, darker where it is better.',
          template: `<ol>
  @for (month of months(); track month.name) {
    <li [attr.data-level]="month.level" [dsTooltip]="month.text${translate}" tabindex="0">${name}</li>
  }
</ol>`,
          styles: `ol { display: grid; grid-template-columns: repeat(auto-fit, minmax(5rem, 1fr)); gap: 2px; margin: 0; padding: 0; overflow: hidden; border-radius: var(--radius); list-style: none; }
li { padding: calc(var(--space) * 3) var(--space); border-block-end: 4px solid color-mix(in srgb, var(--color-primary) var(--much), var(--color-border)); background: color-mix(in srgb, var(--color-primary) calc(var(--much) / 4), var(--color-surface)); font-size: 0.8125rem; text-align: center; }
${COLOURS}`,
        },
        list: {
          doc: 'What happens in each month, in words.',
          template: `<ol>
  @for (month of months(); track month.name) {
    <li>
      <strong>${name}</strong>
      <span>${text}</span>
      <ds-badge [tone]="month.level > 2 ? 'success' : 'neutral'">{{ words[month.level] | text }}</ds-badge>
    </li>
  }
</ol>`,
          styles: `${PLAIN_LIST}
li { display: grid; grid-template-columns: 7rem 1fr auto; gap: calc(var(--space) * 3); padding-block: calc(var(--space) * 2); border-block-end: 1px solid var(--color-border); }
span { ${MUTED} }
@container (width < 28rem) { li { grid-template-columns: 1fr auto; } li span { grid-row: 2; grid-column: 1 / -1; } }`,
          members: WORDS,
        },
        now: {
          doc: 'What matters this month, and what comes next.',
          template: `@let month = months()[now()];
@let next = months()[(now() + 1) % months().length];
<p class="now"><strong>${name}</strong> {{ words[month.level] | text }}</p>
<p>${text}</p>
<p class="next">{{ 'Then in {month}: {text}' | text: { month: next.name${translate}, text: next.text${translate} } }}</p>`,
          styles: `:host { display: block; ${BOX} }
p { margin: 0; }
.now { display: flex; flex-wrap: wrap; align-items: baseline; gap: calc(var(--space) * 3); }
.now strong { font: 600 1.75rem var(--font-heading); }
.next { margin-block-start: calc(var(--space) * 3); ${MUTED} }`,
          members: WORDS,
        },
      },
      proof: undefined,
      mount: {
        ...feed.base.mount,
        after: `
beforeEach(() => vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-06-15T12:00:00Z') }));
afterEach(() => vi.useRealTimers());
`,
      },
      tests: [
        `  it.each(['full', 'compact'])('names the best months as “%s”', async (design) => {
    mount${at.name}({ design });

    expect((await screen.findAllByText(/${best[0]}/)).length).toBeGreaterThan(0);
  });`,
        `  it('says what matters now', async () => {
    mount${at.name}({ design: 'now' });

    expect(await screen.findByText(${quote(current[2])})).toBeInstanceOf(HTMLElement);
  });`,
        `  it('has something to say about every one of them', async () => {
    mount${at.name}({ design: 'list' });

    expect(await screen.findAllByRole('listitem')).toHaveLength(${rows.length});
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: MONTHS, ...say }),
);

/**
 * One size in several systems. The first column is what people know it by.
 *
 * @param say.columns `size:EU|uk:UK|us:US|foot:Foot in cm`
 */
export const sizes = family(
  (at, say) => {
    const feed = rowsFrom(at, { rowsLabel: 'Sizes', ...say }, 'sizes', 'Size');
    const { table } = feed;
    const [key, ...others] = table.names;
    const label = (name) => `{{ '${table.label(name)}' | text }}`;
    const cell = (name, row = 'size') => table.show(name, row);
    const [first, second] = say.rows.map(cells);
    const picked = `@if (picked(); as size) {
  <dl aria-live="polite">
    ${others
      .map(
        (name) => `<div>
      <dt>${label(name)}</dt>
      <dd>${cell(name)}</dd>
    </div>`,
      )
      .join('\n    ')}
  </dl>
}`;
    const PICKED = `  protected readonly value = linkedSignal(() => String(this.sizes()[0].${key}));
  protected readonly picked = computed(() => this.sizes().find((size) => String(size.${key}) === this.value()));`;
    const LIST = `dl { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2) calc(var(--space) * 8); margin: calc(var(--space) * 4) 0 0; }
dt { ${MUTED} font-size: 0.8125rem; }
dd { margin: 0; font: 600 1.375rem var(--font-heading); }`;
    return dress(at, say, feed, {
      skeleton: 'table',
      options: [],
      designs: {
        full: {
          doc: 'All sizes and all systems in one table.',
          template: `<ds-table-container [label]="options().title | text">
  <table dsTable striped>
    <thead>
      <tr>${table.names.map((name) => `<th scope="col">${label(name)}</th>`).join('')}</tr>
    </thead>
    <tbody>
      @for (size of sizes(); track size.${key}) {
        <tr>
          <th scope="row">${cell(key)}</th>
          ${others.map((name) => `<td>${cell(name)}</td>`).join('\n          ')}
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
          styles: 'td { font-variant-numeric: tabular-nums; }',
        },
        compact: {
          doc: 'A link, which opens the table on top of the page.',
          template: `<button type="button" dsButton variant="ghost" size="small" (click)="isOpen.set(true)">
  <ds-icon name="info" />
  {{ options().title | text }}
</button>
<ds-dialog size="large" [heading]="options().title | text" [closeLabel]="'Close' | text" [(open)]="isOpen">
  <table dsTable compact>
    <tbody>
      @for (size of sizes(); track size.${key}) {
        <tr>
          <th scope="row">${cell(key)}</th>
          ${others.map((name) => `<td>${cell(name)}</td>`).join('\n          ')}
        </tr>
      }
    </tbody>
  </table>
</ds-dialog>`,
          members: '  protected readonly isOpen = signal(false);',
        },
        lookup: {
          doc: 'Say what you usually take, and see the others.',
          template: `<ds-form-field [label]="'${table.label(key)}' | text">
  <select dsSelect [options]="choices()" [(value)]="value"></select>
</ds-form-field>
${picked}`,
          styles: LIST,
          members: `${PICKED}
  protected readonly choices = computed(() =>
    this.sizes().map((size) => ({ value: String(size.${key}), label: String(size.${key}) })),
  );`,
        },
        chips: {
          doc: 'One chip for each size, and what the picked one means elsewhere.',
          template: `<ds-segmented-control [label]="'${table.label(key)}' | text" [(value)]="value">
  @for (size of sizes(); track size.${key}) {
    <ds-segmented-option [value]="size.${key} + ''">${cell(key)}</ds-segmented-option>
  }
</ds-segmented-control>
${picked}`,
          styles: LIST,
          members: PICKED,
        },
        cards: {
          doc: 'A card for each size, to hold next to the thing itself.',
          template: `<ul>
  @for (size of sizes(); track size.${key}) {
    <li>
      <strong>${cell(key)}</strong>
      ${others.map((name) => `<span>${label(name)} ${cell(name)}</span>`).join('\n      ')}
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
ul { ${boxes('8rem')} }
li { display: grid; ${BOX} }
strong { font: 600 1.5rem var(--font-heading); }
span { ${MUTED} font-size: 0.875rem; }`,
        },
      },
      proof: undefined,
      tests: [
        `  it('says what a size is elsewhere', async () => {
    mount${at.name}({ design: 'lookup' });

    await userEvent.selectOptions(await screen.findByRole('combobox'), ${quote(second[0])});

    expect((await screen.findByText(${quote(table.label(others[0]))})).parentElement?.textContent).toContain(${quote(second[1])});
  });`,
        `  it('has a row for every size', async () => {
    mount${at.name}();

    expect((await screen.findByRole('rowheader', { name: ${quote(first[0])} })).closest('tr')?.textContent).toContain(${quote(first[1])});
    expect(screen.getAllByRole('rowheader')).toHaveLength(${say.rows.length});
  });`,
      ],
    });
  },
  (say) => attributesOf(say),
);

/** A picture with numbers on it. Columns: name | from the left in % | from the top in % | what about it. */
const POINTS =
  'name:Part|x:From the left in %:number|y:From the top in %:number|text:What about it';
export const drawing = family(
  (at, given) => {
    const say = { columns: POINTS, ...given };
    const feed = rowsFrom(
      at,
      { rowsLabel: 'Points', ...say },
      'points',
      'Point',
    );
    const base = say.attribute ? feed.base : about(at, 'listing');
    const { table } = feed;
    const [name, text] = [
      table.show('name', 'point'),
      table.show('text', 'point'),
    ];
    const translate = say.attribute ? '' : ' | text';
    const [first, second] = say.rows.map(cells);
    const picture = (pin) => `<div class="picture">
  <core-media-image ratio="4 / 3" [picture]="picture()" [sizes]="{ phone: '100vw', desktop: '50vw' }" />
  @for (point of points(); track point.name) {
    ${pin}
  }
</div>`;
    const PIN = `[style.inset-inline-start.%]="point.x" [style.inset-block-start.%]="point.y"`;
    const number = `<span class="pin" aria-hidden="true" ${PIN}>{{ $index + 1 }}</span>`;
    const button = `<button type="button" class="pin" [attr.aria-label]="point.name${translate}" [attr.aria-pressed]="index() === $index" ${PIN} (click)="index.set($index)">{{ $index + 1 }}</button>`;
    const PINS = `.picture { position: relative; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
.pin { position: absolute; display: grid; place-items: center; inline-size: 2rem; block-size: 2rem; padding: 0; border: 2px solid var(--color-surface); border-radius: 50%; background: var(--color-primary); color: var(--color-on-primary); font: 600 0.875rem var(--font-body); translate: -50% -50%; }
button.pin { cursor: pointer; }
button.pin::after { content: ''; position: absolute; inset: -8px; }
.pin[aria-pressed='true'] { outline: 3px solid var(--color-focus); }`;
    const INDEX = '  protected readonly index = signal(0);';
    return dress(
      at,
      say,
      { ...feed, base },
      {
        skeleton: 'picture',
        inputs: [
          {
            name: 'picture',
            type: 'Picture',
            value: 'picture',
          },
        ],
        wrapDesigns: (
          inside,
        ) => `@if (listing.value().pictures[0]; as picture) {
  ${inside}
} @else {
  <ds-empty-state [heading]="'There is no picture yet' | text" [level]="3" />
}`,
        designs: {
          full: {
            doc: 'Press a number, and read about it below.',
            template: `${picture(button)}
@let point = points()[index()];
<p aria-live="polite"><strong>${name}</strong> ${text}</p>`,
            styles: `${PINS}
p { margin: calc(var(--space) * 3) 0 0; }`,
            members: INDEX,
          },
          compact: {
            doc: 'The picture small, with the parts named beside it.',
            template: `<div class="small">
  ${picture(number)}
  <ol>
    @for (point of points(); track point.name) {
      <li>${name}</li>
    }
  </ol>
</div>`,
            styles: `${PINS}
.small { display: grid; grid-template-columns: minmax(8rem, 16rem) 1fr; gap: calc(var(--space) * 4); }
.pin { inline-size: 1.25rem; block-size: 1.25rem; font-size: 0.6875rem; }
ol { margin: 0; padding-inline-start: calc(var(--space) * 5); font-size: 0.875rem; }`,
          },
          'legend beside': {
            doc: 'All numbers explained beside the picture.',
            template: `<div class="beside">
  ${picture(number)}
  <ol>
    @for (point of points(); track point.name) {
      <li><strong>${name}</strong> <span>${text}</span></li>
    }
  </ol>
</div>`,
            styles: `${PINS}
.beside { display: grid; gap: calc(var(--space) * 5); }
@container (width >= 44rem) { .beside { grid-template-columns: 3fr 2fr; } }
ol { display: grid; align-content: start; gap: calc(var(--space) * 3); margin: 0; padding-inline-start: calc(var(--space) * 6); }
li::marker { color: var(--color-primary); font-weight: 700; }
span { display: block; ${MUTED} }`,
          },
          'one by one': {
            doc: 'Walks from one number to the next.',
            template: `${picture(button)}
@let point = points()[index()];
<div class="text" aria-live="polite">
  <h3>{{ index() + 1 }}. ${name}</h3>
  <p>${text}</p>
</div>
<div class="buttons">
  <button type="button" dsButton variant="secondary" size="small" [disabled]="index() === 0" (click)="index.set(index() - 1)">{{ 'Back' | text }}</button>
  <button type="button" dsButton size="small" [disabled]="index() === points().length - 1" (click)="index.set(index() + 1)">{{ 'Next' | text }}</button>
</div>`,
            styles: `${PINS}
${SMALL_HEADING}
.text { min-block-size: 5rem; padding-block: calc(var(--space) * 3); }
p { margin: 0; }
.buttons { display: flex; gap: calc(var(--space) * 2); }`,
            members: INDEX,
          },
          table: {
            doc: 'Number, part and explanation in a table, for printing.',
            template: `${picture(number)}
<table dsTable compact>
  <tbody>
    @for (point of points(); track point.name) {
      <tr>
        <td>{{ $index + 1 }}</td>
        <th scope="row">${name}</th>
        <td>${text}</td>
      </tr>
    }
  </tbody>
</table>`,
            styles: `${PINS}
.picture { max-inline-size: 36rem; }
table { margin-block-start: calc(var(--space) * 4); }
th { text-align: start; }`,
          },
        },
        proof: undefined,
        tests: [
          `  it('explains the number somebody pressed', async () => {
    mount${at.name}();

    await userEvent.click(await screen.findByRole('button', { name: ${quote(second[0])} }));

    expect(await screen.findByText(${quote(second[3])}, { exact: false })).toBeInstanceOf(HTMLElement);
  });`,
          `  it.each(['compact', 'legend-beside', 'table'])('names every part as “%s”', async (design) => {
    mount${at.name}({ design });

    expect((await screen.findAllByText(${quote(first[0])}, { exact: false })).length).toBeGreaterThan(0);
    expect(screen.getAllByText(${quote(second[0])}, { exact: false }).length).toBeGreaterThan(0);
  });`,
        ],
      },
    );
  },
  (say) => attributesOf({ columns: POINTS, ...say }),
);

/**
 * How large something is, beside something everybody knows.
 *
 * @param say.columns name | width | height, both in cm
 * @param say.beside what everybody knows: `A grown-up | 45 | 175`
 */
const MEASURES = 'name:What|width:Width:number:cm|height:Height:number:cm';
export const scene = family(
  (at, given) => {
    const say = {
      columns: MEASURES,
      beside: 'A grown-up | 45 | 175',
      ...given,
    };
    const feed = rowsFrom(
      at,
      { rowsLabel: 'What and how large', ...say },
      'things',
      'Thing',
    );
    const { table } = feed;
    const [knownName, knownWidth, knownHeight] = cells(say.beside);
    const name = table.show('name', 'thing');
    const size = `{{ '{width} × {height} cm' | text: { width: thing.width, height: thing.height } }}`;
    const [first] = say.rows.map(cells);
    const KNOWN = `const KNOWN = { name: '${knownName}', width: ${knownWidth}, height: ${knownHeight} };`;
    const SCALE = `  protected readonly known = KNOWN;
  /** Pixels for a centimetre, so that the tallest one just fits. */
  protected readonly scale = computed(() => 200 / Math.max(KNOWN.height, ...this.things().map(({ height }) => height)));`;
    const BOXED = `.floor { display: flex; align-items: end; gap: calc(var(--space) * 5); min-block-size: 210px; padding-inline: calc(var(--space) * 4); overflow-x: auto; border-block-end: 2px solid var(--color-text-muted); }
.thing { flex: none; border: 2px solid var(--color-primary); border-radius: 4px; background: color-mix(in srgb, var(--color-primary) 15%, transparent); }
.known { flex: none; border-radius: 99px 99px 4px 4px; background: var(--color-border); }`;
    const drawn = `<span class="thing" [style.inline-size.px]="thing.width * scale()" [style.block-size.px]="thing.height * scale()"></span>`;
    const known = `<span class="known" [style.inline-size.px]="known.width * scale()" [style.block-size.px]="known.height * scale()"></span>`;
    return dress(at, say, feed, {
      skeleton: 'picture',
      designs: {
        full: {
          doc: 'All of it on one floor, beside something everybody knows.',
          template: `<div class="floor" aria-hidden="true">
  ${known}
  @for (thing of things(); track thing.name) {
    ${drawn}
  }
</div>
<ul>
  @for (thing of things(); track thing.name) {
    <li><strong>${name}</strong> ${size}</li>
  }
  <li class="muted">{{ '${knownName}' | text }}: ${knownHeight} cm</li>
</ul>`,
          styles: `${PLAIN_LIST}
${BOXED}
ul { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2) calc(var(--space) * 6); margin-block-start: calc(var(--space) * 3); }
.muted { ${MUTED} }`,
          before: KNOWN,
          members: SCALE,
        },
        compact: {
          doc: 'The sizes in one line.',
          template: `<ul>
  @for (thing of things(); track thing.name) {
    <li><ds-icon name="expand" /> ${name} <strong>${size}</strong></li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
li { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); padding-block: calc(var(--space) / 2); }
ds-icon { color: var(--color-text-muted); }`,
        },
        slider: {
          doc: 'Say how much room there is, and see whether it fits.',
          template: `<ds-slider showValue [label]="'Room there is, in cm' | text" [min]="20" [max]="400" [step]="5" [(value)]="room" />
<ul>
  @for (thing of things(); track thing.name) {
    <li [class.fits]="thing.width <= room()">
      <ds-icon [name]="thing.width <= room() ? 'check' : 'close'" />
      ${name}
      <small>{{ (thing.width <= room() ? 'Fits, with {rest} cm to spare' : '{rest} cm too wide') | text: { rest: gap(thing.width) } }}</small>
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
ul { margin-block-start: calc(var(--space) * 4); }
li { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); padding-block: calc(var(--space) * 2); }
ds-icon { color: var(--color-danger); }
.fits ds-icon { color: var(--color-success); }
small { ${MUTED} }`,
          members: `  protected readonly room = signal(200);

  protected gap(width: number): number {
    return Math.abs(this.room() - width);
  }`,
        },
        'side by side': {
          doc: 'Each one alone beside something everybody knows.',
          template: `<ul>
  @for (thing of things(); track thing.name) {
    <li>
      <div class="floor" aria-hidden="true">
        ${known}
        ${drawn}
      </div>
      <strong>${name}</strong>
      <small>${size}</small>
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
${BOXED}
ul { ${boxes('14rem')} }
li { display: grid; }
small { ${MUTED} }`,
          before: KNOWN,
          members: SCALE,
        },
        figures: {
          doc: 'Width and height in large numbers.',
          template: `<dl>
  @for (thing of things(); track thing.name) {
    <div>
      <dt>${name}</dt>
      <dd>${size}</dd>
    </div>
  }
</dl>`,
          styles: `dl { ${boxes('12rem')} margin: 0; }
div { display: grid; ${BOX} }
dt { ${MUTED} }
dd { margin: 0; font: 600 1.375rem var(--font-heading); }`,
        },
      },
      tests: [
        `  it('says whether it fits', async () => {
    mount${at.name}({ design: 'slider' });

    expect(await screen.findByText('${Number(first[1]) <= 200 ? `Fits, with ${200 - Number(first[1])} cm to spare` : `${Number(first[1]) - 200} cm too wide`}')).toBeInstanceOf(HTMLElement);
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: MEASURES, ...say }),
);

/**
 * Places, and what is there.
 *
 * @param say.from `listing` (where the listing is, with an optional table of
 *   what is around it), `{ entity, … }` (each at its own place, see `several()`)
 *   or nothing (places the market wrote down)
 * @param say.rows `Name | km | what it is` around a listing, or
 *   `Name | latitude | longitude | what it is`
 */
export const map = family(
  (at, say) => {
    const feed = placesFrom(at, say);
    const whole = `<core-map [label]="options().title | text" [places]="places()"${feed.circle ? ' [circle]="around()"' : ''} [(selected)]="selected" />`;
    const SELECTED = `  protected readonly selected = signal<string | undefined>(undefined);`;
    const link = (place) =>
      say.path
        ? `<a dsLink [coreMarketLink]="'${say.path}/' + ${place}.id">{{ ${place}.label }}</a>`
        : `{{ ${place}.label }}`;
    return dress(at, say, feed, {
      skeleton: 'picture',
      inputs: [
        {
          name: 'places',
          type: `readonly ${at.name}Point[]`,
          value: 'places()',
        },
        ...(feed.circle
          ? [{ name: 'around', type: 'MapCircle', value: 'around()' }]
          : []),
      ],
      parts: [
        plain(
          `${at.name}Point`,
          `/** A place on the map, and what to say about it beside the map. */
export interface ${at.name}Point extends MapPlace {
  readonly note: string;
}`,
          { isPrivate: true },
        ),
        ...(feed.parts ?? []),
      ],
      designs: {
        full: {
          doc: 'The map, with all places named below it.',
          template: `${whole}
<ul>
  @for (place of places(); track place.id) {
    <li><strong>${link('place')}</strong> <span>{{ place.note${feed.translate} }}</span></li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
core-map { display: block; block-size: 22rem; }
ul { ${boxes('13rem')} margin-block-start: calc(var(--space) * 4); }
span { display: block; ${MUTED} }`,
          members: SELECTED,
        },
        compact: {
          doc: 'Where it is in words. The map opens when somebody wants it.',
          template: `<p><ds-icon name="map-pin" /> <strong>{{ places()[0].label }}</strong> <span>{{ places()[0].note${feed.translate} }}</span></p>
<button type="button" dsButton variant="ghost" size="small" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
  {{ (isOpen() ? 'Hide the map' : 'Show the map') | text }}
</button>
@if (isOpen()) {
  ${whole}
}`,
          styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); margin: 0; }
span { ${MUTED} }
core-map { display: block; block-size: 16rem; margin-block-start: calc(var(--space) * 2); }`,
          members: `${SELECTED}
  protected readonly isOpen = signal(false);`,
        },
        'map only': {
          doc: 'Nothing but the map, from edge to edge.',
          template: whole,
          styles: 'core-map { display: block; block-size: min(60svh, 34rem); }',
          members: SELECTED,
        },
        'list first': {
          doc: 'The list leads: whoever is picked in it lights up on the map.',
          template: `<div class="beside">
  <ul>
    @for (place of places(); track place.id) {
      <li>
        <button type="button" [attr.aria-pressed]="selected() === place.id" (click)="selected.set(place.id)">
          <strong>{{ place.label }}</strong>
          <span>{{ place.note${feed.translate} }}</span>
        </button>
      </li>
    }
  </ul>
  ${whole}
</div>`,
          styles: `${PLAIN_LIST}
.beside { display: grid; gap: calc(var(--space) * 4); }
@container (width >= 44rem) { .beside { grid-template-columns: 1fr 2fr; } }
core-map { display: block; block-size: 22rem; }
button { display: grid; inline-size: 100%; min-block-size: 44px; padding: calc(var(--space) * 3); border: 0; border-block-end: 1px solid var(--color-border); background: none; color: inherit; font: inherit; text-align: start; cursor: pointer; }
[aria-pressed='true'] { background: color-mix(in srgb, var(--color-primary) 12%, transparent); }
span { ${MUTED} }`,
          members: SELECTED,
        },
        cards: {
          doc: 'A card for each place, each with its own small map.',
          template: `<ul>
  @for (place of places(); track place.id) {
    <li>
      <core-map [label]="place.label" [places]="[place]" />
      <strong>${link('place')}</strong>
      <span>{{ place.note${feed.translate} }}</span>
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
ul { ${boxes('15rem')} }
li { display: grid; gap: var(--space); overflow: hidden; padding-block-end: calc(var(--space) * 3); border: 1px solid var(--color-border); border-radius: var(--radius); }
core-map { display: block; block-size: 9rem; }
strong, span { padding-inline: calc(var(--space) * 3); }
span { ${MUTED} }`,
        },
      },
      proof: undefined,
      tests: [
        `  it.each(['full', 'compact', 'list-first', 'cards'])('names the place as “%s”', async (design) => {
    mount${at.name}({ design });

    expect((await screen.findAllByText(${feed.first})).length).toBeGreaterThan(0);
  });`,
        `  it('shows the map only when somebody wants it', async () => {
    mount${at.name}({ design: 'compact' });
    const show = await screen.findByRole('button', { name: 'Show the map' });

    await userEvent.click(show);

    expect(await screen.findByRole('button', { name: 'Hide the map' })).toBeInstanceOf(HTMLElement);
    expect(show.getAttribute('aria-expanded')).toBe('true');
  });`,
        ...(feed.tests ?? []),
      ],
    });
  },
  (say) => (say.attribute ? attributesOf({ columns: AROUND, ...say }) : []),
);

const AROUND = 'name:What|distance:Distance in km:number|text:Note';
const PLACES =
  'name:Name|latitude:Latitude:number|longitude:Longitude:number|text:What it is';

function placesFrom(at, say) {
  if (say.from === 'listing') {
    const base = {
      ...about(at, 'listing', {
        with: say.attribute
          ? `attributes: { ${quote(say.attribute.name)}: ${JSON.stringify(say.rows)} }`
          : '',
      }),
      inputs: [],
    };
    const note = say.attribute
      ? `rowsIn(listing.attributes['${say.attribute.name}']).map(([name, distance]) => name + (distance ? ' ' + distance + ' km' : '')).join(' · ') || listing.location.country`
      : 'listing.location.country';
    return {
      base,
      translate: '',
      circle: true,
      options: [
        number('radius', 'How exact the map is, in metres', 500, 50, 5000),
      ],
      members: `  protected readonly places = computed((): readonly ${at.name}Point[] => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    if (!listing) return [];
    const { id, location } = listing;
    return [{ id, label: location.city, coordinates: location.coordinates, note: ${note} }];
  });
  /** A circle instead of a pin, because sellers don’t want everybody at their door. */
  protected readonly around = computed(() => ({
    center: this.places()[0].coordinates,
    radius: this.options.radius,
  }));`,
      first: 'listing.location.city',
    };
  }
  if (say.from) {
    const { entity, label, note, coordinates, first, ...rest } = say.from;
    const base = several(at, entity, { empty: say.empty, ...rest });
    const [one] = base.resources;
    return {
      base: { ...base, inputs: [] },
      translate: '',
      options: [number('count', 'How many at most', 12, 1, 50)],
      members: `  protected readonly places = computed((): readonly ${at.name}Point[] =>
    (this.${one.name}.hasValue() ? (this.${one.name}.value()?.items ?? []) : []).flatMap((one) => {
      const coordinates = ${coordinates};
      return coordinates ? [{ id: one.id, label: ${label}, note: ${note}, coordinates }] : [];
    }),
  );`,
      first,
    };
  }
  const feed = rowsFrom(
    at,
    { columns: PLACES, rowsLabel: 'Places', ...say },
    'spots',
    'Spot',
  );
  return {
    ...feed,
    inputs: [],
    translate: ' | text',
    members: `${feed.members}
  protected readonly places = computed((): readonly ${at.name}Point[] =>
    ${feed.value}.map(({ name, latitude, longitude, text }) => ({
      id: name,
      label: name,
      note: text,
      coordinates: { latitude, longitude },
    })),
  );`,
    first: quote(cells(say.rows[0])[0]),
  };
}
