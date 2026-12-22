/** Widgets that make a search narrower. They change the search of the page they are on. */
import { filterFields } from '../../filter-fields.mjs';
import { text } from '../../options.mjs';
import { seedOf } from '../../families/about.mjs';
import { BOX, MUTED, PLAIN_LIST } from '../../families/dress.mjs';
import { searching } from './search-results.mjs';

const HOST = ':host { display: block; container-type: inline-size; }';
const FILTERS = {
  name: 'filters',
  type: 'FilterValues',
  value: 'search.query().filters',
};
const CATALOG = `catalog: {
      home: { label: 'Home', attributes: [{ name: 'heating', label: 'Heating', type: 'choice', filter: 'list', options: ['Gas', 'Heat pump'] }] },
      bike: { label: 'Bike', attributes: [] },
    }`;

/** What every widget with filters needs. It works without waiting for results. */
const narrowing = (at) => {
  const base = searching(at);
  return {
    ...base,
    resources: [],
    inputs: [FILTERS],
    outputs: [
      { name: 'applied', type: 'FilterValues', call: 'search.filter($event)' },
    ],
    injects: '  protected readonly search = injectSearch<unknown>();',
    styles: HOST,
    mount: {
      ...base.mount,
      providers: [...base.mount.providers, 'provideFieldRegistryFake()'],
      arrange: `useMarket({ market: 'wheels', ${CATALOG} });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/search', answerSearch(listings, { facets: ['heating'] }));`,
      fixtures: `const listings = [
  { ...listingMother.build({ id: 'demo:1', type: 'home', price: { amount: 80, currency: 'EUR' } }), heating: 'Gas' },
  { ...listingMother.build({ id: 'demo:2', type: 'home', price: { amount: 420, currency: 'EUR' } }), heating: 'Gas' },
  { ...listingMother.build({ id: 'demo:3', type: 'home', price: { amount: 950, currency: 'EUR' } }), heating: 'Heat pump' },
];`,
    },
    proof: undefined,
    testing: [...base.testing, 'core/catalog/testing'],
  };
};

