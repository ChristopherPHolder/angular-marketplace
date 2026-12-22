import { optionSettings, rangeFilter, settings } from '../surfaces.mjs';

/** New amounts are in the currency of the attribute, or else of the market. */
const currency = `
  protected readonly currency = computed(
    () => this.attribute().unit ?? this.market.configuration().currency,
  );`;

const separator = `
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );`;

const readMoney = `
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
}`;

const currencySetting = `
<ds-form-field [label]="'Currency' | text" [help]="'Leave it empty for the currency of the market' | text">
  <select dsSelect [placeholder]="'The one of the market' | text" [options]="currencies()" [value]="settings().unit ?? ''" (valueChange)="change({ unit: $event || undefined })"></select>
</ds-form-field>`;
const currencyMembers = `
  protected readonly currencies = computed<SelectOption[]>(() => {
    const names = new Intl.DisplayNames(this.texts.language(), {
      type: 'currency',
    });
    return CURRENCIES.map((code) => ({
      value: code,
      label: \`\${names.of(code)} (\${code})\`,
    }));
  });
`;
const CURRENCIES = `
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
];`;
const currencySettings = (more = {}) =>
  settings({
    filter: 'range',
    template: currencySetting,
    members: currencyMembers,
    helpers: CURRENCIES,
    tests: [
      [
        'lets the market choose another currency than its own',
        `
  const changed = edit($Settings);

  await userEvent.selectOptions(await screen.findByLabelText('Currency'), 'CHF');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'CHF' });`,
      ],
    ],
    ...more,
  });

const amount = (value, label, more = '') => `
<ds-number-input [label]="${label}" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [min]="0" [decimalSeparator]="separator()" [value]="${value}" ${more}>
  <span slot="start">{{ currency() }}</span>
</ds-number-input>`;

const price = {
  type: 'Price',
  numeric: true,
  model: `
export interface Price extends Money {
  /** What it cost before, when it is on sale. */
  readonly was?: number;
}

export function readPrice(value: unknown): Price | undefined {
  const { amount, currency, was } = partsOf(value);
  const price = amountIn(amount);
  const code = currencyIn(currency);
  if (price === undefined || !code) return undefined;
  const before = amountIn(was);
  // A higher price than before isn't a sale.
  return before !== undefined && before > price
    ? { amount: price, currency: code, was: before }
    : { amount: price, currency: code };
}

/** How much less it is, in whole percent. */
export function discountOf({ amount, was }: Price): number {
  return was ? Math.floor((1 - amount / was) * 100) : 0;
}
${readMoney}`,
  pipes: {
    price: {
      doc: 'Like `money`, with a word for what costs nothing.',
      code: `
    return value.amount === 0 ? this.texts.text('Free') : this.texts.money(value);`,
    },
  },
  display: {
    template: `
@if (value(); as price) {
  <strong>{{ price | price }}</strong>
  @if (before(); as before) {
    <s><span class="visually-hidden">{{ 'Before' | text }} </span>{{ before | money }}</s>
    <ds-badge tone="danger">−{{ discount() }}%</ds-badge>
  }
}`,
    styles: `
:host { display: inline-flex; flex-wrap: wrap; align-items: baseline; gap: calc(var(--space) * 2); }
strong { font-size: 1.25em; }
s { color: var(--color-text-muted); }
.visually-hidden { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }`,
    members: `
  protected readonly before = computed<Money | undefined>(() => {
    const price = this.value();
    return price?.was ? { amount: price.was, currency: price.currency } : undefined;
  });
  protected readonly discount = computed(() => {
    const price = this.value();
    return price && discountOf(price);
  });`,
  },
  cardLabel: {
    template: `<strong [class.sale]="value()?.was">{{ value() | price }}</strong>`,
    styles: `
.sale { color: var(--color-danger); }`,
  },
  filter: {
    ...rangeFilter({ unit: 'currency()', test: [20, 50.5] }),
    doc: 'Beside the search results. Listings are compared by their amount, in one currency.',
    get members() {
      return `${rangeFilter().members}
${currency}`;
    },
  },
  formInput: {
    template: amount(
      'value()?.amount ?? null',
      'attribute().label | text',
      '[required]="attribute().required ?? false" (valueChange)="change($event)"',
    ),
    members: `
${separator}
  protected readonly currency = computed(
    () =>
      this.value()?.currency ??
      this.attribute().unit ??
      this.market.configuration().currency,
  );

  protected change(amount: number | null): void {
    this.valueChange.emit(
      readPrice({ ...this.value(), amount, currency: this.currency() }),
    );
  }`,
  },
  comparisonCell: 'value() | price',
  tableCell: 'value() | price',
  settings: currencySettings(),
  shows: [
    [{ amount: 1200, currency: 'EUR' }, '€1,200'],
    [{ amount: 60, currency: 'EUR', was: 80 }, '€60Before €80−25%'],
    [{ amount: 60, currency: 'EUR', was: 50 }, '€60'],
    [{ amount: 0, currency: 'USD' }, 'Free'],
  ],
  hides: [
    12,
    { amount: 12 },
    { amount: '12', currency: 'EUR' },
    { amount: 12, currency: 'euros' },
    { amount: -1, currency: 'EUR' },
    null,
  ],
  short: [
    ['CardLabel', { amount: 12.5, currency: 'EUR' }, '€12.50'],
    ['TableCell', { amount: 1200, currency: 'JPY' }, '¥1,200'],
    ['ComparisonCell', { amount: 60, currency: 'EUR', was: 80 }, '€60'],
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
  ],
};

