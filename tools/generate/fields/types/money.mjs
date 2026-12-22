import { rangeFilter, settings } from '../surfaces.mjs';

const range = rangeFilter({ unit: 'currency()', test: [20, 50.5] });
const options = `
  protected readonly options = computed(() =>
    readPriceOptions(this.attribute().settings),
  );`;
const amount = (value, label, more) => `
<ds-number-input [label]="${label}" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [min]="0" [decimalSeparator]="separator()" [value]="${value}" ${more}>
  <span slot="start">{{ currency() }}</span>
</ds-number-input>`;
const lowest = (label) =>
  amount(
    'draft().amount',
    label,
    '[required]="attribute().required ?? false" (valueChange)="change({ amount: $event })"',
  );

const RANGE = { settings: { range: true } };
const per = (...what) => ({ settings: { per: what } });

const price = {
  type: 'Price',
  numeric: true,
  model: `
export interface Price extends Money {
  /** What it cost before, when it is on sale. */
  readonly was?: number;
  /** The highest price, when \`amount\` is only the lowest one. */
  readonly to?: number;
  /** What it is for when it isn't for the whole: \`month\`, \`100 g\` or \`piece\`. */
  readonly per?: string;
}

/** What a market decides about one of its prices. */
export interface PriceOptions {
  /** Such as tickets from 20 to 40 euros. */
  readonly isRange: boolean;
  /** What sellers can name a price for, such as \`month\` or \`kg\`. Without any, it is for the whole. */
  readonly per: readonly string[];
}

/** How often each period fits into a year. Weeks and days are averages. */
const PER_YEAR: Readonly<Record<string, number>> = {
  day: 365,
  week: 52,
  month: 12,
  quarter: 4,
  year: 1,
};

/** Small amounts, and how many of them make the one people compare by. */
const LARGER: Readonly<Record<string, readonly [string, number]>> = {
  '100 g': ['kg', 10],
  '100 ml': ['l', 10],
};

/** @param settings what the market wrote down for the attribute */
export function readPriceOptions(settings: unknown): PriceOptions {
  const { range, per } = partsOf(settings);
  return {
    isRange: range === true,
    per: Array.isArray(per)
      ? per.filter((one) => typeof one === 'string' && !!one.trim())
      : [],
  };
}

export function readPrice(value: unknown): Price | undefined {
  const { amount, currency, was, to, per } = partsOf(value);
  const price = amountIn(amount);
  const code = currencyIn(currency);
  if (price === undefined || !code) return undefined;
  const before = amountIn(was);
  const highest = amountIn(to);
  const what = textIn(per);
  return {
    amount: Math.min(price, highest ?? price),
    currency: code,
    ...(highest !== undefined && { to: Math.max(price, highest) }),
    // A higher price than before isn't a sale.
    ...(before !== undefined && before > price && { was: before }),
    ...(what && { per: what }),
  };
}

/** How much less it is, in whole percent. */
export function discountOf({ amount, was }: Price): number {
  return was ? Math.floor((1 - amount / was) * 100) : 0;
}

export function isPeriod(per = ''): boolean {
  return per in PER_YEAR;
}

/** All by the month, the kilogram or the liter: €30 a week is more than €100 a month. */
export function comparable(price: Price): Price {
  const { per = '' } = price;
  if (isPeriod(per)) return times(price, PER_YEAR[per] / 12, 'month');
  const [larger, count] = LARGER[per] ?? [];
  return larger && count ? times(price, count, larger) : price;
}

/** What it comes to in a year, for what is paid more often. */
export function yearly(price: Price): Price | undefined {
  const { per = '' } = price;
  return isPeriod(per) && per !== 'year'
    ? times(price, PER_YEAR[per], 'year')
    : undefined;
}

/** That many of it, rounded to cents. */
function times(price: Price, count: number, per: string): Price {
  const cents = (amount: number) => Math.round(amount * count * 100) / 100;
  return {
    amount: cents(price.amount),
    currency: price.currency,
    ...(price.to !== undefined && { to: cents(price.to) }),
    per,
  };
}

/** Three letters. Anything else makes \`Intl\` throw. */
function currencyIn(value: unknown): string | undefined {
  return typeof value === 'string' && /^[A-Z]{3}$/.test(value)
    ? value
    : undefined;
}

function amountIn(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? value
    : undefined;
}`,
  pipes: {
    price: {
      doc: 'Such as "€12", "€20 – €40", "€3.50 / kg" or "€12 per month", and a word for what costs nothing.',
      takes: "isRange = false, as?: 'lowest' | 'compared'",
      code: `
    const price = as === 'compared' ? comparable(value) : value;
    const { amount, currency, per } = price;
    const text =
      amount === 0 && !price.to
        ? this.texts.text('Free')
        : this.amountsOf(price, isRange, as === 'lowest');
    if (!per) return text;
    return isPeriod(per)
      ? \`\${text} \${this.texts.text(\`per \${per}\`)}\`
      : \`\${text}\\u00a0/\\u00a0\${this.texts.text(per)}\`;
  }

  private amountsOf(
    { amount, to, currency }: Price,
    isRange: boolean,
    isShort: boolean,
  ): string {
    const price = this.texts.money({ amount, currency });
    if (to === undefined ? isRange : isShort && to !== amount) {
      return this.texts.text('from {price}', { price });
    }
    if (to === undefined || to === amount) return price;
    return new Intl.NumberFormat(this.texts.language(), {
      style: 'currency',
      currency,
      trailingZeroDisplay: 'stripIfInteger',
    }).formatRange(amount, to);`,
    },
  },
  display: {
    template: `
@if (value(); as price) {
  <strong>{{ price | price: options().isRange }}</strong>
  @if (before(); as before) {
    <s><span class="visually-hidden">{{ 'Before' | text }} </span>{{ before | money }}</s>
    <ds-badge tone="danger">−{{ discount() }}%</ds-badge>
  }
  @if (inAYear(); as year) {
    <span class="other">{{ 'That is {price} a year' | text: { price: year | price } }}</span>
  } @else if (larger(); as larger) {
    <span class="other">({{ larger | price }})</span>
  }
}`,
    styles: `
:host { display: inline-flex; flex-wrap: wrap; align-items: baseline; gap: calc(var(--space) * 2); }
strong { font-size: 1.25em; }
s { color: var(--color-text-muted); }
.other { color: var(--color-text-muted); font-size: 0.875em; }
.visually-hidden { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }`,
    members: `${options}
  protected readonly before = computed<Money | undefined>(() => {
    const price = this.value();
    return price?.was ? { amount: price.was, currency: price.currency } : undefined;
  });
  protected readonly discount = computed(() => {
    const price = this.value();
    return price && discountOf(price);
  });
  /** Without "per year", which the sentence around it says. */
  protected readonly inAYear = computed<Price | undefined>(() => {
    const price = this.value();
    const year = price && yearly(price);
    return year && { ...year, per: undefined };
  });
  /** What a whole kilogram costs when the price is for 100 grams. */
  protected readonly larger = computed(() => {
    const price = this.value();
    if (!price || isPeriod(price.per)) return undefined;
    const larger = comparable(price);
    return larger.per !== price.per ? larger : undefined;
  });`,
  },
  cardLabel: {
    template: `<strong [class.sale]="value()?.was">{{ value() | price: options().isRange : 'lowest' }}</strong>`,
    styles: `
.sale { color: var(--color-danger); }`,
    members: options,
  },
  filter: {
    ...range,
    doc: 'Beside the search results. Listings are compared by their lowest amount, in one currency.',
    template: `
@if (options().isRange) {
  <!-- People have a budget: what starts below it is worth a look. -->
  <label>
    {{ 'At most' | text }}
    <input dsInput #most type="number" step="any" min="0" inputmode="decimal" value="{{ value().max }}" (change)="limit('max', most.value())" />
  </label>
  <span class="unit">{{ currency() }}</span>
} @else {
  ${range.template.trim()}
}`,
    members: `${options}
${range.members}
  /** The one of the attribute, or else of the market. */
  protected readonly currency = computed(
    () => this.attribute().unit ?? this.market.configuration().currency,
  );`,
    tests: [
      ...range.tests,
      [
        'filters what has several prices by a budget',
        `
  const changed = edit($Filter, undefined, ${JSON.stringify(RANGE)});

  await userEvent.type(await screen.findByLabelText('At most'), '50');
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith({ max: 50 });

  await userEvent.clear(screen.getByLabelText('At most'));
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    template: `
@if (options().isRange) {
  <div>
    <!-- Both fields have a name for screen readers already. -->
    <span aria-hidden="true">{{ 'From' | text }}</span>
    ${lowest("'Lowest price' | text")}
  </div>
  <div>
    <span aria-hidden="true">{{ 'To' | text }}</span>
    ${amount('draft().to', "'Highest price' | text", '(valueChange)="change({ to: $event })"')}
  </div>
} @else {
  ${lowest('attribute().label | text')}
}
@if (amounts().length > 1) {
  <select dsSelect [attr.aria-label]="'For how much' | text" [options]="amounts()" [value]="draft().per ?? ''" (valueChange)="change({ per: $event })"></select>
} @else {
  @for (only of amounts(); track only.value) {
    <span class="per">{{ only.label }}</span>
  }
}`,
    styles: `
:host { display: flex; flex-wrap: wrap; align-items: end; gap: calc(var(--space) * 2); }
ds-number-input { flex: 2; min-inline-size: 9em; }
select { flex: 1; min-inline-size: 7em; }
div { display: grid; flex: 1; gap: var(--space); }
span[aria-hidden] { color: var(--color-text-muted); font-size: 0.875em; }
.per { padding-block-end: calc(var(--space) * 3); color: var(--color-text-muted); }`,
    members: `${options}
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  /** New amounts are in the currency of the attribute, or else of the market. */
  protected readonly currency = computed(
    () =>
      this.value()?.currency ??
      this.attribute().unit ??
      this.market.configuration().currency,
  );
  protected readonly amounts = computed<readonly SelectOption[]>(() =>
    this.options().per.map((per) => ({
      value: per,
      label: isPeriod(per)
        ? this.texts.text(\`per \${per}\`)
        : this.texts.text('per {amount}', { amount: this.texts.text(per) }),
    })),
  );
  /** Stays as it was typed for as long as it means the same: 100 to 1 becomes 100 to 150. */
  protected readonly draft = linkedSignal<Price | undefined, Draft>({
    source: this.value,
    computation: (price, previous) =>
      previous && isSame(previous.value, price)
        ? previous.value
        : {
            amount: price?.amount ?? null,
            to: price?.to ?? null,
            per: price?.per ?? this.options().per[0],
          },
  });

  protected change(changes: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(
      readPrice({
        was: this.value()?.was,
        ...this.draft(),
        currency: this.currency(),
      }),
    );
  }`,
    helpers: `
interface Draft {
  readonly amount: number | null;
  readonly to: number | null;
  readonly per?: string;
}

function isSame(draft: Draft, price: Price | undefined): boolean {
  const typed = readPrice({ ...draft, currency: price?.currency ?? 'EUR' });
  return (
    typed?.amount === price?.amount &&
    typed?.to === price?.to &&
    typed?.per === price?.per
  );
}`,
  },
  comparisonCell: {
    doc: 'Next to other listings, all by the month, the kilogram, the liter or the piece.',
    template: "{{ value() | price: options().isRange : 'compared' }}",
    members: options,
  },
  tableCell: {
    template: '{{ value() | price: options().isRange }}',
    members: options,
  },
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'Currency' | text" [help]="'Leave it empty for the currency of the market' | text">
  <select dsSelect [placeholder]="'The one of the market' | text" [options]="currencies()" [value]="settings().unit ?? ''" (valueChange)="change({ unit: $event || undefined })"></select>
</ds-form-field>
<ds-form-field [label]="'What the price is for' | text" [help]="'Such as month, kg or piece. Leave it empty when it is for the whole.' | text">
  <ds-tag-input [label]="'What the price is for' | text" [removeLabel]="'Remove' | text" [value]="options().per" (valueChange)="setOwn({ per: $event.length ? $event : undefined })" />
</ds-form-field>
<ds-switch labelFirst [checked]="options().isRange" (checkedChange)="setOwn({ range: $event || undefined })">
  {{ 'From a lowest to a highest price' | text }}
</ds-switch>`,
    members: `
  protected readonly options = computed(() =>
    readPriceOptions(this.settings().settings),
  );
  protected readonly currencies = computed<SelectOption[]>(() => {
    const names = new Intl.DisplayNames(this.texts.language(), {
      type: 'currency',
    });
    return CURRENCIES.map((code) => ({
      value: code,
      label: \`\${names.of(code)} (\${code})\`,
    }));
  });
`,
    helpers: `
const CURRENCIES = [
  'EUR',
  'USD',
  'GBP',
  'CHF',
  'SEK',
  'NOK',
  'DKK',
  'PLN',
  'CZK',
  'CAD',
  'AUD',
  'JPY',
];`,
    tests: [
      [
        'lets the market choose another currency than its own',
        `
  const changed = edit($Settings);

  await userEvent.selectOptions(await screen.findByLabelText('Currency'), 'CHF');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'CHF' });`,
      ],
      [
        'lets the market say what a price is for',
        `
  const changed = edit($Settings, undefined, ${JSON.stringify(per('kg'))});

  await userEvent.type(await screen.findByRole('textbox', { name: 'What the price is for' }), 'bunch{Enter}');
  expect(changed).toHaveBeenLastCalledWith({ ...attribute, ...${JSON.stringify(per('kg', 'bunch'))} });

  await userEvent.click(screen.getByLabelText('From a lowest to a highest price'));
  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    settings: { per: ['kg', 'bunch'], range: true },
  });`,
      ],
    ],
  }),
  shows: [
    [{ amount: 1200, currency: 'EUR' }, '€1,200'],
    [{ amount: 60, currency: 'EUR', was: 80 }, '€60Before €80−25%'],
    [{ amount: 60, currency: 'EUR', was: 50 }, '€60'],
    [{ amount: 0, currency: 'USD' }, 'Free'],
    [{ amount: 20, to: 40, currency: 'EUR' }, '€20 – €40', RANGE],
    [{ amount: 40, to: 20, currency: 'EUR' }, '€20 – €40', RANGE],
    [{ amount: 35, currency: 'EUR' }, 'from €35', RANGE],
    [{ amount: 35, to: 35, currency: 'EUR' }, '€35', RANGE],
    [{ amount: 3.5, currency: 'EUR', per: 'kg' }, '€3.50 / kg'],
    [
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€0.45 / 100 g(€4.50 / kg)',
    ],
    [
      { amount: 12, currency: 'EUR', per: 'month' },
      '€12 per monthThat is €144 a year',
    ],
    [{ amount: 99, currency: 'EUR', per: 'year' }, '€99 per year'],
  ],
  hides: [
    12,
    { amount: 12 },
    { amount: '12', currency: 'EUR' },
    { amount: 12, currency: 'euros' },
    { amount: -1, currency: 'EUR' },
    { to: 40, currency: 'EUR' },
    null,
  ],
  short: [
    ['CardLabel', { amount: 12.5, currency: 'EUR' }, '€12.50'],
    ['CardLabel', { amount: 20, to: 40, currency: 'EUR' }, 'from €20'],
    [
      'CardLabel',
      { amount: 950, currency: 'EUR', per: 'month' },
      '€950 per month',
    ],
    ['TableCell', { amount: 1200, currency: 'JPY' }, '¥1,200'],
    ['TableCell', { amount: 20, to: 40, currency: 'USD' }, '$20 – $40'],
    [
      'TableCell',
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€0.45 / 100 g',
    ],
    ['ComparisonCell', { amount: 60, currency: 'EUR', was: 80 }, '€60'],
    ['ComparisonCell', { amount: 20, currency: 'EUR' }, 'from €20', RANGE],
    [
      'ComparisonCell',
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€4.50 / kg',
    ],
    [
      'ComparisonCell',
      { amount: 30, currency: 'EUR', per: 'week' },
      '€130 per month',
    ],
  ],
  tests: [
    [
      'puts a new price in the currency of the market',
      `
  useMarket({ currency: 'CHF' });
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByRole('spinbutton'), '12.5');

  expect(changed).toHaveBeenLastCalledWith({ amount: 12.5, currency: 'CHF' });`,
    ],
    [
      'keeps the currency a price was in',
      `
  useMarket({ currency: 'CHF' });
  const changed = edit($FormInput, { amount: 10, currency: 'SEK' });

  await userEvent.type(await screen.findByRole('spinbutton'), '0');

  expect(changed).toHaveBeenLastCalledWith({ amount: 100, currency: 'SEK' });`,
    ],
    [
      'asks for the highest price too, but can do without',
      `
  const changed = edit($FormInput, undefined, ${JSON.stringify(RANGE)});

  await userEvent.type(await screen.findByLabelText('Lowest price'), '20');
  expect(changed).toHaveBeenLastCalledWith({ amount: 20, currency: 'EUR' });

  await userEvent.type(screen.getByLabelText('Highest price'), '40');
  expect(changed).toHaveBeenLastCalledWith({ amount: 20, to: 40, currency: 'EUR' });`,
    ],
    [
      'leaves a price alone while another one is typed',
      `
  edit($FormInput, undefined, ${JSON.stringify(RANGE)});

  await userEvent.type(await screen.findByLabelText('Lowest price'), '100');
  const highest = screen.getByLabelText<HTMLInputElement>('Highest price');
  await userEvent.type(highest, '150');

  await expect.poll(() => highest.value).toBe('150');`,
    ],
    [
      'asks what the price is for, with the words of the market',
      `
  const changed = edit($FormInput, undefined, ${JSON.stringify(per('kg', 'bunch'))});

  await userEvent.selectOptions(await screen.findByLabelText('For how much'), 'bunch');
  expect(screen.getAllByRole('option').map((one) => one.textContent.trim())).toEqual(['per kg', 'per bunch']);
  await userEvent.type(screen.getByRole('spinbutton'), '3.5');

  expect(changed).toHaveBeenLastCalledWith({ amount: 3.5, currency: 'EUR', per: 'bunch' });`,
    ],
    [
      'does not ask when there is only one answer',
      `
  const changed = edit($FormInput, undefined, ${JSON.stringify(per('month'))});

  await userEvent.type(await screen.findByRole('spinbutton'), '12');

  expect(changed).toHaveBeenLastCalledWith({ amount: 12, currency: 'EUR', per: 'month' });
  screen.getByText('per month');
  expect(screen.queryByRole('combobox')).toBeNull();`,
    ],
  ],
};

export const money = { price };