/** All the questions of the catalog. */
export function filterPanel(at) {
  const fields = `<${at.prefix}-filter-panel-fields [draft]="draft.draft()" (changed)="draft.change($event)" />`;
  const wrap = (inside) =>
    `<form [id]="id" [class.open]="isOpen()" (keydown.escape)="close($event)" [interactionApplyingFilters]="filters()" #draft="interactionApplyingFilters" (applied)="applied.emit($event)">
  ${inside}
</form>`;
  const apply = `@if (draft.needsButton() && draft.hasChanges()) {
      <button type="submit" dsButton>{{ 'Show these' | text }}</button>
    }`;
  const clear = `@if (count()) {
      <button type="button" dsButton variant="ghost" (click)="applied.emit({})">{{ 'Clear all' | text }}</button>
    }`;
  const buttons = `<div class="buttons">
    ${apply}
    ${clear}
  </div>`;
  const BUTTONS = `.buttons { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); }`;
  const COUNT = `  protected readonly id = inject(UniqueIds).next('${at.prefix}-filters');
  protected readonly isOpen = signal(false);
  private readonly toggle = viewChild.required('toggle', { read: ElementRef });
  protected readonly count = computed(() => Object.values(this.filters()).filter(isFilterSet).length);

  /** Back to the button that opened it, unless Escape closed a list inside. */
  protected close(event: Event): void {
    if (event.defaultPrevented || !this.isOpen()) return;
    this.isOpen.set(false);
    this.toggle().nativeElement.focus();
  }`;
  const toggle = `<button type="button" dsButton variant="secondary" class="toggle" #toggle [attr.aria-controls]="id" [attr.aria-expanded]="isOpen()" (click)="isOpen.set(!isOpen())">
  <ds-icon name="filter" /> {{ options().title | text }}
  @if (count()) {
    <ds-badge tone="primary" variant="solid">{{ count() }}</ds-badge>
  }
</button>`;
  return {
    ...narrowing(at),
    doc: 'Everything the market lets people choose by: the type, the price and what its catalog asks.',
    options: [text('title', 'Heading', 'Filters')],
    parts: [filterFields('FilterPanelFields')],
    skeleton: 'form',
    designs: {
      sidebar: {
        doc: 'Everything below each other, beside the results.',
        template: `${toggle}
${wrap(`<h3>{{ options().title | text }}</h3>
  ${fields}
  ${buttons}`)}`,
        styles: `h3 { margin: 0; font: 600 1.125rem / 1.3 var(--font-heading); }
form { display: grid; gap: calc(var(--space) * 5); }
${BUTTONS}
.toggle { display: none; }
@media (width < 60rem) {
  :host-context([data-slot='filters']) .toggle { display: inline-flex; }
  :host-context([data-slot='filters']) form { margin-block-start: calc(var(--space) * 4); &:not(.open) { display: none; } }
}`,
        members: COUNT,
      },
      'top bar': {
        doc: 'In a row above the results, each question as wide as it needs.',
        template: `${toggle}
${wrap(`${fields}
  ${buttons}`)}`,
        styles: `form { display: flex; flex-wrap: wrap; align-items: end; gap: calc(var(--space) * 4); ${BOX} }
form > :first-child { flex: 1; }
@container (width >= 48rem) { form > :first-child { grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); align-items: start; } .toggle { display: none; } }
@container (width < 48rem) { form { margin-block-start: calc(var(--space) * 4); &:not(.open) { display: none; } } }
${BUTTONS}`,
        members: COUNT,
      },
    },
    tests: [
      `  it('writes what somebody chooses into the address', async () => {
    mountFilterPanel();

    await userEvent.type(await screen.findByLabelText('Highest price'), '500');

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?f.price=..500');
  });`,
      `  it('asks what the catalog asks about a type', async () => {
    mountFilterPanel();
    expect(screen.queryByRole('checkbox', { name: 'Heat pump' })).toBeNull();

    await userEvent.selectOptions(await screen.findByLabelText('What'), 'home');

    await userEvent.click(await screen.findByRole('checkbox', { name: 'Heat pump' }));
    await expect.poll(() => TestBed.inject(Router).url).toContain('f.heating=Heat%20pump');
  });`,
      `  it('waits behind a button on a phone, and says how much is chosen', async () => {
    mountFilterPanel();
    await TestBed.inject(Router).navigateByUrl('/?f.price=..500');
    const toggle = await screen.findByRole('button', { name: 'Filters 1', hidden: true });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();

    await expect.poll(() => toggle.getAttribute('aria-expanded')).toBe('true');
  });`,
      `  it('closes with Escape, and goes back to its button', async () => {
    mountFilterPanel();
    const toggle = await screen.findByRole('button', { name: 'Filters', hidden: true });
    toggle.click();
    await expect.poll(() => toggle.getAttribute('aria-expanded')).toBe('true');

    screen.getByLabelText('What').focus();
    await userEvent.keyboard('{Escape}');

    expect(document.activeElement).toBe(toggle);
    await expect.poll(() => toggle.getAttribute('aria-expanded')).toBe('false');
  });`,
      `  it('clears everything at once', async () => {
    mountFilterPanel();
    await TestBed.inject(Router).navigateByUrl('/?q=loft&f.price=..500');

    await userEvent.click(await screen.findByRole('button', { name: 'Clear all' }));

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?q=loft');
  });`,
    ],
  };
}

