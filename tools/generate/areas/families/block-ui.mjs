/** `blocks/<domain>/ui`: what the blocks of a domain share. */
import { component, plain, spec } from '../code.mjs';
import { camel } from '../../names.mjs';

/** Domains with blocks that show one thing after another in the same place. */
const TAKES_TURNS = ['banners', 'heroes', 'carousels', 'social-proof'];
/** Domains with rows that scroll sideways and need buttons to do so. */
const HAS_RAILS = ['carousels', 'social-proof', 'feeds', 'offers'];
/** Domains with blocks one can search from. */
const SEARCHES = ['heroes', 'navigation', 'notices'];
/** Domains with blocks that write a day in parts, such as only its number. */
const WRITES_DAYS = ['heroes', 'feeds'];

export function blockUiParts(domain) {
  const { typeName, entities } = domain;
  return [
    component({
      name: `${typeName}Heading`,
      doc: 'What a block starts with. Draws nothing when a market leaves both out.',
      template: `@if (heading()) {
  <h2>{{ heading() | text }}</h2>
}
@if (text()) {
  <p>{{ text() | text }}</p>
}`,
      styles: `:host { display: grid; gap: calc(var(--space) * 2); }
:host(.centred) { text-align: center; justify-items: center; }
h2 { margin: 0; font-family: var(--font-heading); font-size: var(--heading-size, clamp(1.25rem, 1rem + 1.5cqi, 2rem)); line-height: 1.15; text-wrap: balance; }
p { max-inline-size: 60ch; margin: 0; color: color-mix(in srgb, currentcolor 78%, transparent); }`,
      host: `{ '[class.centred]': 'centred()' }`,
      members: `  readonly heading = input('');
  readonly text = input('');
  readonly centred = input(false, { transform: booleanAttribute });`,
    }),
    spec(
      `${typeName}Heading`,
      `describe(${typeName}Heading, () => {
  it('leaves no empty heading behind', async () => {
    TestBed.createComponent(${typeName}Heading, { bindings: [inputBinding('text', () => 'Only a sentence')] });

    expect(await screen.findByText('Only a sentence')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('is a heading of the second level, below the title of the page', async () => {
    TestBed.createComponent(${typeName}Heading, { bindings: [inputBinding('heading', () => 'Close to you')] });

    expect(await screen.findByRole('heading', { level: 2, name: 'Close to you' })).toBeInstanceOf(HTMLElement);
  });
});
`,
    ),
    component({
      name: `${typeName}Action`,
      doc: 'The button a block leads to: a page in this market, or an address elsewhere.',
      template: `@if (label() && link()) {
  @if (isElsewhere()) {
    <a dsButton [variant]="variant()" [href]="link()" target="_blank" rel="noopener">{{ label() | text }}</a>
  } @else {
    <a dsButton [variant]="variant()" [coreMarketLink]="link()">{{ label() | text }}</a>
  }
}`,
      members: `  readonly label = input('');
  readonly link = input('');
  readonly variant = input<ButtonVariant>('primary');

  protected readonly isElsewhere = computed(() => /^https?:/.test(this.link()));`,
    }),
    spec(
      `${typeName}Action`,
      `describe(${typeName}Action, () => {
  it('stays in the market for a page of the market', async () => {
    mountAction('discovery/deals');

    expect(await screen.findByRole('link', { name: 'Have a look' })).toHaveProperty('pathname', '/wheels/discovery/deals');
  });

  it('opens another address in a new tab', async () => {
    mountAction('https://harbour.example/fair');

    const link = await screen.findByRole('link', { name: 'Have a look' });
    expect(link).toHaveProperty('href', 'https://harbour.example/fair');
    expect(link).toHaveProperty('target', '_blank');
  });

  it('is not there without an address', async () => {
    mountAction('');
    await TestBed.inject(ApplicationRef).whenStable();

    expect(screen.queryByRole('link')).toBeNull();
  });

  function mountAction(link: string) {
    TestBed.configureTestingModule({ providers: [provideMarket({ market: 'wheels' }), provideRouter([])] });
    TestBed.createComponent(${typeName}Action, {
      bindings: [inputBinding('label', () => 'Have a look'), inputBinding('link', () => link)],
    });
  }
});
`,
      { from: { ApplicationRef: '@angular/core' } },
    ),
    ...(entities.some(({ name }) => name === 'promotion')
      ? promotionParts(typeName)
      : []),
    ...(TAKES_TURNS.includes(domain.name) ? turnParts(typeName) : []),
    ...(HAS_RAILS.includes(domain.name) ? railParts(typeName) : []),
    ...(SEARCHES.includes(domain.name) ? searchParts(typeName) : []),
    ...(WRITES_DAYS.includes(domain.name) ? dayParts(typeName) : []),
  ];
}

