/** What blocks share: `blocks/parts/ui` for all of them, and `blocks/<group>/ui` for one group. */
import { component, plain, spec } from '../code.mjs';
import { camel } from '../../names.mjs';

/** @returns what every block can use */
export const sharedBlockParts = () => [
  component({
    name: `BlockHeading`,
    doc: 'What a block starts with. Draws nothing when a market leaves both out.',
    template: `@if (heading()) {
  @if (level() === 1) {
    <h1>{{ heading() | text }}</h1>
  } @else {
    <h2 [id]="anchorOf(heading())">{{ heading() | text }}</h2>
  }
}
@if (text()) {
  <p>{{ text() | text }}</p>
}`,
    styles: `:host { display: grid; gap: calc(var(--space) * 2); }
:host(.centred) { text-align: center; justify-items: center; }
h1, h2 { margin: 0; scroll-margin-block-start: calc(var(--frame-top, 0px) + var(--space) * 6); font-family: var(--font-heading); font-size: var(--heading-size, clamp(1.25rem, 1rem + 1.5cqi, 2rem)); line-height: 1.15; text-wrap: balance; }
p { max-inline-size: 60ch; margin: 0; color: color-mix(in srgb, currentcolor 78%, transparent); }`,
    host: `{ '[class.centred]': 'centred()' }`,
    members: `  readonly heading = input('');
  readonly text = input('');
  /** What a page opens with is its title, so there it is 1. */
  readonly level = input<1 | 2>(2);
  readonly centred = input(false, { transform: booleanAttribute });

  protected readonly anchorOf = anchorOf;`,
  }),
  plain(
    'anchor-of',
    `/** The \`id\` of the block with this heading, for a link to it: "Sizes & fit" is at \`#sizes-fit\`. */
export const anchorOf = (heading: string) =>
  heading
    .toLowerCase()
    .split(/[^\\p{L}\\p{N}]+/u)
    .filter(Boolean)
    .join('-');`,
  ),
  spec(
    `BlockHeading`,
    `describe(BlockHeading, () => {
  it('leaves no empty heading behind', async () => {
    TestBed.createComponent(BlockHeading, { bindings: [inputBinding('text', () => 'Only a sentence')] });

    expect(await screen.findByText('Only a sentence')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('can be found by a link to its heading', async () => {
    TestBed.createComponent(BlockHeading, { bindings: [inputBinding('heading', () => 'Größen & Maße')] });

    expect(await screen.findByRole('heading', { name: 'Größen & Maße' })).toHaveProperty('id', 'größen-maße');
  });

  it.each([1, 2] as const)('can be a heading of level %i', async (level) => {
    TestBed.createComponent(BlockHeading, { bindings: [inputBinding('heading', () => 'Close to you'), inputBinding('level', () => level)] });

    expect(await screen.findByRole('heading', { level, name: 'Close to you' })).toBeInstanceOf(HTMLElement);
  });
});
`,
  ),
  component({
    name: `BlockSearch`,
    doc: 'One large field to search the market with. It is a real form with an address, so it already works while the page is still loading.',
    template: `<form role="search" method="get" [action]="address()" (submit)="search($event)">
  <ds-icon name="search" [size]="22" />
  <input #words type="search" name="q" enterkeyhint="search" autocomplete="off" [placeholder]="placeholder() | text" [attr.aria-label]="'Search' | text" />
  <button type="submit"><span>{{ 'Search' | text }}</span><ds-icon name="arrow-right" /></button>
</form>`,
    styles: `:host { display: block; container-type: inline-size; }
form { display: flex; align-items: center; gap: calc(var(--space) * 3); min-block-size: 3.75rem; padding: calc(var(--space) * 1.5); padding-inline-start: calc(var(--space) * 5); border: 1px solid var(--color-border); border-radius: var(--search-radius, 99px); background: var(--color-surface); color: var(--color-text); box-shadow: var(--shadow); font-family: var(--font-body); }
form:focus-within { border-color: var(--color-focus); outline: 2px solid var(--color-focus); outline-offset: -1px; }
form > ds-icon { flex: none; color: var(--color-text-muted); }
input { flex: 1; min-inline-size: 0; block-size: 2.75rem; padding: 0; border: 0; outline: 0; appearance: none; background: transparent; color: inherit; font: inherit; font-size: 1.0625rem; }
input::placeholder { color: var(--color-text-muted); opacity: 1; }
button { flex: none; display: grid; place-items: center; min-inline-size: 3rem; block-size: 3rem; padding: 0 calc(var(--space) * 6); border: 0; border-radius: calc(var(--search-radius, 99px) - var(--space)); background: var(--color-primary); color: var(--color-on-primary); font: 600 1rem var(--font-body); cursor: pointer; }
button:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
button ds-icon { display: none; }
@container (width < 24rem) {
  form { padding-inline-start: calc(var(--space) * 4); }
  button { padding: 0; }
  button span { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }
  button ds-icon { display: block; }
}`,
    members: `  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);
  private readonly words = viewChild.required<ElementRef<HTMLInputElement>>('words');

  readonly placeholder = input('What are you looking for?');

  protected readonly address = computed(() => marketUrl(this.market.configuration().market, 'search/results'));

  protected async search(event: Event): Promise<void> {
    event.preventDefault();
    const words = this.words().nativeElement.value.trim();
    await this.router.navigate([this.address()], { queryParams: words ? { q: words } : {} });
  }`,
  }),
  spec(
    `BlockSearch`,
    `describe(BlockSearch, () => {
  it('leads to what somebody looks for', async () => {
    mountSearch();
    const user = userEvent.setup();

    await user.type(await screen.findByRole('searchbox', { name: 'Search' }), ' oak bench {enter}');

    await expect.poll(() => TestBed.inject(Router).url).toBe('/wheels/search/results?q=oak%20bench');
  });

  it('works as a plain form before the page is ready', async () => {
    mountSearch();

    await expect.poll(() => screen.getByRole('search').getAttribute('action')).toBe('/wheels/search/results');
  });

  function mountSearch() {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideRouter([{ path: '**', children: [] }])],
    });
    TestBed.createComponent(BlockSearch);
  }
});
`,
  ),
];

