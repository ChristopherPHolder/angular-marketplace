import {
  limitFilter,
  rangeFilter,
  settings,
  typedInput,
} from '../surfaces.mjs';

/** A number input that writes decimals the way the market does. */
const numberInput = (attributes) => `
<ds-number-input [label]="attribute().label | text" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [required]="attribute().required ?? false" [decimalSeparator]="separator()" ${attributes} (valueChange)="valueChange.emit($event ?? undefined)">`;
const separator = `
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );`;

const number = {
  type: 'number',
  numeric: true,
  model: `
/** Some sources send numbers as text. */
export function readNumber(value: unknown): number | undefined {
  const isWritten =
    typeof value === 'string' && /^-?\\d+(\\.\\d+)?$/.test(value.trim());
  const number = isWritten ? Number(value) : value;
  return typeof number === 'number' && Number.isFinite(number)
    ? number
    : undefined;
}
`,
  pipes: {
    numberWithUnit: {
      doc: 'Such as "1,250 pages". The unit is a word the market wrote.',
      takes: 'unit?: string',
      code: `
    const number = this.texts.number(value, { maximumFractionDigits: 3 });
    return unit ? \`\${number}\\u00a0\${this.texts.text(unit)}\` : number;`,
    },
  },
  display: 'value() | numberWithUnit: attribute().unit',
  cardLabel: {
    doc: 'A bare number says little on a card, so its name goes along.',
    template: `
@if (value() !== undefined && !attribute().unit) {
  <!-- The card reads the name out already. -->
  <span aria-hidden="true">{{ attribute().label | text }}</span>
}
{{ value() | numberWithUnit: attribute().unit }}`,
  },
  filter: rangeFilter({ unit: 'attribute().unit | text', test: [2, 4] }),
  formInput: {
    template: `${numberInput('[value]="value() ?? null"')}
  <span slot="end">{{ attribute().unit | text }}</span>
</ds-number-input>`,
    members: separator,
  },
  comparisonCell: 'value() | numberWithUnit: attribute().unit',
  tableCell: 'value() | numberWithUnit',
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'Unit' | text" [help]="'Written after the number, such as pages' | text">
  <input dsInput autocomplete="off" [value]="settings().unit ?? ''" (valueChange)="change({ unit: $event.trim() || undefined })" />
</ds-form-field>`,
    tests: [
      [
        'lets the market name what is counted',
        `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByLabelText('Unit'), 'pages');
  await userEvent.click(screen.getByLabelText('Let people filter by it'));

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    unit: 'pages',
    filter: 'range',
  });`,
      ],
    ],
  }),
  shows: [
    [1250, '1,250'],
    [0, '0'],
    ['12.5', '12.5'],
    [320, '320 pages', { unit: 'pages' }],
  ],
  hides: ['many', '12 or so', null, '=NaN', { value: 3 }],
  short: [
    ['CardLabel', 3, 'Number 3'],
    ['TableCell', 1250.5, '1,250.5'],
    ['ComparisonCell', 1250.5, '1,250.5'],
  ],
  tests: [
    [
      'writes and takes decimals the way the market does',
      `
  useMarket({ language: 'de' });
  const { read } = show($Display, 1250.5);
  await expect.poll(read).toBe('1.250,5');

  const changed = edit($FormInput, 0.5);
  const field = await screen.findByRole<HTMLInputElement>('spinbutton');
  await expect.poll(() => field.value).toBe('0,5');
  await userEvent.clear(field);
  await userEvent.type(field, '1,75');

  expect(changed).toHaveBeenLastCalledWith(1.75);`,
    ],
    [
      'forgets the number when the field is emptied',
      `
  const changed = edit($FormInput, 3);
  const field = await screen.findByRole<HTMLInputElement>('spinbutton');
  await expect.poll(() => field.value).toBe('3');

  await userEvent.clear(field);

  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
};

