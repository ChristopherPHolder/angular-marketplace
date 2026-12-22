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
  };
};

/** All the questions of the catalog. */
export function filterPanel(at) {
  const fields = (more = '') =>
    `<${at.prefix}-filter-panel-fields [draft]="draft.draft()"${more} (changed)="draft.change($event)" />`;
  const wrap = (inside, name = '') =>
    `<form${name} [interactionApplyingFilters]="filters()" #draft="interactionApplyingFilters" (applied)="applied.emit($event)">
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
  const COUNT = `  protected readonly count = computed(() => Object.values(this.filters()).filter(isFilterSet).length);`;
  const opener = (
    icon,
  ) => `<button type="button" dsButton variant="secondary" aria-haspopup="dialog" (click)="isOpen.set(true)">
  <ds-icon name="${icon}" /> {{ options().title | text }}
  @if (count()) {
    <ds-badge tone="primary" variant="solid">{{ count() }}</ds-badge>
  }
</button>`;
  const done = `<button type="button" dsButton wide (click)="draft.apply(); isOpen.set(false)">{{ 'Show {count} results' | text: { count: total() } }}</button>`;
  return {
    ...narrowing(at),
    doc: 'Everything the market lets people choose by: the type, the price and what its catalog asks.',
    options: [text('title', 'Heading', 'Filters')],
    parts: [filterFields('FilterPanelFields')],
    inputs: [
      FILTERS,
      { name: 'total', type: 'number', value: 'search.result()?.total ?? 0' },
    ],
    skeleton: 'form',
    designs: {
      sidebar: {
        doc: 'Everything below each other, beside the results.',
        template: wrap(`<h3>{{ options().title | text }}</h3>
  ${fields()}
  ${buttons}`),
        styles: `h3 { margin: 0; font: 600 1.125rem / 1.3 var(--font-heading); }
form { display: grid; gap: calc(var(--space) * 5); }
${BUTTONS}`,
        members: COUNT,
      },
      drawer: {
        doc: 'A button that opens the filters at the side, so the results keep the page.',
        template: `${opener('filter')}
<ds-drawer [(open)]="isOpen" [heading]="options().title | text" [closeLabel]="'Close' | text">
  ${wrap(`${fields()}
  ${done}
  ${clear}`)}
</ds-drawer>`,
        styles: `form { display: grid; gap: calc(var(--space) * 5); }`,
        members: `${COUNT}
  protected readonly isOpen = signal(false);`,
      },
      'top bar': {
        doc: 'In a row above the results, each question as wide as it needs.',
        template: wrap(`${fields()}
  ${buttons}`),
        styles: `form { display: flex; flex-wrap: wrap; align-items: end; gap: calc(var(--space) * 4); ${BOX} }
form > :first-child { flex: 1; }
@container (width >= 48rem) { form > :first-child { grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); align-items: start; } }
${BUTTONS}`,
        members: COUNT,
      },
      'full screen': {
        doc: 'The filters take the whole screen, for many questions on a small one.',
        template: `${opener('settings')}
<ds-dialog size="large" [(open)]="isOpen" [heading]="'What matters to you?' | text" [closeLabel]="'Close' | text">
  ${wrap(`${fields()}
  ${done}
  ${clear}`)}
</ds-dialog>`,
        styles: `form { display: grid; gap: calc(var(--space) * 6); }`,
        members: `${COUNT}
  protected readonly isOpen = signal(false);`,
      },
      'step by step': {
        doc: 'One question after the other, for people who don’t know what to choose by.',
        template:
          wrap(`<p>{{ 'Question {step} of {count}' | text: { step: step() + 1, count: questions.length } }}</p>
  <h3>{{ questions[step()].title | text }}</h3>
  ${fields(' [asks]="questions[step()].asks"')}
  <div class="buttons">
    @if (step()) {
      <button type="button" dsButton variant="ghost" (click)="step.set(step() - 1)">{{ 'Back' | text }}</button>
    }
    @if (step() < questions.length - 1) {
      <button type="button" dsButton variant="secondary" (click)="step.set(step() + 1)">{{ 'Next' | text }}</button>
    } @else {
      <button type="button" dsButton (click)="draft.apply()">{{ 'Show {count} results' | text: { count: total() } }}</button>
    }
  </div>`),
        styles: `form { display: grid; gap: calc(var(--space) * 4); ${BOX} }
