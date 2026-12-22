/** What people look at: pictures, things from all sides, videos, plans, maps, sizes and months. */
import { camel } from '../../names.mjs';
import { plain } from '../code.mjs';
import { literal, number, quote } from '../options.mjs';
import { about, several } from './about.mjs';
import { MUTED, PLAIN_LIST, boxes, dress, family } from './dress.mjs';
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
      `  it('shows every picture', async () => {
    mount${at.name}();

    expect(await screen.findAllByRole('button', { name: /^Show picture/ })).toHaveLength(${feed.count});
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
  const picture = `<core-media-image ratio="4 / 3" [picture]="pictures()[side()]" [sizes]="{ phone: '100vw', desktop: '50vw' }" />`;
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
      one: {
        doc: 'Drag it, or use the buttons below it.',
        template: `<div class="frame" [${selector}]="pictures().length" [(side)]="side">${picture}</div>
<div class="buttons">
  <button type="button" dsButton variant="secondary" (click)="turn(-1)">{{ 'Turn left' | text }}</button>
  <span aria-live="polite">{{ 'Side {number} of {count}' | text: { number: side() + 1, count: pictures().length } }}</span>
  <button type="button" dsButton variant="secondary" (click)="turn(1)">{{ 'Turn right' | text }}</button>
</div>`,
        styles: `.frame { overflow: hidden; border-radius: var(--radius); background: var(--color-border); cursor: grab; }