/** What only one group of blocks needs, by its name in the plan. */
const PARTS = {
  'ad label': adLabelParts,
  offer: offerParts,
  code: codeParts,
  day: dayParts,
  'open now': openNowParts,
  'opening hours': openingHoursParts,
};

/** Nothing for a group whose parts nobody wrote yet. */
export function blockUiParts({ typeName, planned }) {
  if (planned.parts.some((part) => !PARTS[part])) return undefined;
  return planned.parts.flatMap((part) => PARTS[part](typeName));
}

/** What tells an ad apart from everything else on a page. */
function adLabelParts(typeName) {
  return [
    component({
      name: `${typeName}AdLabel`,
      doc: 'Says that something is an ad, and who paid for it. Every ad has it.',
      template: `<b>{{ 'Ad' | text }}</b>
<span>{{ 'Paid for by {seller}' | text: { seller: campaign().advertiserName } }}</span>`,
      styles: `:host { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 1) calc(var(--space) * 2); color: var(--color-text-muted); font: 400 0.8125rem / 1.3 var(--font-body); }
b { padding: 1px calc(var(--space) * 1.5); border: 1px solid currentcolor; border-radius: calc(var(--radius) / 2); font-weight: 600; }`,
      members: '  readonly campaign = input.required<Campaign>();',
    }),
    spec(
      `${typeName}AdLabel`,
      `describe(${typeName}AdLabel, () => {
  it('says who paid', async () => {
    TestBed.createComponent(${typeName}AdLabel, {
      bindings: [inputBinding('campaign', () => campaignMother.build({ advertiserName: 'Harbour Supply' }))],
    });

    expect(await screen.findByText('Ad')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Paid for by Harbour Supply')).toBeInstanceOf(HTMLElement);
  });
});
`,
    ),
  ];
}