/** For rows that scroll, with whatever is in them. */
function railParts(typeName) {
  const selector = camel(`blocks ${typeName} rail`);
  return [
    plain(
      `${typeName}Rail`,
      `/**
 * A row that scrolls sideways, for looks \`ds-swiper\` can't draw. Fingers, the
 * wheel and the arrow keys scroll it like anything else. This only knows where
 * it is, and moves it for buttons:
 *
 * \`<ul ${selector} #rail="rail" [label]="'New here' | text">\`
 */
@Directive({
  selector: '[${selector}]',
  exportAs: 'rail',
  host: { tabindex: '0', '[attr.aria-label]': 'label()', '(scroll)': 'follow()' },
})
export class ${typeName}Rail {
  readonly label = input.required<string>();
  /** Things stop in the middle, and the buttons move by one instead of by what fits. */
  readonly centred = input(false, { transform: booleanAttribute });

  private readonly row = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly window = inject(DOCUMENT).defaultView;

  /** The one closest to the middle, or to the start. */
  readonly at = signal(0);
  readonly isAtStart = signal(true);
  readonly isAtEnd = signal(false);

  constructor() {
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      this.follow();
      if (!this.window?.ResizeObserver) return;
      const observer = new this.window.ResizeObserver(() => this.follow());
      observer.observe(this.row);
      destroyed.onDestroy(() => observer.disconnect());
    });
  }

  next(): void {
    this.move(1);
  }

  previous(): void {
    this.move(-1);
  }

  goTo(index: number): void {
    const to = this.row.children[index];
    if (to) this.scrollBy(this.distanceTo(to));
  }

  protected follow(): void {
    const { scrollLeft, scrollWidth, clientWidth, children } = this.row;
    this.isAtStart.set(Math.abs(scrollLeft) < 2);
    this.isAtEnd.set(Math.abs(scrollLeft) + clientWidth > scrollWidth - 2);
    const distances = [...children].map((child) => Math.abs(this.distanceTo(child)));
    this.at.set(Math.max(0, distances.indexOf(Math.min(...distances))));
  }

  private move(by: 1 | -1): void {
    if (this.centred()) return this.goTo(this.at() + by);
    const isRightToLeft = this.window?.getComputedStyle(this.row).direction === 'rtl';
    this.scrollBy(by * (isRightToLeft ? -1 : 1) * this.row.clientWidth * 0.85);
  }

  /** In pixels to the right. */
  private distanceTo(child: Element): number {
    const [row, one] = [this.row, child].map((element) => element.getBoundingClientRect());
    if (this.centred()) return one.left + one.width / 2 - (row.left + row.width / 2);
    const isRightToLeft = this.window?.getComputedStyle(this.row).direction === 'rtl';
    return isRightToLeft ? one.right - row.right : one.left - row.left;
  }

  /** The styles say whether it glides there or jumps. */
  private scrollBy(left: number): void {
    this.row.scrollBy?.({ left });
  }
}
`,
    ),
    spec(
      `${typeName}Rail`,
      `describe(${typeName}Rail, () => {
  it('can be reached with the keyboard and has a name', async () => {
    mountRail();

    expect(await screen.findByRole('list', { name: 'New here' })).toHaveProperty('tabIndex', 0);
  });

  it.each([
    ['Next', 340],
    ['Previous', -340],
  ])('moves by what fits for "%s"', async (name, left) => {
    const row = mountRail();

    screen.getByRole('button', { name }).click();

    expect(row.moved).toEqual([left]);
  });

  /** A browser that knows how wide things are. */
  function mountRail() {
    const rail = TestBed.createComponent(Shelf);
    rail.detectChanges();
    const row = screen.getByRole('list');
    const moved: (number | undefined)[] = [];
    Object.defineProperty(row, 'clientWidth', { value: 400 });
    row.scrollBy = ((to: ScrollToOptions) => moved.push(to.left)) as typeof row.scrollBy;
    return { moved };
  }

  @Component({
    imports: [${typeName}Rail],
    template: \`<ul ${selector} label="New here" #rail="rail"><li>One</li><li>Two</li></ul>
      <button type="button" (click)="rail.previous()">Previous</button>
      <button type="button" (click)="rail.next()">Next</button>\`,
  })
  class Shelf {}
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

/** For blocks one can search from. */
function searchParts(typeName) {
  const selector = camel(`blocks ${typeName} searching`);
  return [
    plain(
      `${typeName}Searching`,
      `/**
 * A form that leads to the results. All its fields called \`q\` are searched for
 * together. It is a real form with an address, so it already works while the
 * page is still loading.
 */
@Directive({
  selector: 'form[${selector}]',
  host: {
    role: 'search',
    method: 'get',
    '[attr.action]': 'address()',
    '(submit)': 'search($event)',
  },
})
export class ${typeName}Searching {
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);
  private readonly form = inject<ElementRef<HTMLFormElement>>(ElementRef);

  protected readonly address = computed(() =>
    marketUrl(this.market.configuration().market, 'search/results'),
  );

  protected async search(event: Event): Promise<void> {
    event.preventDefault();
    const words = [...this.form.nativeElement.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[name=q]')]
      .map(({ value }) => value.trim())
      .filter(Boolean)
      .join(' ');
    await this.router.navigate([this.address()], { queryParams: words ? { q: words } : {} });
  }
}
`,
    ),
    component({
      name: `${typeName}Search`,
      doc: 'One large field to search the market with.',
      template: `<form ${selector}>
  <ds-icon name="search" [size]="22" />
  <input type="search" name="q" enterkeyhint="search" autocomplete="off" [placeholder]="placeholder() | text" [attr.aria-label]="'Search' | text" />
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
      members: `  readonly placeholder = input('What are you looking for?');`,
    }),
    spec(
      `${typeName}Search`,
      `describe(${typeName}Search, () => {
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
    TestBed.createComponent(${typeName}Search);
  }
});
`,
    ),
  ];
}

