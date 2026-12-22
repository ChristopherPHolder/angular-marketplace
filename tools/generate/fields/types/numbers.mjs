import {
  limitFilter,
  partsInput,
  rangeFilter,
  settings,
  typedInput,
} from '../surfaces.mjs';

const range = rangeFilter({ unit: 'attribute().unit | text', test: [2, 4] });
const YEAR = { settings: { format: 'year' } };
const PERCENT = { settings: { format: 'percent' } };
const COUNT = { settings: { format: 'count' } };
const yearInput = typedInput({
  type: 'number',
  attributes: 'inputmode="numeric" maxlength="4" autocomplete="off"',
  read: `readAs(text, 'year')`,
  write: 'String(value)',
  problem: 'Write a year with four digits',
  styles: 'input { max-inline-size: 8em; }',
});
const formatOption = `
  protected readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );`;

const number = {
  type: 'number',
  numeric: true,
  model: `
/**
 * What kind of number a market asks for: \`percent\` is 40 for 40%, \`year\` has four
 * digits and nothing between them, and \`count\` is how many of something there are.
 */
export const NUMBER_FORMATS = ['plain', 'percent', 'year', 'count'] as const;
export type NumberFormat = (typeof NUMBER_FORMATS)[number];

/** @param settings what the market wrote down for the attribute */
export function formatOf(settings: unknown): NumberFormat {
  const { format } = partsOf(settings);
  return NUMBER_FORMATS.find((one) => one === format) ?? 'plain';
}

/** Some sources send numbers as text. */
export function readNumber(value: unknown): number | undefined {
  const isWritten =
    typeof value === 'string' && /^-?\\d+(\\.\\d+)?\\s*%?$/.test(value.trim());
  const number = isWritten ? parseFloat(value) : value;
  return typeof number === 'number' && Number.isFinite(number)
    ? number
    : undefined;
}

/** Nothing when it can't be one: nobody has half a chair, and the year 20 is a typing mistake. */
export function readAs(
  value: unknown,
  format: NumberFormat,
): number | undefined {
  const number = readNumber(value);
  if (number === undefined) return undefined;
  if (format === 'count') {
    return Number.isInteger(number) && number >= 0 ? number : undefined;
  }
  if (format === 'year') {
    return Number.isInteger(number) && number >= 1000 && number <= 9999
      ? number
      : undefined;
  }
  return number;
}
`,
  pipes: {
    writtenNumber: {
      doc: 'Such as "1,250 pages", "40%", "2019" or "None". The unit is a word the market wrote.',
      takes: `{ unit, settings }: Pick<AttributeDefinition, 'unit' | 'settings'>, as?: 'bare'`,
      code: `
    const format = formatOf(settings);
    const number = readAs(value, format);
    if (number === undefined) return '';
    if (format === 'year') return String(number);
    if (format === 'percent') {
      return this.texts.number(number / 100, {
        style: 'percent',
        maximumFractionDigits: 1,
      });
    }
    if (format === 'count' && !number) return this.texts.text('None');
    const text = this.texts.number(number, { maximumFractionDigits: 3 });
    return unit && as !== 'bare'
      ? \`\${text}\\u00a0\${this.texts.text(unit)}\`
      : text;`,
    },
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
{{ value() | writtenNumber: attribute() }}
@if (year(); as year) {
  <span class="ago">({{ year | yearsAgo }})</span>
} @else if (share() !== undefined) {
  <span class="bar" aria-hidden="true"><span [style.inline-size.%]="share()"></span></span>
}`,
    styles: `
.ago { color: var(--color-text-muted); }
.bar { display: block; max-inline-size: 240px; block-size: 6px; margin-block-start: var(--space); border-radius: 3px; background: var(--color-border); overflow: hidden; }
.bar span { display: block; block-size: 100%; background: var(--color-primary); }`,
    members: `
  private readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );
  protected readonly year = computed(() =>
    this.format() === 'year' ? readAs(this.value(), 'year') : undefined,
  );
  /** Growth can be more than 100% or less than nothing. A bar can't. */
  protected readonly share = computed(() => {
    const share = this.value();
    return this.format() === 'percent' &&
      share !== undefined &&
      share >= 0 &&
      share <= 100
      ? share
      : undefined;
  });`,
  },
  cardLabel: {
    doc: 'A bare number says little on a card, so its name goes along.',
    template: `
@if (value() | writtenNumber: attribute(); as number) {
  @if (format() === 'plain' && !attribute().unit) {
    <!-- The card reads the name out already. -->
    <span aria-hidden="true">{{ attribute().label | text }}</span>
  }
  @if (format() === 'count') {
    {{ value() | writtenNumber: attribute() : 'bare' }}@if (value()) {&nbsp;×}
  } @else {
    {{ number }}
  }
}`,
    members: formatOption,
  },
  filter: {
    reads: 'range',
    template: `
@switch (format()) {
  @case ('percent') {
    <ds-slider showValue [label]="attribute().label | text" [min]="0" [max]="100" [step]="5" [format]="write" [value]="least() ?? 0" (committed)="choose($event)" />
  }
  @case ('count') {
    <span class="unit" aria-hidden="true">{{ 'At least' | text }}</span>
    <ds-number-input [label]="'At least' | text" [decreaseLabel]="'Fewer' | text" [increaseLabel]="'More' | text" [min]="0" [value]="least()" (valueChange)="choose($event)">
      <span slot="end">{{ attribute().unit | text }}</span>
    </ds-number-input>
  }
  @case ('year') {
    <label>
      {{ 'From' | text }}
      <input dsInput inputmode="numeric" maxlength="4" autocomplete="off" placeholder="1990" value="{{ value().min }}" (valueChange)="limitYear('min', $event)" />
    </label>
    <label>
      {{ 'To' | text }}
      <input dsInput inputmode="numeric" maxlength="4" autocomplete="off" placeholder="{{ thisYear }}" value="{{ value().max }}" (valueChange)="limitYear('max', $event)" />
    </label>
  }
  @default {
    ${range.template.trim()}
  }
}`,
    styles: `${range.styles}
ds-slider { flex: 1; }`,
    members: `${formatOption}
  protected readonly thisYear = new Date().getUTCFullYear();
  protected readonly least = computed(() => this.value().min ?? null);
  protected readonly write = (least: number): string =>
    least
      ? this.texts.text('At least {share}', {
          share: this.texts.number(least / 100, { style: 'percent' }),
        })
      : this.texts.text('Any');
${range.members}

  /** The least it has to be. */
  protected choose(least: number | null): void {
    this.valueChange.emit(least ? { min: least } : undefined);
  }

  /** Waits for the fourth digit: nobody means the year 20. */
  protected limitYear(end: keyof RangeFilter, text: string): void {
    if (!text || readAs(text, 'year')) this.limit(end, text);
  }`,
    tests: [
      ...range.tests,
      [
        'filters by the least share it has to be',
        `
  const changed = edit($Filter, undefined, ${JSON.stringify(PERCENT)});
  const slider = await screen.findByRole('slider', { name: 'Number' });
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
      [
        'filters by how many somebody needs',
        `
  const changed = edit($Filter, { min: 11 }, ${JSON.stringify(COUNT)});

  await userEvent.click(await screen.findByRole('button', { name: 'More' }));
  expect(changed).toHaveBeenLastCalledWith({ min: 12 });

  await userEvent.clear(screen.getByRole('spinbutton'));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
      [
        'filters by years once they are complete',
        `
  const changed = edit($Filter, undefined, ${JSON.stringify(YEAR)});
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
  formInput: {
    template: `
@if (format() === 'year') {
  ${yearInput.template.trim()}
} @else {
<ds-number-input [label]="attribute().label | text" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [min]="format() === 'count' ? 0 : undefined" [required]="attribute().required ?? false" [decimalSeparator]="separator()" [value]="value() ?? null" (valueChange)="change($event)">
  <span slot="end">{{ format() === 'percent' ? '%' : (attribute().unit | text) }}</span>
</ds-number-input>
}`,
    styles: yearInput.styles,
    members: `${formatOption}
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
${yearInput.members}

  /** Half a piece is a typing mistake that isn't finished yet. */
  protected change(number: number | null): void {
    this.valueChange.emit(readAs(number, this.format()));
  }`,
  },
  comparisonCell: 'value() | writtenNumber: attribute()',
  tableCell: "value() | writtenNumber: attribute() : 'bare'",
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'What kind of number' | text">
  <select dsSelect [options]="formats()" [value]="format()" (valueChange)="setOwn({ format: $event === 'plain' ? undefined : $event })"></select>
</ds-form-field>
@if (format() === 'plain' || format() === 'count') {
  <ds-form-field [label]="'Unit' | text" [help]="'Written after the number, such as pages' | text">
    <input dsInput autocomplete="off" [value]="settings().unit ?? ''" (valueChange)="change({ unit: $event.trim() || undefined })" />
  </ds-form-field>
}`,
    members: `
  protected readonly format = computed(() => formatOf(this.settings().settings));
  protected readonly formats = computed<readonly SelectOption[]>(() => [
    { value: 'plain', label: this.texts.text('Any number') },
    { value: 'count', label: this.texts.text('How many there are') },
    { value: 'percent', label: this.texts.text('Percent') },
    { value: 'year', label: this.texts.text('A year') },
  ]);
`,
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
      [
        'lets the market say what kind of number it is',
        `
  const changed = edit($Settings);

  await userEvent.selectOptions(await screen.findByLabelText('What kind of number'), 'year');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, ...${JSON.stringify(YEAR)} });
  await expect.poll(() => screen.queryByLabelText('Unit')).toBeNull();`,
      ],
    ],
  }),
  now: '2026-06-15T12:00:00Z',
  shows: [
    [1250, '1,250'],
    [0, '0'],
    ['12.5', '12.5'],
    [320, '320 pages', { unit: 'pages' }],
    [40, '40%', PERCENT],
    ['80 %', '80%', PERCENT],
    [-3, '-3%', PERCENT],
    [2019, '2019 (7 years ago)', YEAR],
    ['1984', '1984 (42 years ago)', YEAR],
    [2027, '2027 (next year)', YEAR],
    [1200, '1,200 pieces', { unit: 'pieces', ...COUNT }],
    [0, 'None', { unit: 'pieces', ...COUNT }],
  ],
  hides: ['many', '12 or so', null, '=NaN', { value: 3 }],
  short: [
    ['CardLabel', 3, 'Number 3'],
    ['CardLabel', 40, '40%', PERCENT],
    ['CardLabel', 2019, '2019', YEAR],
    ['CardLabel', 6, '6 ×', COUNT],
    ['TableCell', 1250.5, '1,250.5'],
    ['TableCell', 1984, '1984', YEAR],
    ['TableCell', 99.94, '99.9%', PERCENT],
    ['ComparisonCell', 1250.5, '1,250.5'],
    ['ComparisonCell', 0, 'None', COUNT],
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
    [
      'takes percent, not a fraction',
      `
  const changed = edit($FormInput, undefined, ${JSON.stringify(PERCENT)});

  await userEvent.type(await screen.findByRole('spinbutton'), '12.5');

  expect(changed).toHaveBeenLastCalledWith(12.5);
  screen.getByText('%');`,
    ],
    [
      'counts with the arrow keys and never goes below nothing',
      `
  const changed = edit($FormInput, 1, ${JSON.stringify(COUNT)});
  const field = await screen.findByRole('spinbutton');

  await userEvent.type(field, '{ArrowUp}');
  expect(changed).toHaveBeenLastCalledWith(2);

  await userEvent.type(field, '{ArrowDown}{ArrowDown}{ArrowDown}');
  expect(changed).toHaveBeenLastCalledWith(0);`,
    ],
    [
      'shows neither half a piece nor a year of two digits',
      `
  const pieces = show($Display, 2, ${JSON.stringify(COUNT)});
  const year = show($Display, 2019, ${JSON.stringify(YEAR)});
  await expect.poll(pieces.read).toBe('2');

  pieces.value.set(2.5);
  year.value.set(19);

  await expect.poll(pieces.read).toBe('');
  await expect.poll(year.read).toBe('');`,
    ],
    [
      'counts years in the language of the market',
      `
  useMarket({ language: 'de' });
  const { read, value } = show($Display, 2019, ${JSON.stringify(YEAR)});
  await expect.poll(read).toBe('2019 (vor 7 Jahren)');

  value.set(2026);

  await expect.poll(read).toBe('2026 (dieses Jahr)');`,
    ],
    [
      'points out a year that is not finished, but only after leaving the field',
      `
  const changed = edit($FormInput, undefined, ${JSON.stringify(YEAR)});
  const field = await screen.findByLabelText('Number');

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