/** What a search is narrowed down by at the moment. */
export function activeFilters(at) {
  const base = narrowing(at);
  const value = `<${at.prefix}-active-filter-value [filter]="filter" />`;
  return {
    ...base,
    doc: 'What the results are narrowed down by, to take away again. Not there without any.',
    options: [],
    skeleton: 'bar',
    resources: [
      {
        name: 'search',
        call: 'injectSearch<unknown>()',
        has: 'search',
        isEmpty: '!active().length',
        empty: 'You see everything there is',
      },
    ],
    injects: '  private readonly market = inject(MarketStore);',
    inputs: [
      { name: 'active', type: 'readonly ActiveFilter[]', value: 'active()' },
    ],
    outputs: [
      { name: 'removed', type: 'string', call: 'remove($event)' },
      { name: 'cleared', call: 'search.clearFilters()' },
    ],
    members: `  protected readonly active = computed((): readonly ActiveFilter[] => {
    const { catalog } = this.market.configuration();
    const attributes = Object.values(catalog).flatMap((type) => type.attributes);
    return Object.entries(this.search.query().filters)
      .filter(([, value]) => isFilterSet(value))
      .map(([name, value]) => {
        const attribute = attributes.find((one) => one.name === name);
        return { name, value, attribute, label: attribute?.label ?? NAMES[name] ?? name };
      });
  });

  protected remove(name: string): void {
    const { filters } = this.search.query();
    void this.search.filter(Object.fromEntries(Object.entries(filters).filter(([one]) => one !== name)));
  }`,
    before: `const NAMES: Readonly<Record<string, string>> = {
  type: 'What',
  price: 'Price',
  saleMode: 'How to buy',
  categoryId: 'Category',
  sellerId: 'Seller',
};`,
    parts: [
      {
        kind: 'component',
        folder: true,
        isPrivate: true,
        name: 'ActiveFilterValue',
        doc: 'What somebody asked for, in words.',
        before: `/** One thing the results are narrowed down by. */
export interface ActiveFilter {
  readonly name: string;
  readonly label: string;
  readonly value: FilterValue;
  /** What the catalog says about it. Prices and the like are no attributes. */
  readonly attribute?: AttributeDefinition;
}`,
        template: `@if (range(); as limits) {
  @if (limits.min !== undefined && limits.max !== undefined) {
    {{ '{from} to {to}' | text: { from: (limits.min | number), to: (limits.max | number) } }}
  } @else if (limits.min !== undefined) {
    {{ 'From {count}' | text: { count: (limits.min | number) } }}
  } @else {
    {{ 'Up to {count}' | text: { count: ((limits.max ?? 0) | number) } }}
  }
  {{ filter().attribute?.unit }}
} @else if (isYes()) {
  {{ 'Yes' | text }}
} @else {
  @for (word of words(); track word; let isFirst = $first) {
    @if (!isFirst) {
      ,
    }
    @if (filter().attribute; as attribute) {
      <core-field surface="table-cell" [attribute]="attribute" [value]="word" />
    } @else {
      {{ (catalog()[word]?.label ?? word) | text }}
    }
  }
}`,
        members: `  readonly filter = input.required<ActiveFilter>();

  private readonly market = inject(MarketStore);
  protected readonly catalog = computed(() => this.market.configuration().catalog);
  protected readonly isYes = computed(() => this.filter().value === true);
  protected readonly words = computed(() => {
    const { value } = this.filter();
    return Array.isArray(value) ? (value as readonly string[]) : [];
  });
  protected readonly range = computed(() => {
    const { value } = this.filter();
    return typeof value === 'object' && !Array.isArray(value) ? (value as RangeFilter) : undefined;
  });`,
      },
    ],
    designs: {
      chips: {
        doc: 'One for each, gone with a press.',
        template: `<ds-chip-group [label]="'You narrowed it down to' | text">
  @for (filter of active(); track filter.name) {
    <ds-chip [removeLabel]="'Remove {filter}' | text: { filter: (filter.label | text) }" (removed)="removed.emit(filter.name)"><small>{{ filter.label | text }}</small> ${value}</ds-chip>
  }
  @if (active().length > 1) {
    <button type="button" dsButton variant="ghost" size="small" (click)="cleared.emit()">{{ 'Clear all' | text }}</button>
  }
</ds-chip-group>`,
        styles: `small { ${MUTED} }`,
      },
    },
    mount: {
      ...base.mount,
      isAsync: true,
      arrange: `${base.mount.arrange}
    await TestBed.inject(Router).navigateByUrl(url);`,
      parameters: [
        ["url = '/?f.heating=Gas&f.price=100..500'", 'readonly url?: string'],
      ],
    },
    proof: { text: '/Heating/' },
    tests: [
      `  it('takes one away, and leaves the others', async () => {
    await mountActiveFilters();

    await userEvent.click(await screen.findByRole('button', { name: 'Remove Price' }));

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?f.heating=Gas');
  });`,
      `  it('says a range in words', async () => {
    await mountActiveFilters({ url: '/?f.price=..500' });

    expect(await screen.findByText(/Up to 500/)).toBeInstanceOf(HTMLElement);
  });`,
      `  it('isn’t there when somebody sees everything', async () => {
    await mountActiveFilters({ url: '/' });

    const words = await screen.findByText('You see everything there is');
    await expect.poll(() => words.closest('[hidden]')).toBeInstanceOf(HTMLElement);
  });`,
    ],
  };
}