/** What a promotion gives, in words. */
function offerParts(typeName) {
  return [
    component({
      name: `${typeName}Offer`,
      doc: 'What a promotion gives, in words: "20% off". Only what it says about itself.',
      template: `@let one = promotion();
@switch (one.kind) {
  @case ('percentage') {
    @if (one.percentage; as percentage) {
      {{ '{share} off' | text: { share: (percentage / 100 | number: { style: 'percent' }) } }}
    }
  }
  @case ('amount') {
    @if (one.amount; as amount) {
      {{ '{amount} off' | text: { amount: (amount | money) } }}
    }
  }
  @case ('free-delivery') { {{ 'Free delivery' | text }} }
  @case ('bundle') { {{ 'Cheaper together' | text }} }
  @case ('reward') { {{ 'A reward with your order' | text }} }
}`,
      members: '  readonly promotion = input.required<Promotion>();',
    }),
    spec(
      `${typeName}Offer`,
      `describe(${typeName}Offer, () => {
  it.each([
    [{ kind: 'percentage', percentage: 20 }, '20% off'],
    [{ kind: 'amount', amount: { amount: 15, currency: 'EUR' } }, '€15 off'],
    [{ kind: 'free-delivery' }, 'Free delivery'],
    // It never makes up a number that isn't there.
    [{ kind: 'percentage', percentage: undefined }, ''],
  ] satisfies [Partial<Promotion>, string][])('says what %o gives', async (changes, words) => {
    const offer = TestBed.createComponent(${typeName}Offer, {
      bindings: [inputBinding('promotion', () => promotionMother.build(changes))],
    });
    await offer.whenStable();

    expect(offer.nativeElement.textContent?.trim()).toBe(words);
  });
});
`,
    ),
  ];
}

/** Something to copy, such as what to type while paying. */
function codeParts(typeName) {
  return [
    component({
      name: `${typeName}Code`,
      doc: 'The code of a promotion, to copy with one press. Its text can be selected where copying isn’t allowed.',
      template: `<button type="button" [attr.aria-label]="'Copy the code {code}' | text: { code: code() }" (click)="copy()">
  <span class="code">{{ code() }}</span>
  <ds-icon [name]="isCopied() ? 'check' : 'copy'" />
</button>
<span class="said" role="status">{{ (isCopied() ? 'Copied' : '') | text }}</span>`,
      styles: `:host { display: inline-block; }
button { display: inline-flex; align-items: center; gap: calc(var(--space) * 2); min-block-size: 40px; padding: 0 calc(var(--space) * 3); border: 1.5px dashed currentcolor; border-radius: var(--radius); background: transparent; color: inherit; font: inherit; cursor: copy; }
button:focus-visible { outline: 2px solid currentcolor; outline-offset: 2px; }
@media (hover: hover) { button:hover { background: color-mix(in srgb, currentcolor 12%, transparent); } }
@media (pointer: coarse) { button { min-block-size: 44px; } }
.code { font: 600 0.9375rem ui-monospace, monospace; letter-spacing: 0.06em; user-select: all; }
.said { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }`,
      members: `  private readonly window = inject(DOCUMENT).defaultView;

  readonly code = input.required<string>();

  protected readonly isCopied = signal(false);

  protected async copy(): Promise<void> {
    try {
      await this.window?.navigator.clipboard.writeText(this.code());
      this.isCopied.set(true);
    } catch {
      // The browser doesn't allow it here. The code is there to read.
    }
  }`,
    }),
    spec(
      `${typeName}Code`,
      `describe(${typeName}Code, () => {
  it('copies the code and says so', async () => {
    const user = userEvent.setup();
    TestBed.createComponent(${typeName}Code, { bindings: [inputBinding('code', () => 'SPRING')] });

    await user.click(await screen.findByRole('button', { name: 'Copy the code SPRING' }));

    expect(await screen.findByText('Copied')).toBeInstanceOf(HTMLElement);
    await expect(navigator.clipboard.readText()).resolves.toBe('SPRING');
  });
});
`,
    ),
  ];
}