const YEARS = { unit: 'years' };
const PEOPLE = { unit: 'people' };

const numberRange = {
  type: 'NumberRange',
  numeric: true,
  model: `
/** Without an end it is for everything from there on, and without a start up to there. */
export interface NumberRange {
  readonly from?: number;
  readonly to?: number;
}

/** Also takes what is printed on boxes: "3+" and "3-12". */
export function readNumberRange(value: unknown): NumberRange | undefined {
  const { from, to } = partsOf(
    typeof value === 'number'
      ? { from: value }
      : typeof value === 'string'
        ? readBox(value)
        : value,
  );
  const least = finite(from);
  const most = finite(to);
  if (least === undefined && most === undefined) return undefined;
  if ((least ?? -Infinity) > (most ?? Infinity)) return undefined;
  return {
    ...(least === undefined ? {} : { from: least }),
    ...(most === undefined ? {} : { to: most }),
  };
}

function readBox(text: string): NumberRange {
  const [, from, to] =
    /^\\s*(\\d+(?:\\.\\d+)?)\\s*(?:\\+|[-–]\\s*(\\d+(?:\\.\\d+)?))\\s*$/.exec(text) ?? [];
  return {
    from: from ? Number(from) : undefined,
    to: to ? Number(to) : undefined,
  };
}`,
  pipes: {
    writtenRange: {
      doc: '"2–5 people", "from 2 people" or "up to 5 people". When it has to be short "2–5 people" and "2+ people", or "2–5" and "2+" without the unit.',
      takes:
        "{ unit = '' }: Pick<AttributeDefinition, 'unit'>, length?: 'short' | 'bare'",
      code: `
    const [from, to] = [value.from, value.to].map((number) =>
      number === undefined ? undefined : this.texts.number(number),
    );
    const wide = \`\${from ?? 0}–\${to}\`;
    if (length) {
      const range = to === undefined ? \`\${from}+\` : wide;
      return length === 'bare' ? range : this.withUnit(range, unit);
    }
    if (from !== undefined && to !== undefined) return this.withUnit(wide, unit);
    // Other languages bend this word: "ab 18 Jahren".
    if (unit === 'years') {
      return from === undefined
        ? this.texts.text('up to {to} years', { to: to ?? '' })
        : this.texts.text('from {from} years', { from });
    }
    return from === undefined
      ? this.texts.text('up to {to}', { to: this.withUnit(to ?? '', unit) })
      : this.texts.text('from {from}', { from: this.withUnit(from, unit) });
  }

  private withUnit(text: string, unit: string): string {
    return unit ? \`\${text}\\u00a0\${this.texts.text(unit)}\` : text;`,
    },
  },
  display: 'value() | writtenRange: attribute()',
  cardLabel: {
    doc: 'On a card, the way it is printed on boxes. Screen readers hear a sentence.',
    template: `
@if (value(); as range) {
  <ds-badge role="img" [attr.aria-label]="range | writtenRange: attribute()">{{ range | writtenRange: attribute() : (attribute().unit === 'years' ? 'bare' : 'short') }}</ds-badge>
}`,
  },
  filter: {
    doc: 'Beside the search results. People know how old or how many they are, not a range: it finds where that fits.',
    reads: 'range',
    template: `
<input dsInput #own type="number" step="any" inputmode="decimal" [attr.aria-label]="attribute().label | text" value="{{ value().max }}" (change)="search(own.value())" />
{{ attribute().unit | text }}`,
    styles: `
:host { display: flex; align-items: center; gap: calc(var(--space) * 2); }
input { inline-size: 6em; }`,
    members: `
  protected search(own: string): void {
    this.valueChange.emit(own ? { max: Number(own) } : undefined);
  }`,
    tests: [
      [
        'finds what is suitable for an age',
        `
  const changed = edit($Filter, undefined, ${JSON.stringify({ ...YEARS, label: 'Age' })});

  await userEvent.type(await screen.findByLabelText('Age'), '6');
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith({ max: 6 });

  await userEvent.clear(screen.getByLabelText('Age'));
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
      ],
    ],
  },
  formInput: partsInput({
    type: 'NumberRange',
    parts: [
      {
        name: 'from',
        label: 'From',
        attributes:
          'type="text" inputmode="decimal" autocomplete="off" [required]="attribute().required ?? false"',
        helpIs: "attribute().unit ?? ''",
      },
      {
        name: 'to',
        label: 'Up to',
        attributes: 'type="text" inputmode="decimal" autocomplete="off"',
        help: 'Leave it empty when there is no limit',
        error: "(isReversed() ? 'This is less than the start' : '') | text",
      },
    ],
    read: 'readNumberRange({ from: numberIn(draft.from), to: numberIn(draft.to) })',
    draftOf: '{ from: value?.from?.toString(), to: value?.to?.toString() }',
    members: `
  protected readonly isReversed = computed(() => {
    const { from, to } = this.draft();
    return (numberIn(from) ?? -Infinity) > (numberIn(to) ?? Infinity);
  });`,
    helpers: `
function numberIn(text = ''): number | undefined {
  const plain = text.trim().replace(',', '.');
  return /^-?\\d+(\\.\\d+)?$/.test(plain) ? Number(plain) : undefined;
}`,
    tests: [
      [
        'takes a number to start from, and one to end with if there is one',
        `
  const changed = edit($FormInput, undefined, ${JSON.stringify(YEARS)});

  await userEvent.type(await screen.findByLabelText('From'), '6');
  expect(changed).toHaveBeenLastCalledWith({ from: 6 });

  await userEvent.type(screen.getByLabelText('Up to'), '1');
  await screen.findByText('This is less than the start');
  expect(changed).toHaveBeenLastCalledWith(undefined);

  await userEvent.type(screen.getByLabelText('Up to'), '2,5');
  expect(changed).toHaveBeenLastCalledWith({ from: 6, to: 12.5 });`,
      ],
    ],
  }),
  comparisonCell: 'value() | writtenRange: attribute()',
  tableCell: "value() | writtenRange: attribute() : 'bare'",
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'Unit' | text" [help]="'Written after the number, such as pages' | text">
  <input dsInput autocomplete="off" [value]="settings().unit ?? ''" (valueChange)="change({ unit: $event.trim() || undefined })" />
</ds-form-field>`,
    tests: [
      [
        'lets the market say what is counted',
        `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByLabelText('Unit'), 'people');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'people' });`,
      ],
    ],
  }),
  shows: [
    [{ from: 3, to: 12 }, '3–12 years', YEARS],
    [{ from: 18 }, 'from 18 years', YEARS],
    [{ to: 3 }, 'up to 3 years', YEARS],
    ['3+', 'from 3 years', YEARS],
    ['3 - 12', '3–12 years', YEARS],
    [{ from: 2, to: 5 }, '2–5 people', PEOPLE],
    [{ from: 1500 }, 'from 1,500 people', PEOPLE],
    [{ from: -5, to: 20.5 }, '-5–20.5'],
    [{ to: 5 }, 'up to 5'],
  ],
  hides: ['adults', { from: 12, to: 3 }, { from: '3' }, null, {}],
  short: [
    ['CardLabel', { from: 18 }, '18+', YEARS],
    ['CardLabel', { from: 2, to: 5 }, '2–5 people', PEOPLE],
    ['TableCell', { to: 3 }, '0–3', YEARS],
    ['ComparisonCell', 6, 'from 6 years', YEARS],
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

export const numbers = { number, 'number range': numberRange, rating };