/** For blocks that show several things in one place, one at a time. */
function turnParts(typeName) {
  const selector = camel(`blocks ${typeName} turns`);
  return [
    plain(
      `${typeName}Turns`,
      `/**
 * Counts which of several things has its turn. It moves on by itself when it
 * gets \`seconds\`, waits while somebody points at it or is in it with the
 * keyboard, and leaves moving to people who asked for less of it.
 *
 * \`<div ${selector} #turns="turns" [count]="items().length" [seconds]="6">\`
 */
@Directive({
  selector: '[${selector}]',
  exportAs: 'turns',
  host: {
    '(mouseenter)': 'isPointedAt.set(true)',
    '(mouseleave)': 'isPointedAt.set(false)',
    '(focusin)': 'isInside.set(true)',
    '(focusout)': 'isInside.set(false)',
  },
})
export class ${typeName}Turns {
  readonly count = input.required<number>();
  /** How long each has its turn. With 0 nothing moves by itself. */
  readonly seconds = input(0);
  readonly at = model(0);

  private readonly window = inject(DOCUMENT).defaultView;
  /** Nothing plays on the server, so it sends what everybody sees first. */
  protected readonly isStarted = signal(false);
  protected readonly isPointedAt = signal(false);
  protected readonly isInside = signal(false);

  readonly isPlaying = computed(() => this.isStarted() && this.seconds() > 0 && this.count() > 1);

  constructor() {
    afterNextRender(() =>
      this.isStarted.set(!this.window?.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
    );
    effect((onCleanup) => {
      if (!this.isPlaying() || this.isPointedAt() || this.isInside()) return;
      this.at();
      const timer = setTimeout(() => this.next(), this.seconds() * 1000);
      onCleanup(() => clearTimeout(timer));
    });
  }

  next(): void {
    this.at.update((at) => (at + 1) % this.count());
  }

  previous(): void {
    this.at.update((at) => (at - 1 + this.count()) % this.count());
  }

  /** For the button every moving thing needs. */
  toggle(): void {
    this.isStarted.update((isStarted) => !isStarted);
  }
}
`,
    ),
    spec(
      `${typeName}Turns`,
      `describe(${typeName}Turns, () => {
  it('moves on by itself, and starts again after the last', async () => {
    mountTurns();

    await expect.poll(whoseTurn).toBe('2 of 3');
    await expect.poll(whoseTurn).toBe('3 of 3');
    await expect.poll(whoseTurn).toBe('1 of 3');
  });

  it('waits while somebody is in it', async () => {
    mountTurns();
    screen.getByRole('button').focus();
    const before = whoseTurn();

    await new Promise((resolve) => setTimeout(resolve, 60));

    expect(whoseTurn()).toBe(before);
  });

  it('leaves moving to people who asked for less of it', async () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    onTestFinished(() => void vi.unstubAllGlobals());
    mountTurns();

    await new Promise((resolve) => setTimeout(resolve, 60));

    expect(whoseTurn()).toBe('1 of 3');
  });

  const whoseTurn = () => screen.getByRole('button').textContent?.trim();

  function mountTurns() {
    TestBed.createComponent(Quotes).detectChanges();
  }

  @Component({
    imports: [${typeName}Turns],
    template: \`<div ${selector} #turns="turns" [count]="3" [seconds]="0.02">
      <button type="button">{{ turns.at() + 1 }} of 3</button>
    </div>\`,
  })
  class Quotes {}
});
`,
    ),
  ];
}

/** For blocks about promotions: what one gives, and its code. */
function promotionParts(typeName) {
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