/** For blocks that write a day larger than the text around it. */
function dayParts(typeName) {
  const name = camel(`${typeName} day`);
  return [
    plain(
      `${typeName}DayPipe`,
      `/** Only a part of a day or time, in the language of the market: \`{{ event.startsAt | ${name}: { month: 'short' } }}\` */
@Pipe({
  name: '${name}',
  pure: false,
})
export class ${typeName}DayPipe implements PipeTransform {
  private readonly texts = inject(Texts);

  transform(date: string | null | undefined, parts: Intl.DateTimeFormatOptions): string {
    if (!date) return '';
    // The server and the browser must write the same day.
    return new Intl.DateTimeFormat(this.texts.language(), { ...parts, timeZone: 'UTC' }).format(new Date(date));
  }
}
`,
      { from: { Pipe: '@angular/core', PipeTransform: '@angular/core' } },
    ),
    spec(
      `${typeName}DayPipe`,
      `describe(${typeName}DayPipe, () => {
  it.each([
    ['en', 'May 20'],
    ['de', '20. Mai'],
  ])('writes a day the way it is written in "%s"', async (language, written) => {
    TestBed.configureTestingModule({ providers: [provideMarket({ language })] });
    TestBed.createComponent(Poster);

    expect(await screen.findByText(written)).toBeInstanceOf(HTMLElement);
  });

  @Component({
    imports: [${typeName}DayPipe],
    template: \`<p>{{ '2027-05-20T19:30:00Z' | ${name}: { day: 'numeric', month: 'long' } }}</p>\`,
  })
  class Poster {}
});
`,
    ),
  ];
}

