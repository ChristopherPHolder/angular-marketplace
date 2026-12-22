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
h1, h2 { margin: 0; scroll-margin-block-start: calc(var(--space) * 24); font-family: var(--font-heading); font-size: var(--heading-size, clamp(1.25rem, 1rem + 1.5cqi, 2rem)); line-height: 1.15; text-wrap: balance; }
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
  offer: offerParts,
  code: codeParts,
  day: dayParts,
};

export function blockUiParts({ typeName, planned }) {
  return planned.parts.flatMap((part) => PARTS[part](typeName));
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