.buttons { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: calc(var(--space) * 3); margin-block-start: calc(var(--space) * 3); }
span { ${MUTED} }`,
        members: `  protected readonly side = signal(0);

  protected turn(by: number): void {
    const count = this.pictures().length;
    this.side.update((side) => (side + by + count) % count);
  }`,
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
    const isAudio = say.kind === 'audio';
    const play = isAudio
      ? `<audio controls preload="none" [attr.aria-label]="track.title${translate}" [src]="track.address"></audio>`
      : `<ds-video [src]="track.address" [label]="track.title${translate}" [playLabel]="'Play' | text" [pauseLabel]="'Pause' | text" />`;
    const FRAME = isAudio
      ? 'audio { display: block; inline-size: 100%; }'
      : 'ds-video { display: block; overflow: hidden; border-radius: var(--radius); }';
    return dress(at, say, feed, {
      skeleton: isAudio ? 'bar' : 'picture',
      designs: {
        one: {
          doc: 'Each with its name below it.',
          template: `<div class="tracks">
  @for (track of tracks(); track track.address) {
    <figure>
      ${play}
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
      },
      proof: title,
      tests: [
        `  it('has something to play, with its name below it', async () => {
    mount${at.name}();

    const figures = await screen.findAllByRole('figure');
    expect(figures).toHaveLength(${count});
    expect(figures[0].textContent).toContain(${title});
    expect(figures[0].querySelector('${isAudio ? 'audio' : 'video'}')).toBeInstanceOf(HTMLElement);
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
    const name = table.show('name', 'month');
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
        one: {
          doc: 'A column for each, as high as it is good, and what matters now.',
          template: `<ol>
  @for (month of months(); track month.name) {
    <li [attr.aria-current]="$index === now() || null">
      <span class="bar" [style.block-size.%]="10 + month.level * 30"></span>
      ${say.now === 'month' ? `<abbr [title]="month.name${translate}">{{ (month.name${translate}).slice(0, 3) }}</abbr>` : `<abbr>${name}</abbr>`}
      <span class="hidden">{{ words[month.level] | text }}</span>
    </li>
  }
</ol>
@if (months()[now()]; as month) {
  <p class="now"><strong>${name}</strong> ${table.show('text', 'month')}</p>
}
<p>{{ '{level} in {months}' | text: { level: words[3] | text, months: best() } }}</p>`,
          styles: `ol { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 3px; block-size: 9rem; margin: 0; padding: 0; list-style: none; }
li { display: grid; grid-template-rows: 1fr auto; align-items: end; text-align: center; }
.bar { border-radius: calc(var(--radius) / 2) calc(var(--radius) / 2) 0 0; background: var(--color-primary); opacity: 0.75; }
[aria-current] .bar { opacity: 1; }
[aria-current] abbr { font-weight: 700; }
abbr { overflow: hidden; font-size: clamp(0.625rem, 2.5cqi, 0.8125rem); text-decoration: none; }
.hidden { position: absolute; overflow: hidden; inline-size: 1px; block-size: 1px; clip-path: inset(50%); }
p { margin: calc(var(--space) * 2) 0 0; ${MUTED} }
.now { margin-block-start: calc(var(--space) * 3); color: inherit; }`,
          members: `  protected readonly words = ${literal(say.words)} as const;
  protected readonly best = computed(() =>
    this.months().filter(({ level }) => level >= 3).map(({ name }) => name).join(', '),
  );`,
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
        `  it('names the best of them in a sentence', async () => {
    mount${at.name}();

    expect(await screen.findByText(/^${say.words[3]} in .*${best[0]}/)).toBeInstanceOf(HTMLElement);
  });`,
        `  it('says what matters now', async () => {
    mount${at.name}();

    expect(await screen.findByText(${quote(current[2])}, { exact: false })).toBeInstanceOf(HTMLElement);
    expect(document.querySelectorAll('[aria-current]')).toHaveLength(1);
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
    const [first] = say.rows.map(cells);
    return dress(at, say, feed, {
      skeleton: 'table',
      options: [],
      designs: {
        one: {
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
      },
      proof: undefined,
      tests: [
        `  it('has a row for every size', async () => {
    mount${at.name}();

    expect((await screen.findByRole('rowheader', { name: ${quote(first[0])} })).closest('tr')?.textContent).toContain(${quote(first[1])});
    expect(screen.getAllByRole('rowheader')).toHaveLength(${say.rows.length});
  });`,
        `  it('has a column for every system', async () => {
    mount${at.name}();

    await screen.findAllByRole('rowheader');
    expect(screen.getAllByRole('columnheader').map((head) => head.textContent?.trim())).toEqual(${literal(table.names.map((name) => table.label(name)))});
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
    const [, second] = say.rows.map(cells);
    const picture = `<div class="picture">
  <core-media-image ratio="4 / 3" [picture]="picture()" [sizes]="{ phone: '100vw', desktop: '50vw' }" />
  @for (point of points(); track point.name) {
    <span class="pin" aria-hidden="true" [style.inset-inline-start.%]="point.x" [style.inset-block-start.%]="point.y">{{ $index + 1 }}</span>
  }
</div>`;
    const PINS = `.picture { position: relative; overflow: hidden; border-radius: var(--radius); background: var(--color-border); }
.pin { position: absolute; display: grid; place-items: center; inline-size: 2rem; block-size: 2rem; border: 2px solid var(--color-surface); border-radius: 50%; background: var(--color-primary); color: var(--color-on-primary); font: 600 0.875rem var(--font-body); translate: -50% -50%; }`;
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
          one: {
            doc: 'All numbers explained beside the picture.',
            template: `<div class="beside">
  ${picture}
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
li span { display: block; ${MUTED} }`,
          },
        },
        proof: undefined,
        tests: [
          `  it('explains every number', async () => {
    mount${at.name}();

    const parts = await screen.findAllByRole('listitem');
    expect(parts).toHaveLength(${say.rows.length});
    expect(parts[1].textContent).toContain(${quote(second[3])});
  });`,
          `  it('has a pin for every number, where it belongs', async () => {
    mount${at.name}();

    const pin = await screen.findByText('2', { selector: '.pin' });
    expect(pin.style.insetInlineStart).toBe('${second[1]}%');
    expect(pin.style.insetBlockStart).toBe('${second[2]}%');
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
        one: {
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
      },
      tests: [
        `  it('says how large everything is', async () => {
    mount${at.name}();

    expect(await screen.findByText('${first[1]} × ${first[2]} cm', { exact: false })).toBeInstanceOf(HTMLElement);
  });`,
        `  it('draws everything to the same scale', async () => {
    mount${at.name}();
    await screen.findAllByRole('listitem');

    const known = document.querySelector<HTMLElement>('.known');
    const thing = document.querySelector<HTMLElement>('.thing');
    const share = Number.parseFloat(thing?.style.blockSize ?? '') / Number.parseFloat(known?.style.blockSize ?? '');
    expect(share).toBeCloseTo(${first[2]} / ${knownHeight}, 2);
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
    const SELECTED = `  protected readonly selected = signal<string | undefined>(undefined);`;
    const whole = `<core-map [label]="options().title | text" [places]="places()"${feed.circle ? ' [circle]="around()"' : ''} [(selected)]="selected" />`;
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
        one: feed.circle
          ? {
              doc: 'About where it is, and what is around it.',
              template: `${whole}
@let place = places()[0];
<p><strong>{{ place.label }}</strong> {{ place.note }}</p>`,
              styles: `core-map { display: block; block-size: 22rem; }
p { margin: calc(var(--space) * 3) 0 0; ${MUTED} }
strong { color: var(--color-text); }`,
              members: SELECTED,
            }
          : {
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
      },
      proof: undefined,
      tests: [
        `  it('names the place beside the map', async () => {
    mount${at.name}();

    expect((await screen.findAllByText(${feed.first})).length).toBeGreaterThan(0);
  });`,
        !feed.circle &&
          `  it('marks on the map what somebody picks in the list', async () => {
    mount${at.name}();
    const [place] = await within(await screen.findByRole('list')).findAllByRole('button');

    await userEvent.click(place);

    await expect.poll(() => place.getAttribute('aria-pressed')).toBe('true');
  });`,
        ...(feed.tests ?? []),
      ].filter(Boolean),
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