/** Whether somebody can go to a store right now. */
function openNowParts(typeName) {
  const day = camel(`${typeName} day`);
  return [
    component({
      name: `${typeName}OpenNow`,
      doc: 'Whether a store is open right now, until when, and otherwise when it opens or why it is closed. By the clock of the store.',
      template: `@if (says(); as it) {
  @if (it.closes) {
    <span class="open">{{ 'Open until {time}' | text: { time: (onClock(it.closes) | ${day}: { timeStyle: 'short' }) } }}</span>
  } @else if (it.reason) {
    <span>{{ 'Closed today: {reason}' | text: { reason: it.reason } }}</span>
  } @else if (it.next) {
    <span>{{ 'Closed. Opens {day} at {time}' | text: { day: (onWeekday(it.next.weekday) | ${day}: { weekday: 'long' }), time: (onClock(it.next.opens) | ${day}: { timeStyle: 'short' }) } }}</span>
  } @else {
    <span>{{ 'Closed' | text }}</span>
  }
}`,
      styles: `:host { display: block; min-block-size: 1.45em; font: 400 0.9375rem / 1.45 var(--font-body); color: var(--color-text-muted); }
.open { color: var(--color-success); font-weight: 600; }
span::before { content: ''; display: inline-block; inline-size: 0.5em; block-size: 0.5em; margin-inline-end: 0.5em; border-radius: 50%; background: currentcolor; vertical-align: 0.1em; }`,
      members: `  readonly store = input.required<Store>();

  /** Only in the browser: what the server wrote may be some minutes old. */
  private readonly now = signal<Date | undefined>(undefined);

  protected readonly onClock = onClock;
  protected readonly onWeekday = onWeekday;
  protected readonly says = computed(() => {
    const now = this.now();
    if (!now) return undefined;
    const store = this.store();
    const { hours, timeZone } = store;
    if (isStoreOpenAt(store, now)) {
      return { closes: hours.find((entry) => isOpenAt([entry], now, timeZone))?.closes };
    }
    const reason = storeClosureAt(store, now)?.reason;
    const next = nextOpening(hours, now, timeZone);
    // On a holiday it doesn't open either, so nobody should come.
    const isWrong = next && this.isClosedOn(next.weekday, now);
    return { reason, next: isWrong ? undefined : next };
  });

  constructor() {
    afterNextRender(() => this.now.set(new Date()));
  }

  private isClosedOn(weekday: number, now: Date): boolean {
    const store = this.store();
    const day = Array.from({ length: 7 }, (_, days) => new Date(now.getTime() + days * 86_400_000)).find(
      (moment) => (new Date(dayAt(moment, store.timeZone)).getUTCDay() || 7) === weekday,
    );
    return !!day && !!storeClosureAt(store, day);
  }`,
    }),
    plain(
      'on-clock',
      `/** \`09:30\` as a moment, to write it the way people do in the language of the market. */
export const onClock = (time: string) => \`1970-01-01T\${time}:00Z\`;

/** A day that is a Monday for 1 and a Sunday for 7. */
export const onWeekday = (weekday: number) => \`2024-01-0\${weekday}T00:00:00Z\`;`,
      { isPrivate: true },
    ),
    spec(
      `${typeName}OpenNow`,
      `describe(${typeName}OpenNow, () => {
  const USUAL = {
    status: 'open',
    timeZone: 'Europe/Vienna',
    hours: [
      { weekday: 1, opens: '09:00', closes: '18:00' },
      { weekday: 2, opens: '10:00', closes: '18:00' },
    ],
    closures: [],
  } satisfies Partial<Store>;

  // A Monday, at one o'clock in Vienna and at seven in the evening.
  const NOON = '2026-03-09T12:00:00Z';
  const EVENING = '2026-03-09T18:00:00Z';

  it.each([
    ['is open', NOON, {}, 'Open until 6:00 PM'],
    ['opens again', EVENING, {}, 'Closed. Opens Tuesday at 10:00 AM'],
    ['is closed that day', NOON, { closures: [{ from: '2026-03-09', reason: 'Stocktaking' }] }, 'Closed today: Stocktaking'],
    ['never opens', NOON, { hours: [] }, 'Closed'],
    ['would open on a holiday', EVENING, { closures: [{ from: '2026-03-10', reason: 'Holiday' }] }, 'Closed'],
  ] satisfies [string, string, Partial<Store>, string][])('says when it %s', async (_, now, changes, words) => {
    vi.useFakeTimers({ now: new Date(now), toFake: ['Date'] });
    onTestFinished(() => {
      vi.useRealTimers();
    });
    TestBed.createComponent(${typeName}OpenNow, {
      bindings: [inputBinding('store', () => storeMother.build({ ...USUAL, ...changes }))],
    });

    expect(await screen.findByText(words)).toBeInstanceOf(HTMLElement);
  });
});
`,
    ),
  ];
}