const percentage = {
  type: 'number',
  numeric: true,
  model: `
/** In percent: 40 is 40%, not 0.4. */
export function readPercentage(value: unknown): number | undefined {
  const number =
    typeof value === 'string' && /^-?\\d+(\\.\\d+)?\\s*%?$/.test(value.trim())
      ? parseFloat(value)
      : value;
  return typeof number === 'number' && Number.isFinite(number)
    ? number
    : undefined;
}
`,
  pipes: {
    percentage: {
      code: `
    return this.texts.number(value / 100, {
      style: 'percent',
      maximumFractionDigits: 1,
    });`,
    },
  },
  display: {
    template: `
{{ value() | percentage }}
@if (share() !== undefined) {
  <span class="bar" aria-hidden="true"><span [style.inline-size.%]="share()"></span></span>
}`,
    styles: `
.bar { display: block; max-inline-size: 240px; block-size: 6px; margin-block-start: var(--space); border-radius: 3px; background: var(--color-border); overflow: hidden; }
.bar span { display: block; block-size: 100%; background: var(--color-primary); }`,
    members: `
  /** Growth can be more than 100% or less than nothing. A bar can't. */
  protected readonly share = computed(() => {
    const share = this.value();
    return share !== undefined && share >= 0 && share <= 100
      ? share
      : undefined;
  });`,
  },
  cardLabel: 'value() | percentage',
  filter: {
    reads: 'range',
    template: `
<ds-slider showValue [label]="attribute().label | text" [min]="0" [max]="100" [step]="5" [format]="write" [value]="least()" (committed)="choose($event)" />`,
    styles: `
:host { display: block; }`,
    members: `
  protected readonly least = computed(() => this.value().min ?? 0);
  protected readonly write = (least: number): string =>
    least
      ? this.texts.text('At least {share}', {
          share: this.texts.number(least / 100, { style: 'percent' }),
        })
      : this.texts.text('Any');

  protected choose(least: number): void {
    this.valueChange.emit(least ? { min: least } : undefined);
  }`,
    tests: [
      [
        'filters by the least it has to be',
        `
  const changed = edit($Filter);
  const slider = await screen.findByRole('slider', { name: 'Percentage' });
  expect(slider.getAttribute('aria-valuetext')).toBe('Any');

  fireEvent.input(slider, { target: { value: '40' } });
  fireEvent.change(slider);
  expect(changed).toHaveBeenLastCalledWith({ min: 40 });
  await expect
    .poll(() => slider.getAttribute('aria-valuetext'))
    .toBe('At least 40%');

  fireEvent.input(slider, { target: { value: '0' } });
  fireEvent.change(slider);
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    template: `${numberInput('[value]="value() ?? null"')}
  <span slot="end">%</span>
</ds-number-input>`,
    members: separator,
  },
  comparisonCell: 'value() | percentage',
  tableCell: 'value() | percentage',
  settings: settings({ filter: 'range' }),
  shows: [
    [40, '40%'],
    [12.5, '12.5%'],
    ['80 %', '80%'],
    [0, '0%'],
    [-3, '-3%'],
  ],
  hides: ['half', null, [40], '=Infinity'],
  short: [
    ['CardLabel', 40, '40%'],
    ['TableCell', 99.94, '99.9%'],
    ['ComparisonCell', 40, '40%'],
  ],
  tests: [
    [
      'takes percent, not a fraction',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByRole('spinbutton'), '12.5');

  expect(changed).toHaveBeenLastCalledWith(12.5);`,
    ],
  ],
};

const quantity = {
  type: 'number',
  numeric: true,
  model: `
/** Nobody has half a chair or minus two of them. */
export function readQuantity(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0
    ? value
    : undefined;
}
`,
  pipes: {
    quantity: {
      doc: 'Such as "12 pieces". The unit is what is counted.',
      takes: 'unit?: string',
      code: `
    if (value === 0) return this.texts.text('None');
    const number = this.texts.number(value);
    return unit ? \`\${number}\\u00a0\${this.texts.text(unit)}\` : number;`,
    },
  },
  display: 'value() | quantity: attribute().unit',
  cardLabel: {
    template: `{{ value() | quantity }}@if (value()) {&nbsp;×}`,
  },
  filter: {
    reads: 'range',
    template: `
<span aria-hidden="true">{{ 'At least' | text }}</span>
<ds-number-input [label]="'At least' | text" [decreaseLabel]="'Fewer' | text" [increaseLabel]="'More' | text" [min]="0" [value]="least()" (valueChange)="choose($event)">
  <span slot="end">{{ attribute().unit | text }}</span>
</ds-number-input>`,
    styles: `
:host { display: flex; align-items: center; gap: calc(var(--space) * 3); }`,
    members: `
  protected readonly least = computed(() => this.value().min ?? null);

  protected choose(least: number | null): void {
    this.valueChange.emit(least ? { min: least } : undefined);
  }`,
    tests: [
      [
        'filters by how many somebody needs',
        `
  const changed = edit($Filter, { min: 11 });

  await userEvent.click(await screen.findByRole('button', { name: 'More' }));
  expect(changed).toHaveBeenLastCalledWith({ min: 12 });

  await userEvent.clear(screen.getByRole('spinbutton'));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: {
    template: `
<ds-number-input [label]="attribute().label | text" [decreaseLabel]="'One less' | text" [increaseLabel]="'One more' | text" [min]="0" [required]="attribute().required ?? false" [value]="value() ?? null" (valueChange)="count($event)">
  <span slot="end">{{ attribute().unit | text }}</span>
</ds-number-input>`,
    members: `
  /** Half a piece is a typing mistake that isn't finished yet. */
  protected count(quantity: number | null): void {
    this.valueChange.emit(readQuantity(quantity));
  }`,
  },
  comparisonCell: 'value() | quantity: attribute().unit',
  tableCell: 'value() | number',
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'What is counted' | text" [help]="'Such as pieces or pairs' | text">
  <input dsInput autocomplete="off" [value]="settings().unit ?? ''" (valueChange)="change({ unit: $event.trim() || undefined })" />
</ds-form-field>`,
    tests: [
      [
        'lets the market say what is counted',
        `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByLabelText('What is counted'), 'pairs');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'pairs' });`,
      ],
    ],
  }),
  shows: [
    [12, '12'],
    [1200, '1,200 pieces', { unit: 'pieces' }],
    [0, 'None', { unit: 'pieces' }],
  ],
  hides: [2.5, -1, '12', null],
  short: [
    ['CardLabel', 6, '6 ×'],
    ['TableCell', 1200, '1,200'],
    ['ComparisonCell', 0, 'None'],
  ],
  tests: [
    [
      'counts with the arrow keys and never goes below nothing',
      `
  const changed = edit($FormInput, 1);
  const field = await screen.findByRole('spinbutton');

  await userEvent.type(field, '{ArrowUp}');
  expect(changed).toHaveBeenLastCalledWith(2);

  await userEvent.type(field, '{ArrowDown}{ArrowDown}{ArrowDown}');
  expect(changed).toHaveBeenLastCalledWith(0);`,
    ],
  ],
};

const ratingStars = `
<ds-rating [value]="rating.value" [max]="names().length" [label]="rating.value | stars: names().length" [valueText]="rating.value | stars" />`;
const ratingNames = `
  protected readonly names = computed(() => starNames(this.attribute()));`;

const rating = {
  type: 'RatingValue',
  numeric: true,
  model: `
export interface RatingValue {
  /** The number of stars, on average. */
  readonly value: number;
  /** How many people rated. */
  readonly count?: number;
}

/** What the stars mean when the market didn't say so, from bad to good. */
const STAR_NAMES = ['Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

/** The market's names for the stars, from bad to good. There are as many stars as names. */
export function starNames({
  options,
}: Pick<AttributeDefinition, 'options'>): readonly string[] {
  return options?.length ? options : STAR_NAMES;
}

export function readRating(value: unknown): RatingValue | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: stars, count } = parts as Record<string, unknown>;
  if (typeof stars !== 'number' || !(stars >= 0 && stars <= 10)) {
    return undefined;
  }
  return typeof count === 'number' && count >= 0
    ? { value: stars, count }
    : { value: stars };
}`,
  pipes: {
    stars: {
      doc: 'The number alone, or in words when it is told how many stars there can be.',
      from: 'number | undefined',
      takes: 'max?: number',
      code: `
    const stars = this.texts.number(value, { maximumFractionDigits: 1 });
    return max
      ? this.texts.text('{stars} out of {max} stars', { stars, max })
      : stars;`,
    },
  },
  display: {
    template: `
@if (value(); as rating) {
  ${ratingStars}
  @if (rating.count !== undefined) {
    <span class="count">{{ '{count} ratings' | text: { count: rating.count | number } }}</span>
  }
}`,
    styles: `
:host { display: inline-flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }
.count { color: var(--color-text-muted); }`,
    members: ratingNames,
  },
  cardLabel: {
    doc: 'One star and a number: five stars take half of a card.',
    template: `
@if (value(); as rating) {
  <ds-icon name="star" [filled]="true" [label]="rating.value | stars: names().length" />
  <span aria-hidden="true">{{ rating.value | stars }}</span>
}`,
    styles: `
:host { display: inline-flex; align-items: center; gap: var(--space); }
ds-icon { color: var(--color-warning); }`,
    members: ratingNames,
  },
  filter: limitFilter({
    limits: `
    // "1 star and up" would leave nothing out.
    starNames(this.attribute())
      .map((_, index) => index + 1)
      .slice(1, -1)
      .reverse()
      .map((min) => ({
        label: this.texts.text('{stars} stars and up', { stars: min }),
        range: { min },
      }))`,
    test: { label: '4 stars and up', range: { min: 4 } },
  }),
  formInput: {
    template: `
<ds-rating-input size="large" [label]="attribute().label | text" [optionLabels]="names()" [value]="rounded()" [required]="attribute().required ?? false" (valueChange)="valueChange.emit({ value: $event })" />`,
    members: `
  protected readonly names = computed(() =>
    starNames(this.attribute()).map((name) => this.texts.text(name)),
  );
  protected readonly rounded = computed(() =>
    Math.round(this.value()?.value ?? 0),
  );`,
  },
  comparisonCell: {
    template: `
@if (value(); as rating) {
  ${ratingStars}
}`,
    members: ratingNames,
  },
  tableCell: {
    template: `
@if (value(); as rating) {
  {{ rating.value | stars }}&nbsp;/&nbsp;{{ names().length }}
}`,
    members: ratingNames,
  },
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'Names of the stars' | text" [help]="'From bad to good. There are as many stars as names.' | text">
  <ds-tag-input [label]="'Names of the stars' | text" [removeLabel]="'Remove' | text" [maxLength]="10" [value]="names()" (valueChange)="change({ options: $event })" />
</ds-form-field>`,
    members: `
  protected readonly names = computed(() => starNames(this.settings()));
`,
    tests: [
      [
        'gives as many stars as the market has names for',
        `
  const changed = edit($Settings);

  await userEvent.click(await screen.findByRole('button', { name: 'Remove Very good' }));
  expect(changed).toHaveBeenLastCalledWith(
    expect.objectContaining({ options: ['Poor', 'Fair', 'Good', 'Excellent'] }),
  );

  edit($FormInput, undefined, { options: ['Bad', 'Fine', 'Great'] });
  await expect
    .poll(() => screen.queryAllByRole('radio').length)
    .toBe(3);`,
      ],
    ],
  }),
  shows: [
    [{ value: 4.6, count: 1280 }, '4.61,280 ratings'],
    [4, '4'],
    [{ value: 4.25 }, '4.3'],
  ],
  hides: [11, -1, 'great', { count: 12 }, null],
  short: [
    ['CardLabel', { value: 4.6, count: 12 }, '4.6'],
    ['TableCell', 4.6, '4.6 / 5'],
    ['ComparisonCell', 3, '3'],
  ],
  tests: [
    [
      'says the rating in words for people who cannot see stars',
      `
  show($Display, { value: 4.6, count: 1280 });

  await screen.findByRole('img', { name: '4.6 out of 5 stars' });`,
    ],
    [
      'rates with one press',
      `
  const changed = edit($FormInput);

  await userEvent.click(await screen.findByRole('radio', { name: 'Very good' }));

  expect(changed).toHaveBeenLastCalledWith({ value: 4 });`,
    ],
  ],
};

const year = {
  type: 'number',
  numeric: true,
  model: `
/** Four digits. A year has no thousands separator, so it isn't written as a number. */
export function readYear(value: unknown): number | undefined {
  const year =
    typeof value === 'string' && /^\\d{4}$/.test(value.trim())
      ? Number(value)
      : value;
  return typeof year === 'number' &&
    Number.isInteger(year) &&
    year >= 1000 &&
    year <= 9999
    ? year
    : undefined;
}
`,
  pipes: {
    yearsAgo: {
      doc: 'How far a year is from this one: "7 years ago", "last year" or "next year".',
      code: `
    return new Intl.RelativeTimeFormat(this.texts.language(), {
      numeric: 'auto',
    }).format(value - new Date().getUTCFullYear(), 'year');`,
    },
  },
  display: {
    template: `
@if (value(); as year) {
  {{ year }} <span class="ago">({{ year | yearsAgo }})</span>
}`,
    styles: `
.ago { color: var(--color-text-muted); }`,
  },
  cardLabel: 'value()',
  filter: {
    reads: 'range',
    template: `
<label>
  {{ 'From' | text }}
  <input dsInput inputmode="numeric" maxlength="4" autocomplete="off" placeholder="1990" value="{{ value().min }}" (valueChange)="limit('min', $event)" />
</label>
<label>
  {{ 'To' | text }}
  <input dsInput inputmode="numeric" maxlength="4" autocomplete="off" placeholder="{{ thisYear }}" value="{{ value().max }}" (valueChange)="limit('max', $event)" />
</label>`,
    styles: `
:host { display: flex; gap: calc(var(--space) * 2); }
label { flex: 1; min-inline-size: 0; color: var(--color-text-muted); font-size: 0.875em; }
`,
    members: `
  protected readonly thisYear = new Date().getUTCFullYear();

  /** Waits for the fourth digit: nobody means the year 20. */
  protected limit(end: keyof RangeFilter, text: string): void {
    const limit = readYear(text);
    if (text && !limit) return;
    const range = { ...this.value(), [end]: limit };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.valueChange.emit(isSet ? range : undefined);
  }`,
    tests: [
      [
        'filters once a year is complete',
        `
  const changed = edit($Filter);
  const from = await screen.findByLabelText('From');

  await userEvent.type(from, '201');
  expect(changed).not.toHaveBeenCalled();
  await userEvent.type(from, '5');
  expect(changed).toHaveBeenLastCalledWith({ min: 2015 });

  await userEvent.clear(from);
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: typedInput({
    type: 'number',
    attributes: 'inputmode="numeric" maxlength="4" autocomplete="off"',
    read: 'readYear(text)',
    write: 'String(value)',
    problem: 'Write a year with four digits',
    styles: 'input { max-inline-size: 8em; }',
  }),
  comparisonCell: 'value()',
  tableCell: 'value()',
  settings: settings({ filter: 'range' }),
  hides: ['soon', 19, 20190, 2019.5, null],
  shows: [
    [2019, '2019 (7 years ago)'],
    ['1984', '1984 (42 years ago)'],
    [2027, '2027 (next year)'],
  ],
  short: [
    ['CardLabel', 2019, '2019'],
    ['TableCell', 1984, '1984'],
    ['ComparisonCell', 2019, '2019'],
  ],
  now: '2026-06-15T12:00:00Z',
  tests: [
    [
      'counts years in the language of the market',
      `
  useMarket({ language: 'de' });
  const { read, value } = show($Display, 2019);
  await expect.poll(read).toBe('2019 (vor 7 Jahren)');

  value.set(2026);

  await expect.poll(read).toBe('2026 (dieses Jahr)');`,
    ],
    [
      'points out a year that is not finished, but only after leaving the field',
      `
  const changed = edit($FormInput);
  const field = await screen.findByLabelText('Year');

  await userEvent.type(field, '198');
  expect(screen.queryByRole('alert')).toBeNull();
  await userEvent.tab();
  await screen.findByRole('alert');

  await userEvent.type(field, '4');
  expect(changed).toHaveBeenLastCalledWith(1984);
  await expect.poll(() => screen.queryByRole('alert')).toBeNull();`,
    ],
  ],
};

export const numbers = { number, percentage, quantity, rating, year };