/** What most of the results have in common, one press away. */
export function quickFilters(at) {
  const base = narrowing(at);
  const label = `@if (one.attribute; as attribute) {
          <core-field surface="table-cell" [attribute]="attribute" [value]="one.value" />
        } @else {
          {{ one.label | text }}
        }`;
  const small = `<small>{{ one.count | number }}</small>`;
  return {
    ...base,
    doc: 'What most of the results are, and how many: one press narrows them down.',
    options: [],
    skeleton: 'bar',
    resources: [
      {
        name: 'search',
        call: 'injectSearch<unknown>()',
        has: 'search.result()',
        isEmpty: '!choices().length',
        empty: 'There is nothing to choose by here',
      },
    ],
    injects: '  private readonly market = inject(MarketStore);',
    inputs: [
      { name: 'choices', type: 'readonly QuickFilter[]', value: 'choices()' },
    ],
    outputs: [{ name: 'toggled', type: 'QuickFilter', call: 'toggle($event)' }],
    before: `const MOST = 10;

/** Something many of the results have in common. */
export interface QuickFilter {
  readonly name: string;
  readonly value: string;
  readonly label: string;
  readonly count: number;
  readonly isChosen: boolean;
  readonly attribute?: AttributeDefinition;
}`,
    members: `  protected readonly choices = computed((): readonly QuickFilter[] => {
    const { catalog } = this.market.configuration();
    const attributes = Object.values(catalog).flatMap((type) => type.attributes);
    return (this.search.result()?.facets ?? [])
      .flatMap(({ name, options }) =>
        options.map(({ value, count }) => ({
          name,
          value,
          count,
          label: catalog[value]?.label ?? value,
          isChosen: this.chosenIn(name).includes(value),
          attribute: attributes.find((one) => one.name === name),
        })),
      )
      .filter(({ count, isChosen }) => count > 0 || isChosen)
      .sort((one, other) => other.count - one.count)
      .slice(0, MOST);
  });

  protected toggle({ name, value, isChosen }: QuickFilter): void {
    const chosen = this.chosenIn(name);
    void this.search.filter({
      ...this.search.query().filters,
      [name]: isChosen ? chosen.filter((one) => one !== value) : [...chosen, value],
    });
  }

  private chosenIn(name: string): readonly string[] {
    const chosen = this.search.query().filters[name];
    return Array.isArray(chosen) ? (chosen as readonly string[]) : [];
  }`,
    designs: {
      list: {
        doc: 'Below each other, to tick.',
        template: `<ul>
  @for (one of choices(); track one.name + one.value) {
    <li>
      <ds-checkbox [checked]="one.isChosen" (checkedChange)="toggled.emit(one)">${label}</ds-checkbox>
      ${small}
    </li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
li { display: flex; align-items: center; justify-content: space-between; min-block-size: 44px; border-block-end: 1px solid var(--color-border); }
small { ${MUTED} }`,
      },
      tiles: {
        doc: 'Large areas for thumbs, with the number in front.',
        template: `<ul>
  @for (one of choices(); track one.name + one.value) {
    <li>
      <button type="button" [attr.aria-pressed]="one.isChosen" (click)="toggled.emit(one)">
        <strong>{{ one.count | number }}</strong>
        <span>${label}</span>
      </button>
    </li>
  }
</ul>`,
        styles: `${PLAIN_LIST}
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(45%, 9rem), 1fr)); gap: calc(var(--space) * 3); }
button { display: grid; gap: var(--space); inline-size: 100%; min-block-size: 72px; padding: calc(var(--space) * 3); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); color: inherit; font: inherit; text-align: start; cursor: pointer; }
[aria-pressed='true'] { border-color: var(--color-primary); box-shadow: inset 0 0 0 1px var(--color-primary); }
strong { font: 700 1.25rem / 1 var(--font-heading); }`,
      },
    },
    proof: { text: "'Gas'", designs: ['list', 'tiles'] },
    tests: [
      `  it('says how many there are of each', async () => {
    mountQuickFilters({ design: 'list' });

    const rows = await screen.findAllByRole('listitem');
    expect(rows[0].textContent).toMatch(/Gas\\s*2/);
    expect(rows[1].textContent).toMatch(/Heat pump\\s*1/);
  });`,
      `  it('narrows down, and opens up again', async () => {
    mountQuickFilters({ design: 'tiles' });

    await userEvent.click(await screen.findByRole('button', { name: /Heat pump/ }));
    await expect.poll(() => TestBed.inject(Router).url).toBe('/?f.heating=Heat%20pump');

    await userEvent.click(await screen.findByRole('button', { name: /Heat pump/, pressed: true }));
    await expect.poll(() => TestBed.inject(Router).url).toBe('/');
  });`,
    ],
  };
}