/** The week of a store, and the days on which it is different. */
function openingHoursParts(typeName) {
  const day = camel(`${typeName} day`);
  return [
    component({
      name: `${typeName}OpeningHours`,
      doc: 'When a store is open. Days with the same hours share a line, and closed days that are still to come are below.',
      template: `<dl>
  @for (stretch of week(); track stretch.from) {
    <div>
      <dt>{{ onWeekday(stretch.from) | ${day}: { weekday: 'short' } }}@if (stretch.to !== stretch.from) {– {{ onWeekday(stretch.to) | ${day}: { weekday: 'short' } }}}</dt>
      @for (entry of stretch.hours; track entry.opens) {
        <dd>{{ onClock(entry.opens) | ${day}: { timeStyle: 'short' } }}&nbsp;– {{ onClock(entry.closes) | ${day}: { timeStyle: 'short' } }}</dd>
      } @empty {
        <dd class="closed">{{ 'Closed' | text }}</dd>
      }
    </div>
  }
</dl>
@if (closures().length) {
  <ul>
    @for (closure of closures(); track closure.from) {
      <li><b>{{ closure.from | ${day}: { day: 'numeric', month: 'short' } }}@if (closure.until) {– {{ closure.until | ${day}: { day: 'numeric', month: 'short' } }}}</b> {{ 'closed' | text }}: {{ closure.reason }}</li>
    }
  </ul>
}`,
      styles: `:host { display: grid; gap: calc(var(--space) * 3); color: var(--color-text); font: 400 0.9375rem / 1.5 var(--font-body); font-variant-numeric: tabular-nums; }
dl, dd, ul { margin: 0; padding: 0; }
dl { display: grid; gap: calc(var(--space) * 1.5); }
dl div { display: grid; grid-template-columns: 6.5rem auto; }
dd { grid-column: 2; }
.closed, ul { color: var(--color-text-muted); }
ul { list-style: none; }
b { font-weight: 600; }`,
      members: `  readonly store = input.required<Store>();

  protected readonly onClock = onClock;
  protected readonly onWeekday = onWeekday;
  protected readonly week = computed(() => {
    const { hours } = this.store();
    const stretches: { from: number; to: number; hours: Store['hours'] }[] = [];
    for (const weekday of [1, 2, 3, 4, 5, 6, 7]) {
      const own = hours
        .filter((entry) => entry.weekday === weekday)
        .sort((one, other) => one.opens.localeCompare(other.opens));
      const last = stretches.at(-1);
      if (last && saysTheSame(last.hours, own)) last.to = weekday;
      else stretches.push({ from: weekday, to: weekday, hours: own });
    }
    return stretches;
  });

  /** Only in the browser: the server may still know a day that is over. */
  private readonly today = signal('');
  protected readonly closures = computed(() =>
    this.store().closures.filter(({ from, until = from }) => until >= this.today()).slice(0, 3),
  );

  constructor() {
    afterNextRender(() => this.today.set(dayAt(new Date(), this.store().timeZone)));
  }`,
      before: `const saysTheSame = (one: Store['hours'], other: Store['hours']) =>
  one.length === other.length && one.every(({ opens, closes }, index) => opens === other[index].opens && closes === other[index].closes);`,
    }),
    spec(
      `${typeName}OpeningHours`,
      `describe(${typeName}OpeningHours, () => {
  it('says days with the same hours only once', async () => {
    mountHours({
      hours: [1, 2, 3, 4, 5].map((weekday) => ({ weekday, opens: '09:00', closes: '18:00' })),
      closures: [],
    });

    const terms = await screen.findAllByRole('term');
    expect(terms.map(({ textContent }) => textContent?.replace(/\\s+/g, ' ').trim())).toEqual(['Mon – Fri', 'Sat – Sun']);
    expect(screen.getByText('Closed')).toBeInstanceOf(HTMLElement);
  });

  it('shows both halves of a day with a break', async () => {
    mountHours({
      hours: [
        { weekday: 1, opens: '15:00', closes: '18:00' },
        { weekday: 1, opens: '09:00', closes: '12:00' },
      ],
      closures: [],
    });

    const [morning, afternoon] = await screen.findAllByText(/ – /, { selector: 'dd' });
    expect(morning.textContent).toContain('9:00');
    expect(afternoon.textContent).toContain('3:00');
  });

  it('announces closed days, but not the ones that are over', async () => {
    mountHours({
      closures: [
        { from: '2020-01-01', reason: 'New floors' },
        { from: '2099-12-24', until: '2099-12-26', reason: 'Holidays' },
      ],
    });

    expect(await screen.findByText(/Holidays/)).toBeInstanceOf(HTMLElement);
    await expect.poll(() => screen.queryByText(/New floors/)).toBeNull();
  });

  function mountHours(changes: Partial<Store>) {
    TestBed.createComponent(${typeName}OpeningHours, {
      bindings: [inputBinding('store', () => storeMother.build(changes))],
    });
  }
});
`,
    ),
  ];
}