const priceRange = {
  type: 'PriceRange',
  numeric: true,
  model: `
/** Such as tickets from 20 to 40 euros. \`amount\` is the lowest price, so sorting and filters use it. */
export interface PriceRange {
  readonly amount: number;
  /** The highest price. Left out when nobody knows, as for work paid by the hour. */
  readonly to?: number;
  readonly currency: string;
}

export function readPriceRange(value: unknown): PriceRange | undefined {
  const { amount, to, currency } = partsOf(value);
  const lowest = amountIn(amount);
  const highest = amountIn(to);
  const code = currencyIn(currency);
  if (lowest === undefined || !code) return undefined;
  if (highest === undefined) return { amount: lowest, currency: code };
  return {
    amount: Math.min(lowest, highest),
    to: Math.max(lowest, highest),
    currency: code,
  };
}
${readMoney}`,
  pipes: {
    priceRange: {
      doc: 'Such as "€20 – €40", or "from €20" when nobody knows the highest price.',
      code: `
    const { amount, to, currency } = value;
    const price = this.texts.money({ amount, currency });
    if (to === undefined) return this.texts.text('from {price}', { price });
    if (to === amount) return price;
    return new Intl.NumberFormat(this.texts.language(), {
      style: 'currency',
      currency,
      trailingZeroDisplay: 'stripIfInteger',
    }).formatRange(amount, to);`,
    },
  },
  display: 'value() | priceRange',
  cardLabel: {
    template: `
@if (value() | money; as price) {
  {{ 'from {price}' | text: { price } }}
}`,
  },
  filter: {
    doc: 'People have a budget: what starts below it is worth a look.',
    reads: 'range',
    template: `
<label>
  {{ 'At most' | text }}
  <input dsInput #most type="number" step="any" min="0" inputmode="decimal" value="{{ value().max }}" (change)="limit(most.value())" />
</label>
<span>{{ currency() }}</span>`,
    styles: `
:host { display: flex; align-items: end; gap: calc(var(--space) * 2); }
label { flex: 1; color: var(--color-text-muted); font-size: 0.875em; }
span { padding-block-end: calc(var(--space) * 3); }`,
    members: `
${currency}

  protected limit(text: string): void {
    this.valueChange.emit(text ? { max: Number(text) } : undefined);
  }`,
    tests: [
      [
        'filters by a budget',
        `
  const changed = edit($Filter);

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
<div>
<!-- Both fields have a name for screen readers already. -->
<span aria-hidden="true">{{ 'From' | text }}</span>
${amount('draft().amount', "'Lowest price' | text", `[required]="attribute().required ?? false" (valueChange)="change({ amount: $event })"`)}
</div>
<div>
<span aria-hidden="true">{{ 'To' | text }}</span>
${amount('draft().to', "'Highest price' | text", '(valueChange)="change({ to: $event })"')}
</div>`,
    styles: `
:host { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 3); }
div { display: grid; gap: var(--space); }
span[aria-hidden] { color: var(--color-text-muted); font-size: 0.875em; }`,
    members: `
${separator}
  protected readonly currency = computed(
    () =>
      this.value()?.currency ??
      this.attribute().unit ??
      this.market.configuration().currency,
  );
  /** Doesn't turn around what is still being typed: 100 to 1 becomes 100 to 150. */
  protected readonly draft = signal<{ amount: number | null; to: number | null }>({
    amount: null,
    to: null,
  });

  constructor() {
    effect(() => {
      const range = this.value();
      const draft = untracked(this.draft);
      const typed = readPriceRange({ ...draft, currency: range?.currency });
      if (range && (typed?.amount !== range.amount || typed?.to !== range.to)) {
        this.draft.set({ amount: range.amount, to: range.to ?? null });
      }
    });
  }

  protected change(changes: { amount?: number | null; to?: number | null }): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(
      readPriceRange({ ...this.draft(), currency: this.currency() }),
    );
  }`,
  },
  comparisonCell: 'value() | priceRange',
  tableCell: 'value() | priceRange',
  settings: currencySettings(),
  shows: [
    [{ amount: 20, to: 40, currency: 'EUR' }, '€20 – €40'],
    [{ amount: 40, to: 20, currency: 'EUR' }, '€20 – €40'],
    [{ amount: 35, currency: 'EUR' }, 'from €35'],
    [{ amount: 35, to: 35, currency: 'EUR' }, '€35'],
  ],
  hides: [20, { to: 40, currency: 'EUR' }, { amount: 20, to: 40 }, null],
  short: [
    ['CardLabel', { amount: 20, to: 40, currency: 'EUR' }, 'from €20'],
    ['TableCell', { amount: 20, to: 40, currency: 'USD' }, '$20 – $40'],
    ['ComparisonCell', { amount: 20, currency: 'EUR' }, 'from €20'],
  ],
  tests: [
    [
      'asks for the highest price too, but can do without',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByLabelText('Lowest price'), '20');
  expect(changed).toHaveBeenLastCalledWith({ amount: 20, currency: 'EUR' });

  await userEvent.type(screen.getByLabelText('Highest price'), '40');
  expect(changed).toHaveBeenLastCalledWith({ amount: 20, to: 40, currency: 'EUR' });`,
    ],
    [
      'leaves a price alone while another one is typed',
      `
  edit($FormInput);

  await userEvent.type(await screen.findByLabelText('Lowest price'), '100');
  const highest = screen.getByLabelText<HTMLInputElement>('Highest price');
  await userEvent.type(highest, '150');

  await expect.poll(() => highest.value).toBe('150');`,
    ],
  ],
};

const PER = `['kg', '100 g', 'l', '100 ml', 'm', 'm²', 'piece']`;

const unitPrice = {
  type: 'UnitPrice',
  numeric: true,
  model: `
/** What a certain amount costs, such as a kilogram of apples. */
export interface UnitPrice extends Money {
  /** Such as \`kg\`, \`100 g\` or \`piece\`. */
  readonly per: string;
}

/** What shops usually compare by. A market can have others. */
export const USUAL_AMOUNTS: readonly string[] = ${PER};

/** Small amounts, and how many of them make the one people compare by. */
const LARGER: Readonly<Record<string, readonly [string, number]>> = {
  '100 g': ['kg', 10],
  '100 ml': ['l', 10],
};

export function readUnitPrice(value: unknown): UnitPrice | undefined {
  const { amount, currency, per } = partsOf(value);
  const price = amountIn(amount);
  const code = currencyIn(currency);
  const unit = textIn(per);
  return price !== undefined && code && unit
    ? { amount: price, currency: code, per: unit }
    : undefined;
}

/** The price of a kilogram or a liter: €0.45 for 100 g is €4.50 for a kilogram. */
export function comparable(unitPrice: UnitPrice): UnitPrice {
  const [per, times] = LARGER[unitPrice.per] ?? [unitPrice.per, 1];
  return {
    ...unitPrice,
    amount: Math.round(unitPrice.amount * times * 100) / 100,
    per,
  };
}
${readMoney}`,
  pipes: {
    unitPrice: {
      doc: 'Such as "€3.50 / kg".',
      code: `
    return \`\${this.texts.money(value)}\\u00a0/\\u00a0\${this.texts.text(value.per)}\`;`,
    },
    byTheUnit: {
      doc: 'The price of a kilogram or a liter, whatever amount the listing has a price for.',
      takes: "mode?: 'only-if-different'",
      code: `
    const { amount, currency, per } = comparable(value);
    if (mode && per === value.per) return '';
    return \`\${this.texts.money({ amount, currency })}\\u00a0/\\u00a0\${this.texts.text(per)}\`;`,
    },
  },
  display: {
    template: `
{{ value() | unitPrice }}
@if (value() | byTheUnit: 'only-if-different'; as other) {
  <span class="other">({{ other }})</span>
}`,
    styles: `
.other { color: var(--color-text-muted); }`,
  },
  cardLabel: 'value() | unitPrice',
  filter: {
    ...rangeFilter({ unit: 'currency()', test: [2, 5] }),
    get members() {
      return `${rangeFilter().members}
${currency}`;
    },
  },
  formInput: {
    template: `
${amount('value()?.amount ?? draft()', 'attribute().label | text', '[required]="attribute().required ?? false" (valueChange)="change($event, per())"')}
<select dsSelect [attr.aria-label]="'For how much' | text" [options]="amounts()" [value]="per()" (valueChange)="pick($event)"></select>`,
    styles: `
:host { display: flex; gap: calc(var(--space) * 2); }
ds-number-input { flex: 2; }
select { flex: 1; min-inline-size: 6em; }`,
    members: `
${separator}
  protected readonly draft = signal<number | null>(null);
  protected readonly currency = computed(
    () =>
      this.value()?.currency ??
      this.attribute().unit ??
      this.market.configuration().currency,
  );
  protected readonly amounts = computed<SelectOption[]>(() =>
    (this.attribute().options ?? USUAL_AMOUNTS).map((amount) => ({
      value: amount,
      label: this.texts.text('per {amount}', { amount: this.texts.text(amount) }),
    })),
  );
  protected readonly per = linkedSignal(
    () => this.value()?.per ?? this.amounts()[0]?.value ?? '',
  );

  protected pick(per: string): void {
    this.per.set(per);
    this.change(this.value()?.amount ?? this.draft(), per);
  }

  protected change(amount: number | null, per: string): void {
    this.draft.set(amount);
    this.valueChange.emit(
      readUnitPrice({ amount, currency: this.currency(), per }),
    );
  }`,
  },
  comparisonCell: {
    doc: 'Next to other listings, all by the kilogram, the liter or the piece.',
    template: '{{ value() | byTheUnit }}',
  },
  tableCell: 'value() | unitPrice',
  settings: optionSettings({
    filter: 'range',
    label: 'Amounts sellers can choose',
    help: 'Such as kg, 100 g or piece. Without any, sellers get the usual ones.',
    typed: ['kg', 'bunch'],
    template: currencySetting,
    members: currencyMembers,
    helpers: CURRENCIES,
  }),
  shows: [
    [{ amount: 3.5, currency: 'EUR', per: 'kg' }, '€3.50 / kg'],
    [
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€0.45 / 100 g (€4.50 / kg)',
    ],
  ],
  hides: [
    3.5,
    { amount: 3.5, currency: 'EUR' },
    { amount: 3.5, currency: '€', per: 'kg' },
    null,
  ],
  short: [
    ['CardLabel', { amount: 2, currency: 'EUR', per: 'piece' }, '€2 / piece'],
    [
      'TableCell',
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€0.45 / 100 g',
    ],
    [
      'ComparisonCell',
      { amount: 0.45, currency: 'EUR', per: '100 g' },
      '€4.50 / kg',
    ],
  ],
  tests: [
    [
      'asks what the price is for',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByRole('spinbutton'), '3.5');
  await userEvent.selectOptions(screen.getByLabelText('For how much'), 'l');

  expect(changed).toHaveBeenLastCalledWith({ amount: 3.5, currency: 'EUR', per: 'l' });`,
    ],
    [
      'offers only the amounts of the market',
      `
  edit($FormInput, undefined, { options: ['bunch', 'crate'] });

  const select = await screen.findByLabelText('For how much');
  await expect
    .poll(() => within(select).queryAllByRole('option').map((one) => one.textContent.trim()))
    .toEqual(['per bunch', 'per crate']);`,
    ],
  ],
};

const recurringPrice = {
  type: 'RecurringPrice',
  numeric: true,
  model: `
/** How often each period fits into a year. Weeks and days are averages. */
const PER_YEAR = { day: 365, week: 52, month: 12, quarter: 4, year: 1 } as const;

export type Period = keyof typeof PER_YEAR;

export const PERIODS = Object.keys(PER_YEAR) as readonly Period[];

/** What somebody pays again and again, such as rent. */
export interface RecurringPrice extends Money {
  readonly every: Period;
}

export function readRecurringPrice(value: unknown): RecurringPrice | undefined {
  const { amount, currency, every } = partsOf(value);
  const price = amountIn(amount);
  const code = currencyIn(currency);
  const period = PERIODS.find((one) => one === every);
  return price !== undefined && code && period
    ? { amount: price, currency: code, every: period }
    : undefined;
}

/** What it comes to in another period, rounded to cents. */
export function priceEvery(price: RecurringPrice, every: Period): RecurringPrice {
  const amount = (price.amount * PER_YEAR[price.every]) / PER_YEAR[every];
  return { ...price, amount: Math.round(amount * 100) / 100, every };
}
${readMoney}`,
  pipes: {
    recurringPrice: {
      doc: 'Such as "€12 per month", also for a price by the week when told to.',
      takes: "every: Period = value?.every ?? 'month'",
      code: `
    const price = this.texts.money(priceEvery(value, every));
    return \`\${price} \${this.texts.text(\`per \${every}\`)}\`;`,
    },
  },
  display: {
    template: `
{{ value() | recurringPrice }}
@if (yearly(); as price) {
  <span class="yearly">{{ 'That is {price} a year' | text: { price: price | money } }}</span>
}`,
    styles: `
.yearly { display: block; color: var(--color-text-muted); font-size: 0.875em; }`,
    members: `
  protected readonly yearly = computed(() => {
    const price = this.value();
    return price && price.every !== 'year'
      ? priceEvery(price, 'year')
      : undefined;
  });`,
  },
  cardLabel: 'value() | recurringPrice',
  filter: {
    ...rangeFilter({ unit: 'currency()', test: [500, 900] }),
    get members() {
      return `${rangeFilter().members}
${currency}`;
    },
  },
  formInput: {
    template: `
${amount('value()?.amount ?? draft()', 'attribute().label | text', '[required]="attribute().required ?? false" (valueChange)="change($event, every())"')}
<select dsSelect [attr.aria-label]="'How often' | text" [options]="periods()" [value]="every()" (valueChange)="pick($event)"></select>`,
    styles: `
:host { display: flex; gap: calc(var(--space) * 2); }
ds-number-input { flex: 2; }
select { flex: 1; min-inline-size: 7em; }`,
    members: `
${separator}
  protected readonly draft = signal<number | null>(null);
  protected readonly currency = computed(
    () =>
      this.value()?.currency ??
      this.attribute().unit ??
      this.market.configuration().currency,
  );
  protected readonly periods = computed<SelectOption[]>(() => {
    const { options } = this.attribute();
    return PERIODS.filter((period) => !options?.length || options.includes(period)).map(
      (period) => ({ value: period, label: this.texts.text(\`per \${period}\`) }),
    );
  });
  protected readonly every = linkedSignal<string>(() => {
    const periods = this.periods().map(({ value }) => value);
    return (
      this.value()?.every ??
      (periods.includes('month') ? 'month' : (periods[0] ?? 'month'))
    );
  });

  protected pick(every: string): void {
    this.every.set(every);
    this.change(this.value()?.amount ?? this.draft(), every);
  }

  protected change(amount: number | null, every: string): void {
    this.draft.set(amount);
    this.valueChange.emit(
      readRecurringPrice({ amount, currency: this.currency(), every }),
    );
  }`,
  },
  comparisonCell: {
    doc: 'Next to other listings, all by the month: €30 a week is more than €100 a month.',
    template: `{{ value() | recurringPrice: 'month' }}`,
  },
  tableCell: 'value() | recurringPrice',
  settings: settings({
    filter: 'range',
    template: `
<fieldset>
  <legend>{{ 'How often people can pay' | text }}</legend>
  @for (period of periods; track period) {
    <ds-checkbox [checked]="allowed().includes(period)" (checkedChange)="toggle(period)">{{ 'per ' + period | text }}</ds-checkbox>
  }
</fieldset>
${currencySetting}`,
    styles: `
fieldset { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 3); margin: 0; padding: 0; border: 0; }
legend { padding: 0; font-weight: 600; }`,
    members: `
  protected readonly periods = PERIODS;
  protected readonly allowed = computed<readonly string[]>(() => {
    const { options } = this.settings();
    return options?.length ? options : PERIODS;
  });
${currencyMembers}
  protected toggle(period: Period): void {
    this.change({ options: toggleItem(this.allowed(), period) });
  }
`,
    helpers: CURRENCIES,
    tests: [
      [
        'lets the market leave out periods',
        `
  const changed = edit($Settings);

  await userEvent.click(await screen.findByLabelText('per day'));
  await userEvent.click(screen.getByLabelText('per week'));

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    options: ['month', 'quarter', 'year'],
  });`,
      ],
    ],
  }),
  shows: [
    [
      { amount: 12, currency: 'EUR', every: 'month' },
      '€12 per month That is €144 a year',
    ],
    [{ amount: 99, currency: 'EUR', every: 'year' }, '€99 per year'],
  ],
  hides: [
    12,
    { amount: 12, currency: 'EUR' },
    { amount: 12, currency: 'EUR', every: 'moon' },
    null,
  ],
  short: [
    [
      'CardLabel',
      { amount: 950, currency: 'EUR', every: 'month' },
      '€950 per month',
    ],
    [
      'TableCell',
      { amount: 30, currency: 'EUR', every: 'week' },
      '€30 per week',
    ],
    [
      'ComparisonCell',
      { amount: 30, currency: 'EUR', every: 'week' },
      '€130 per month',
    ],
  ],
  tests: [
    [
      'asks how often it is paid, by the month unless told otherwise',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByRole('spinbutton'), '12');
  expect(changed).toHaveBeenLastCalledWith({ amount: 12, currency: 'EUR', every: 'month' });

  await userEvent.selectOptions(screen.getByLabelText('How often'), 'year');
  expect(changed).toHaveBeenLastCalledWith({ amount: 12, currency: 'EUR', every: 'year' });`,
    ],
  ],
};

export const money = {
  price,
  'price range': priceRange,
  'unit price': unitPrice,
  'recurring price': recurringPrice,
};