p, h3 { margin: 0; }
p { ${MUTED} }
h3 { font: 600 1.25rem / 1.3 var(--font-heading); }
.buttons { display: flex; justify-content: end; gap: calc(var(--space) * 2); }`,
        members: `  protected readonly questions = QUESTIONS;
  protected readonly step = signal(0);`,
        before: `const QUESTIONS: readonly { readonly title: string; readonly asks: readonly FilterQuestion[] }[] = [
  { title: 'What are you after?', asks: ['type'] },
  { title: 'What may it cost?', asks: ['price'] },
  { title: 'What else matters?', asks: ['attributes'] },
];`,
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

    await userEvent.selectOptions(await screen.findByLabelText('What'), 'Home');

    await userEvent.click(await screen.findByRole('checkbox', { name: 'Heat pump' }));
    await expect.poll(() => TestBed.inject(Router).url).toContain('f.heating=Heat%20pump');
  });`,
      `  it.each(['drawer', 'full-screen'])('opens on request as “%s”', async (design) => {
    mountFilterPanel({ design });

    await userEvent.click(await screen.findByRole('button', { name: 'Filters' }));

    expect(await screen.findByLabelText('Lowest price')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByRole('button', { name: 'Show 3 results' })).toBeInstanceOf(HTMLElement);
  });`,
      `  it('asks one question after the other', async () => {
    mountFilterPanel({ design: 'step-by-step' });
    expect(await screen.findByLabelText('What')).toBeInstanceOf(HTMLElement);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(await screen.findByLabelText('Highest price')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByLabelText('What')).toBeNull();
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
      { name: 'total', type: 'number', value: 'search.result()?.total ?? 0' },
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
    const { [name]: _gone, ...filters } = this.search.query().filters;
    void this.search.filter(filters);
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
      summary: {
        doc: 'One line that says what somebody looks at, and how to see everything again.',
        template: `<p>
  <strong>{{ '{count} found' | text: { count: total() } }}</strong>
  @for (filter of active(); track filter.name) {
    <span>{{ filter.label | text }}: ${value}</span>
  }
  <button type="button" dsButton variant="ghost" size="small" (click)="cleared.emit()">{{ 'Show everything' | text }}</button>
</p>`,
        styles: `p { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 1) calc(var(--space) * 4); margin: 0; }
span { ${MUTED} }`,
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
  const chips = (
    scrolling,
    inside,
  ) => `<ds-chip-group${scrolling} [label]="'Narrow it down' | text">
  @for (one of choices(); track one.name + one.value) {
    <ds-chip selectable [selected]="one.isChosen" (selectedChange)="toggled.emit(one)">
        ${inside}
    </ds-chip>
  }
</ds-chip-group>`;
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
      full: {
        doc: 'Each with how many there are, in as many lines as it takes.',
        template: chips(
          '',
          `${label}
        ${small}`,
        ),
        styles: `small { ${MUTED} }`,
      },
      compact: {
        doc: 'One line that goes on to the side.',
        template: chips(' scrolling', label),
      },
      menu: {
        doc: 'A button that says how many are chosen, and opens the rest.',
        template: `<ds-popover [(open)]="isOpen" [label]="'Narrow it down' | text">
  <button type="button" dsPopoverTrigger dsButton variant="secondary">
    <ds-icon name="filter" /> {{ 'Narrow it down' | text }}
    @if (chosen()) {
      <ds-badge tone="primary" variant="solid">{{ chosen() }}</ds-badge>
    }
  </button>
  <ul>
    @for (one of choices(); track one.name + one.value) {
      <li>
        <ds-checkbox [checked]="one.isChosen" (checkedChange)="toggled.emit(one)">${label}</ds-checkbox>
        ${small}
      </li>
    }
  </ul>
</ds-popover>`,
        styles: `${PLAIN_LIST}
ul { min-inline-size: 15rem; }
li { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--space) * 4); min-block-size: 44px; }
small { ${MUTED} }`,
        members: `  protected readonly isOpen = signal(false);
  protected readonly chosen = computed(() => this.choices().filter(({ isChosen }) => isChosen).length);`,
      },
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
    proof: { text: "'Gas'", designs: ['full', 'compact', 'list', 'tiles'] },
    tests: [
      `  it('says how many there are of each', async () => {
    mountQuickFilters();

    expect(await screen.findByRole('button', { name: 'Gas 2' })).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('button', { name: 'Heat pump 1' })).toBeInstanceOf(HTMLElement);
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
      'simple range': {
        doc: 'Two fields, for people who know the number.',
        template: `<form (submit)="$event.preventDefault(); changed.emit({ from: +(from.value() || lowest()), to: +(to.value() || highest()) })">
  <input #from dsInput type="number" inputmode="decimal" [attr.aria-label]="'Lowest price' | text" [placeholder]="lowest() | number" [value]="'' + (chosen().min ?? '')" />
  <span aria-hidden="true">–</span>
  <input #to dsInput type="number" inputmode="decimal" [attr.aria-label]="'Highest price' | text" [placeholder]="highest() | number" [value]="'' + (chosen().max ?? '')" />
  <button type="submit" dsButton variant="secondary">{{ 'Show these' | text }}</button>
</form>`,
        styles: `form { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: calc(var(--space) * 2); }
button { grid-column: 1 / -1; }
@container (width >= 28rem) { form { grid-template-columns: 1fr auto 1fr auto; } button { grid-column: auto; } }`,
      },
    },
    mount: {
      ...base.mount,
      seed: seedOf(at, '{}'),
    },
    proof: { by: 'LabelText', text: "'Highest price'" },
    tests: [
      `  it('shows only what somebody can spend', async () => {
    mountPriceHistogram({ design: 'simple-range' });

    await userEvent.type(await screen.findByLabelText('Highest price'), '500{Enter}');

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