/** How prices are spread, and which of them to see. */
export function priceHistogram(at) {
  const base = narrowing(at);
  const slider = `<ds-range-slider [value]="range()" (valueChange)="draft.set($event)" (committed)="changed.emit($event)" [lowest]="lowest()" [highest]="highest()" [label]="'Price' | text" [fromLabel]="'Lowest price' | text" [toLabel]="'Highest price' | text" showValues [format]="money()" />`;
  const RANGE = `  /** What somebody drags at the moment. */
  protected readonly draft = linkedSignal<NumberRange | undefined>(() => {
    this.chosen();
    return undefined;
  });
  protected readonly range = computed((): NumberRange =>
    this.draft() ?? { from: this.chosen().min ?? this.lowest(), to: this.chosen().max ?? this.highest() },
  );
  protected readonly money = computed(() => {
    const { language, currency } = this.market.configuration();
    return (amount: number) => formatMoney({ amount, currency }, language);
  });`;
  const MARKET = '  private readonly market = inject(MarketStore);';
  return {
    ...base,
    doc: 'How the prices of what was found are spread, and which of them somebody wants to see.',
    options: [text('title', 'Heading', 'What do you want to spend?')],
    above: '<h3>{{ options.title | text }}</h3>',
    styles: `${HOST}
h3 { margin: 0 0 calc(var(--space) * 3); font: 600 1rem / 1.3 var(--font-heading); }`,
    skeleton: 'chart',
    resources: [
      {
        name: 'search',
        call: 'injectSearch<{ readonly price: Money }>()',
        has: '!search.error() && search.result()',
        failed: 'We couldn’t search just now',
        isEmpty: 'prices().length < 2 && !isNarrowed()',
        empty: 'There is only one price here',
      },
    ],
    inputs: [
      { name: 'prices', type: 'readonly number[]', value: 'prices()' },
      { name: 'chosen', type: 'RangeFilter', value: 'chosen()' },
      { name: 'lowest', type: 'number', value: 'lowest()' },
      { name: 'highest', type: 'number', value: 'highest()' },
    ],
    outputs: [{ name: 'changed', type: 'NumberRange', call: 'narrow($event)' }],
    injects: '',
    members: `  protected readonly prices = computed(() =>
    (this.search.result()?.items ?? []).map(({ price }) => price.amount).sort((one, other) => one - other),
  );
  protected readonly chosen = computed((): RangeFilter => {
    const { price } = this.search.query().filters;
    return typeof price === 'object' && !Array.isArray(price) ? (price as RangeFilter) : {};
  });
  protected readonly isNarrowed = computed(() => isFilterSet(this.chosen()));
  protected readonly lowest = computed(() => Math.floor(Math.min(this.chosen().min ?? Infinity, this.prices()[0] ?? 0)));
  protected readonly highest = computed(() => Math.ceil(Math.max(this.chosen().max ?? 0, this.prices().at(-1) ?? 0)));

  protected narrow({ from, to }: NumberRange): void {
    // Whoever leaves an end where it is doesn’t want to leave anything out there.
    const price = {
      ...(from > this.lowest() && { min: from }),
      ...(to < this.highest() && { max: to }),
    };
    void this.search.filter({ ...this.search.query().filters, price });
  }`,
    designs: {
      bars: {
        doc: 'A bar for each step, with the two ends below it.',
        template: `<core-histogram [label]="'How the prices are spread' | text" [values]="prices()" [bins]="12" />
${slider}`,
        members: `${MARKET}
${RANGE}`,
      },
    },
    mount: {
      ...base.mount,
      seed: seedOf(at, '{}'),
    },
    proof: { by: 'LabelText', text: "'Highest price'" },
    tests: [
      `  it('shows only what somebody can spend', async () => {
    mountPriceHistogram();

    const most = await screen.findByLabelText('Highest price');
    fireEvent.input(most, { target: { value: '500' } });
    fireEvent.change(most);

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?f.price=..500');
  });`,
      `  it('starts with the cheapest and the most expensive', async () => {
    mountPriceHistogram();

    const [cheapest] = await screen.findAllByLabelText('Lowest price');
    expect((cheapest as HTMLInputElement).value).toBe('80');
    expect((screen.getAllByLabelText('Highest price')[0] as HTMLInputElement).value).toBe('950');
  });`,
    ],
  };
}
