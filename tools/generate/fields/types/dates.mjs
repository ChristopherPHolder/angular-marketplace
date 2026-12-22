import {
  limitFilter,
  partsInput,
  settings,
  unitSettings,
} from '../surfaces.mjs';

const CLOCK = `/^([01]\\d|2[0-3]):[0-5]\\d$/`;

/** Two days. A listing fits when its (first) day is between them. */
const dayFilter = (from, to) => ({
  reads: 'range',
  template: `
<label>
  {{ '${from}' | text }}
  <input dsInput type="date" [value]="days().min" [invalid]="isReversed()" (valueChange)="limit('min', $event)" />
</label>
<label>
  {{ '${to}' | text }}
  <input dsInput type="date" [value]="days().max" [invalid]="isReversed()" (valueChange)="limit('max', $event)" />
</label>`,
  styles: `
:host { display: grid; grid-template-columns: repeat(auto-fit, minmax(9em, 1fr)); gap: calc(var(--space) * 2); }
label { min-inline-size: 0; color: var(--color-text-muted); font-size: 0.875em; }`,
  members: `
  /** A range has numbers, a date input wants \`2026-03-09\`. */
  protected readonly days = computed(() => {
    const { min, max } = this.value();
    return { min: dayOf(min), max: dayOf(max) };
  });
  protected readonly isReversed = computed(() => {
    const { min = -Infinity, max = Infinity } = this.value();
    return min > max;
  });

  protected limit(end: keyof RangeFilter, day: string): void {
    const time = isDay(day) ? Date.parse(day) : undefined;
    const range = { ...this.value(), [end]: time };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.valueChange.emit(isSet ? range : undefined);
  }`,
  helpers: `
function dayOf(time: number | undefined): string {
  // Anybody can write a number into the address that is no date at all.
  return time !== undefined && Math.abs(time) < 8.64e15
    ? new Date(time).toISOString().slice(0, 10)
    : '';
}`,
  tests: [
    [
      'filters by days, as numbers that compare',
      `
  const changed = edit($Filter);

  await userEvent.type(await screen.findByLabelText('${from}'), '2026-03-01');
  await userEvent.type(screen.getByLabelText('${to}'), '2026-03-31');
  expect(changed).toHaveBeenLastCalledWith({
    min: Date.UTC(2026, 2, 1),
    max: Date.UTC(2026, 2, 31),
  });

  await userEvent.clear(screen.getByLabelText('${from}'));
  await userEvent.clear(screen.getByLabelText('${to}'));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
});

const pickerLabels = `[openLabel]="'Open the calendar' | text" [previousLabel]="'Previous month' | text" [nextLabel]="'Next month' | text" [language]="language()" [required]="attribute().required ?? false"`;
const language = `
  protected readonly language = computed(() => this.texts.language());`;

const date = {
  type: 'Day',
  model: `
/** A day such as \`2026-03-09\`. Of a moment, only its day counts. */
export function readDate(value: unknown): Day | undefined {
  const day = textIn(value)?.replace(/T.*$/, '') ?? '';
  return isDay(day) ? day : undefined;
}`,
  display: {
    template: `
@if (value(); as day) {
  <time [attr.datetime]="day">{{ day | date: 'long' }}</time>
}`,
  },
  cardLabel: 'value() | date',
  filter: dayFilter('From', 'To'),
  formInput: {
    template: `
<ds-date-picker [label]="attribute().label | text" ${pickerLabels} [value]="value() ?? ''" (valueChange)="valueChange.emit($event || undefined)" />`,
    members: language,
  },
  comparisonCell: 'value() | date',
  tableCell: {
    template: `
@if (value(); as day) {
  <time [attr.datetime]="day">{{ day | date }}</time>
}`,
    styles: `
:host { white-space: nowrap; font-variant-numeric: tabular-nums; }`,
  },
  settings: settings({ filter: 'range' }),
  shows: [
    ['2026-03-09', 'March 9, 2026'],
    ['2026-03-09T23:30:00Z', 'March 9, 2026'],
  ],
  hides: ['2026-02-31', '09.03.2026', '', 1773014400000, null],
  short: [
    ['CardLabel', '2026-03-09', 'Mar 9, 2026'],
    ['TableCell', '2026-03-09', 'Mar 9, 2026'],
    ['ComparisonCell', '2026-03-09', 'Mar 9, 2026'],
  ],
  tests: [
    [
      'writes the day the way the market does',
      `
  useMarket({ language: 'de' });
  const { read } = show($Display, '2026-03-09');

  await expect.poll(read).toBe('9. März 2026');`,
    ],
    [
      'takes a day and forgets it again',
      `
  const changed = edit($FormInput);
  const field = await screen.findByLabelText('Date');

  fireEvent.input(field, { target: { value: '2026-03-09' } });
  expect(changed).toHaveBeenLastCalledWith('2026-03-09');

  fireEvent.input(field, { target: { value: '' } });
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
};

const dateRange = {
  type: 'DayRange',
  model: `
/** Both days belong to it, so one day alone is \`from\` and \`to\` at once. */
export function readDateRange(value: unknown): DayRange | undefined {
  const { from, to } = partsOf(value);
  const first = textIn(from) ?? '';
  const last = textIn(to) ?? '';
  return isDay(first) && isDay(last) && first <= last
    ? { from: first, to: last }
    : undefined;
}

export function lengthOf({ from, to }: DayRange): number {
  return daysBetween(from, to) + 1;
}`,
  pipes: {
    days: {
      doc: 'Says a month or a year only once: "March 9 – 12, 2026".',
      takes: "style: 'long' | 'medium' = 'medium'",
      code: `
    return new Intl.DateTimeFormat(this.texts.language(), {
      dateStyle: style,
      timeZone: 'UTC',
    }).formatRange(new Date(value.from), new Date(value.to));`,
    },
  },
  display: {
    template: `
{{ value() | days: 'long' }}
@if (length() > 1) {
  <span class="length">{{ '{count} days' | text: { count: length() } }}</span>
}`,
    styles: `
.length { color: var(--color-text-muted); }`,
    members: `
  protected readonly length = computed(() => {
    const range = this.value();
    return range ? lengthOf(range) : 0;
  });`,
  },
  cardLabel: 'value() | days',
  filter: dayFilter('Starts after', 'Starts before'),
  formInput: {
    template: `
<ds-date-range-picker [label]="attribute().label | text" [fromLabel]="'From' | text" [toLabel]="'To' | text" ${pickerLabels} [value]="value() ?? null" (valueChange)="valueChange.emit($event ?? undefined)" />`,
    members: language,
  },
  comparisonCell: {
    doc: 'Next to other listings, where the length is what differs.',
    template: `
{{ value() | days }}
@if (value(); as range) {
  <span class="length">({{ '{count} days' | text: { count: length() } }})</span>
}`,
    styles: `
.length { color: var(--color-text-muted); }`,
    members: `
  protected readonly length = computed(() => {
    const range = this.value();
    return range ? lengthOf(range) : 0;
  });`,
  },
  tableCell: {
    template: '{{ value() | days }}',
    styles: `
:host { white-space: nowrap; }`,
  },
  settings: settings({ filter: 'range' }),
  shows: [
    [{ from: '2026-03-09', to: '2026-03-12' }, 'March 9 – 12, 2026 4 days'],
    [{ from: '2026-03-09', to: '2026-03-09' }, 'March 9, 2026'],
  ],
  hides: [
    { from: '2026-03-12', to: '2026-03-09' },
    { from: '2026-03-09' },
    '2026-03-09',
    null,
    ['2026-03-09', '2026-03-12'],
  ],
  short: [
    ['CardLabel', { from: '2026-03-09', to: '2026-03-12' }, 'Mar 9 – 12, 2026'],
    [
      'TableCell',
      { from: '2026-03-09', to: '2026-04-02' },
      'Mar 9 – Apr 2, 2026',
    ],
    [
      'ComparisonCell',
      { from: '2026-03-09', to: '2026-03-12' },
      'Mar 9 – 12, 2026 (4 days)',
    ],
  ],
  tests: [
    [
      'waits for both days',
      `
  const changed = edit($FormInput);

  fireEvent.input(await screen.findByLabelText('From'), {
    target: { value: '2026-03-09' },
  });
  expect(changed).not.toHaveBeenCalled();
  fireEvent.input(screen.getByLabelText('To'), {
    target: { value: '2026-03-12' },
  });

  expect(changed).toHaveBeenLastCalledWith({
    from: '2026-03-09',
    to: '2026-03-12',
  });`,
    ],
  ],
};

const clockPipe = {
  doc: '"2:30 PM" for `14:30`, or what people write in the language of the market.',
  from: 'string | undefined',
  code: `
    return new Intl.DateTimeFormat(this.texts.language(), {
      timeStyle: 'short',
      timeZone: 'UTC',
    }).format(new Date(\`1970-01-01T\${value}Z\`));`,
};

const time = {
  type: 'string',
  model: `
/** On the clock of the place itself, such as \`14:30\`. Seconds are left out. */
export function readTime(value: unknown): string | undefined {
  const time = textIn(value)?.replace(/^(\\d\\d:\\d\\d):\\d\\d$/, '$1') ?? '';
  return ${CLOCK}.test(time) ? time : undefined;
}`,
  pipes: { clock: clockPipe },
  display: {
    template: `
@if (value(); as time) {
  <time [attr.datetime]="time">{{ time | clock }}</time>
}`,
  },
  cardLabel: {
    template: `
@if (value(); as time) {
  <ds-icon name="clock" /> {{ time | clock }}
}`,
  },
  filter: {
    ...limitFilter({
      limits: `PARTS_OF_DAY.map(({ label, ...range }) => ({
      label: this.texts.text(label),
      range,
    }))`,
      test: { label: 'Morning', range: { min: 300, max: 719 } },
    }),
    doc: 'Beside the search results. Nobody looks for 14:30, but many for an evening.',
    helpers: `
/** In minutes after midnight. */
const PARTS_OF_DAY = [
  { label: 'Morning', min: 300, max: 719 },
  { label: 'Afternoon', min: 720, max: 1079 },
  { label: 'Evening', min: 1080, max: 1439 },
  { label: 'Night', min: 0, max: 299 },
];`,
  },
  formInput: {
    template: `
<ds-time-picker [label]="attribute().label | text" [locale]="language()" [step]="1" [required]="attribute().required ?? false" [value]="value() ?? ''" (valueChange)="valueChange.emit($event || undefined)" />`,
    members: language,
  },
  comparisonCell: 'value() | clock',
  tableCell: {
    template: '{{ value() | clock }}',
    styles: `
:host { display: block; text-align: end; white-space: nowrap; font-variant-numeric: tabular-nums; }`,
  },
  settings: settings({ filter: 'range' }),
  shows: [
    ['14:30', '2:30 PM'],
    ['00:05:59', '12:05 AM'],
  ],
  hides: ['24:30', '9:30', 'noon', 930, null],
  short: [
    ['CardLabel', '14:30', '2:30 PM'],
    ['TableCell', '09:00', '9:00 AM'],
    ['ComparisonCell', '09:00', '9:00 AM'],
  ],
  tests: [
    [
      'counts to 24 where people do',
      `
  useMarket({ language: 'de' });
  const { read } = show($Display, '14:30');

  await expect.poll(read).toBe('14:30');`,
    ],
    [
      'takes a time and forgets it again',
      `
  const changed = edit($FormInput);
  const field = await screen.findByLabelText('Time');

  fireEvent.input(field, { target: { value: '14:30' } });
  expect(changed).toHaveBeenLastCalledWith('14:30');

  fireEvent.input(field, { target: { value: '' } });
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
};

const duration = {
  type: 'number',
  numeric: true,
  model: `
export type DurationUnit = 'min' | 'h' | 'day' | 'week' | 'month' | 'year';

export const DURATION_UNITS: readonly DurationUnit[] = [
  'min',
  'h',
  'day',
  'week',
  'month',
  'year',
];

/** How the browser calls them. */
const NAMES = {
  min: 'minute',
  h: 'hour',
  day: 'day',
  week: 'week',
  month: 'month',
  year: 'year',
};

/** A number in the unit of the attribute, which is minutes when it says nothing. */
export function readDuration(value: unknown): number | undefined {
  return typeof value === 'number' && value > 0 && Number.isFinite(value)
    ? value
    : undefined;
}

export function durationUnit(unit: string | undefined): DurationUnit {
  return DURATION_UNITS.find((one) => one === unit) ?? 'min';
}

/** 90 minutes are 1 hour and 30 minutes. Months have no fixed length, so they stay. */
export function writeDuration(
  value: number,
  unit: DurationUnit,
  language: string,
  length: 'long' | 'short',
): string {
  const write = (amount: number, name: DurationUnit) =>
    new Intl.NumberFormat(language, {
      style: 'unit',
      unit: NAMES[name],
      unitDisplay: length,
      maximumFractionDigits: 1,
    }).format(amount);
  if (unit !== 'min' && unit !== 'h') return write(value, unit);

  const minutes = Math.round(unit === 'h' ? value * 60 : value);
  if (minutes >= 2880 && minutes % 1440 === 0) {
    return write(minutes / 1440, 'day');
  }
  const [hours, rest] = [Math.floor(minutes / 60), minutes % 60];
  return [
    hours ? write(hours, 'h') : '',
    rest || !hours ? write(rest, 'min') : '',
  ]
    .filter(Boolean)
    .join(' ');
}`,
  pipes: {
    duration: {
      doc: '"1 hr 30 min" for 90 minutes, or "3 weeks".',
      takes: "unit: string | undefined, length: 'long' | 'short' = 'short'",
      code: `
    return writeDuration(
      value,
      durationUnit(unit),
      this.texts.language(),
      length,
    );`,
    },
  },
  display: "value() | duration: attribute().unit : 'long'",
  cardLabel: {
    template: `
@if (value(); as length) {
  <ds-icon name="clock" /> {{ length | duration: attribute().unit }}
}`,
  },
  filter: {
    ...limitFilter({
      limits: `{
    const unit = durationUnit(this.attribute().unit);
    return LIMITS[unit].map((max) => ({
      label: this.texts.text('Up to {duration}', {
        duration: writeDuration(max, unit, this.texts.language(), 'long'),
      }),
      range: { max },
    }));
  }`,
      test: { label: 'Up to 1 hour', range: { max: 60 } },
    }),
    helpers: `
/** What makes sense depends on what is measured: a haircut or a lease. */
const LIMITS = {
  min: [30, 60, 120, 240],
  h: [1, 2, 4, 8],
  day: [1, 3, 7, 14],
  week: [1, 2, 4, 8],
  month: [1, 3, 6, 12],
  year: [1, 2, 5, 10],
};`,
  },
  formInput: {
    doc: 'In the sell form. Nobody should have to count 135 minutes, so hours and minutes are apart.',
    template: `
@if (isClock()) {
  <label>
    <input dsInput type="text" inputmode="numeric" autocomplete="off" maxlength="4" [value]="draft().hours" (valueChange)="type({ hours: $event })" />
    {{ 'hours' | text }}
  </label>
  <label>
    <input dsInput type="text" inputmode="numeric" autocomplete="off" maxlength="4" [value]="draft().minutes" (valueChange)="type({ minutes: $event })" />
    {{ 'minutes' | text }}
  </label>
} @else {
  <ds-number-input [label]="attribute().label | text" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [min]="0" [required]="attribute().required ?? false" [value]="value() ?? null" (valueChange)="valueChange.emit(read($event))" />
}`,
    styles: `
:host { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 3); }
label { display: flex; flex: 1 1 8em; align-items: center; gap: calc(var(--space) * 2); }
input { min-inline-size: 4em; }`,
    members: `
  protected readonly read = readDuration;
  protected readonly isClock = computed(() =>
    ['min', 'h'].includes(durationUnit(this.attribute().unit)),
  );
  private readonly minutesPerUnit = computed(() =>
    durationUnit(this.attribute().unit) === 'h' ? 60 : 1,
  );
  /** 90 minutes stay 90 minutes when somebody typed them like that. */
  protected readonly draft = linkedSignal<number | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous && this.durationOf(previous.value) === value
        ? previous.value
        : draftOf((value ?? 0) * this.minutesPerUnit()),
  });

  protected type(changes: Partial<Draft>): void {
    this.draft.update((draft) => ({ ...draft, ...changes }));
    this.valueChange.emit(this.durationOf(this.draft()));
  }

  private durationOf({ hours, minutes }: Draft): number | undefined {
    const all = Number(hours) * 60 + Number(minutes);
    return readDuration(all / this.minutesPerUnit());
  }`,
    helpers: `
interface Draft {
  readonly hours: string;
  readonly minutes: string;
}

function draftOf(all: number): Draft {
  const minutes = Math.round(all);
  return {
    hours: String(Math.floor(minutes / 60) || ''),
    minutes: String(minutes % 60 || ''),
  };
}`,
  },
  comparisonCell: 'value() | duration: attribute().unit',
  tableCell: 'value() | duration: attribute().unit',
  settings: unitSettings({
    filter: 'range',
    label: 'Measured in',
    usual: 'min',
    pick: 'week',
    units: `[
    { value: 'min', label: 'Minutes' },
    { value: 'h', label: 'Hours' },
    { value: 'day', label: 'Days' },
    { value: 'week', label: 'Weeks' },
    { value: 'month', label: 'Months' },
    { value: 'year', label: 'Years' },
  ]`,
  }),
  shows: [
    [90, '1 hour 30 minutes'],
    [45, '45 minutes'],
    [2880, '2 days'],
    [1.5, '1 hour 30 minutes', { unit: 'h' }],
    [3, '3 weeks', { unit: 'week' }],
  ],
  hides: [0, -30, '90', '=Infinity', null],
  short: [
    ['CardLabel', 90, '1 hr 30 min'],
    ['TableCell', 120, '2 hr'],
    ['ComparisonCell', 6, '6 mths', { unit: 'month' }],
  ],
  tests: [
    [
      'puts hours and minutes together',
      `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByLabelText('hours'), '2');
  expect(changed).toHaveBeenLastCalledWith(120);
  await userEvent.type(screen.getByLabelText('minutes'), '15');

  expect(changed).toHaveBeenLastCalledWith(135);`,
    ],
    [
      'leaves 90 minutes the way somebody typed them',
      `
  const changed = edit($FormInput);
  const field = await screen.findByLabelText<HTMLInputElement>('minutes');

  await userEvent.type(field, '90');

  expect(changed).toHaveBeenLastCalledWith(90);
  expect(field.value).toBe('90');`,
    ],
    [
      'counts weeks one by one',
      `
  const changed = edit($FormInput, undefined, { unit: 'week' });

  await userEvent.type(await screen.findByRole('spinbutton'), '3');

  expect(changed).toHaveBeenLastCalledWith(3);`,
    ],
  ],
};

const ageRange = {
  type: 'AgeRange',
  numeric: true,
  model: `
/** In years. Without an end it is for everybody from that age on. */
export interface AgeRange {
  readonly from?: number;
  readonly to?: number;
}

/** Also takes what is printed on boxes: "3+" and "3-12". */
export function readAgeRange(value: unknown): AgeRange | undefined {
  const { from, to } = partsOf(
    typeof value === 'number'
      ? { from: value }
      : typeof value === 'string'
        ? readBox(value)
        : value,
  );
  const youngest = readAge(from);
  const oldest = readAge(to);
  if (youngest === undefined && oldest === undefined) return undefined;
  if ((youngest ?? 0) > (oldest ?? Infinity)) return undefined;
  return {
    ...(youngest === undefined ? {} : { from: youngest }),
    ...(oldest === undefined ? {} : { to: oldest }),
  };
}

function readAge(value: unknown): number | undefined {
  const age = finite(value);
  return age !== undefined && age >= 0 && age <= 120 ? age : undefined;
}

function readBox(text: string): AgeRange {
  const [, from, to] =
    /^\\s*(\\d+)\\s*(?:\\+|[-–]\\s*(\\d+))\\s*$/.exec(text) ?? [];
  return {
    from: from ? Number(from) : undefined,
    to: to ? Number(to) : undefined,
  };
}`,
  pipes: {
    ages: {
      doc: '"3–12 years", "from 18 years" or "up to 3 years", or "3–12", "18+" and "0–3" when it has to be short.',
      takes: "length?: 'short'",
      code: `
    const { from = 0, to } = value;
    if (length) return to === undefined ? \`\${from}+\` : \`\${from}–\${to}\`;
    if (to === undefined) return this.texts.text('from {from} years', { from });
    return from
      ? this.texts.text('{from}–{to} years', { from, to })
      : this.texts.text('up to {to} years', { to });`,
    },
  },
  display: 'value() | ages',
  cardLabel: {
    doc: 'On a card, the way it is printed on boxes. Screen readers hear a sentence.',
    template: `
@if (value(); as ages) {
  <ds-badge role="img" [attr.aria-label]="ages | ages">{{ ages | ages: 'short' }}</ds-badge>
}`,
  },
  filter: {
    doc: 'Beside the search results. People know an age, not a range: it finds what is suitable from that age on.',
    reads: 'range',
    template: `
<label>
  {{ 'Age' | text }}
  <input dsInput #age type="number" inputmode="numeric" min="0" max="120" value="{{ value().max }}" (change)="search(age.value())" />
</label>
{{ 'years' | text }}`,
    styles: `
:host { display: flex; align-items: center; gap: calc(var(--space) * 2); }
label { display: flex; align-items: center; gap: calc(var(--space) * 2); }
input { inline-size: 6em; }`,
    members: `
  protected search(age: string): void {
    this.valueChange.emit(age ? { max: Number(age) } : undefined);
  }`,
    tests: [
      [
        'finds what is suitable for an age',
        `
  const changed = edit($Filter);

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
    type: 'AgeRange',
    parts: [
      {
        name: 'from',
        label: 'From this age',
        attributes:
          'type="text" inputmode="numeric" autocomplete="off" maxlength="3" [required]="attribute().required ?? false"',
        help: 'In years',
      },
      {
        name: 'to',
        label: 'Up to this age',
        attributes:
          'type="text" inputmode="numeric" autocomplete="off" maxlength="3"',
        help: 'Leave it empty when there is no limit',
        error:
          "(isReversed() ? 'This is younger than the first age' : '') | text",
      },
    ],
    read: 'readAgeRange({ from: ageIn(draft.from), to: ageIn(draft.to) })',
    draftOf: '{ from: value?.from?.toString(), to: value?.to?.toString() }',
    members: `
  protected readonly isReversed = computed(() => {
    const { from, to } = this.draft();
    return (ageIn(from) ?? 0) > (ageIn(to) ?? Infinity);
  });`,
    helpers: `
function ageIn(text = ''): number | undefined {
  return /^\\d+$/.test(text.trim()) ? Number(text) : undefined;
}`,
    tests: [
      [
        'takes an age to start from, and one to end with if there is one',
        `
  const changed = edit($FormInput);

  await userEvent.type(await screen.findByLabelText('From this age'), '6');
  expect(changed).toHaveBeenLastCalledWith({ from: 6 });

  await userEvent.type(screen.getByLabelText('Up to this age'), '1');
  await screen.findByText('This is younger than the first age');
  expect(changed).toHaveBeenLastCalledWith(undefined);

  await userEvent.type(screen.getByLabelText('Up to this age'), '2');
  expect(changed).toHaveBeenLastCalledWith({ from: 6, to: 12 });`,
      ],
    ],
  }),
  comparisonCell: 'value() | ages',
  tableCell: "value() | ages: 'short'",
  settings: settings({ filter: 'range' }),
  shows: [
    [{ from: 3, to: 12 }, '3–12 years'],
    [{ from: 18 }, 'from 18 years'],
    [{ to: 3 }, 'up to 3 years'],
    ['3+', 'from 3 years'],
    ['3 - 12', '3–12 years'],
  ],
  hides: ['adults', { from: 12, to: 3 }, { from: '3' }, -1, null, {}],
  short: [
    ['CardLabel', { from: 18 }, '18+'],
    ['TableCell', { to: 3 }, '0–3'],
    ['ComparisonCell', 6, 'from 6 years'],
  ],
};

const weekdayModel = `
/** From Monday to Sunday, as in ISO 8601. */
export const WEEKDAYS: readonly number[] = [1, 2, 3, 4, 5, 6, 7];

function readWeekday(value: unknown): number | undefined {
  return WEEKDAYS.find((one) => one === value);
}

function readClock(value: unknown): string | undefined {
  const time = textIn(value) ?? '';
  return ${CLOCK}.test(time) ? time : undefined;
}

/** The days on which there is something, each of them once. */
export function weekdaysOf(
  entries: readonly { readonly weekday: number }[],
): number[] {
  return WEEKDAYS.filter((day) =>
    entries.some(({ weekday }) => weekday === day),
  );
}

/** \`[1, 2, 3, 6]\` becomes \`[[1, 3], [6, 6]]\`. */
export function stretchesOf(days: readonly number[]): [number, number][] {
  const stretches: [number, number][] = [];
  for (const day of days) {
    const last = stretches.at(-1);
    if (last?.[1] === day - 1) last[1] = day;
    else stretches.push([day, day]);
  }
  return stretches;
}

export function nameOfWeekday(
  weekday: number,
  language: string,
  length: 'long' | 'short' = 'long',
): string {
  // The first of January 2024 was a Monday.
  return new Intl.DateTimeFormat(language, {
    weekday: length,
    timeZone: 'UTC',
  }).format(Date.UTC(2024, 0, weekday));
}`;

const weekdayPipes = {
  clock: clockPipe,
  weekday: {
    doc: '"Monday" for 1.',
    takes: "length?: 'long' | 'short'",
    from: 'number | undefined',
    code: 'return nameOfWeekday(value, this.texts.language(), length);',
  },
  weekdays: {
    doc: 'The days on which there is something: "Mon–Fri, Sun".',
    from: 'readonly { readonly weekday: number }[] | undefined',
    code: `
    const name = (day: number) =>
      nameOfWeekday(day, this.texts.language(), 'short');
    return stretchesOf(weekdaysOf(value))
      .map(([from, to]) => {
        if (from === to) return name(from);
        return \`\${name(from)}\${to - from > 1 ? '–' : ', '}\${name(to)}\`;
      })
      .join(', ');`,
  },
};

const weekdayFilter = {
  reads: 'chosen',
  doc: 'Beside the search results: on which days people have time.',
  template: `
<ds-chip-group [label]="attribute().label | text">
  @for (day of weekdays; track day) {
    <ds-chip selectable [selected]="value().includes(day.toString())" (selectedChange)="toggle(day)">{{ day | weekday: 'short' }}</ds-chip>
  }
</ds-chip-group>`,
  members: `
  protected readonly weekdays = WEEKDAYS;

  protected toggle(day: number): void {
    const days = [...toggleItem(this.value(), String(day))].sort();
    this.valueChange.emit(days.length ? days : undefined);
  }`,
  tests: [
    [
      'filters by days of the week',
      `
  const changed = edit($Filter);

  await userEvent.click(await screen.findByRole('button', { name: 'Sun' }));
  await userEvent.click(screen.getByRole('button', { name: 'Sat' }));
  expect(changed).toHaveBeenLastCalledWith(['6', '7']);

  await userEvent.click(screen.getByRole('button', { name: 'Sun' }));
  await userEvent.click(screen.getByRole('button', { name: 'Sat' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
};

const openingHours = {
  type: 'readonly OpeningHours[]',
  model: `${weekdayModel}

/** One entry for each time it opens, so a day with a break has two. */
export function readOpeningHours(
  value: unknown,
): readonly OpeningHours[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const hours = value.flatMap((one): OpeningHours[] => {
    const { weekday, opens, closes } = partsOf(one);
    const day = readWeekday(weekday);
    const start = readClock(opens);
    const end = readClock(closes === '24:00' ? '00:00' : closes);
    return day && start && end
      ? [{ weekday: day, opens: start, closes: end }]
      : [];
  });
  return hours.length ? hours.sort(byTime) : undefined;
}

function byTime(one: OpeningHours, other: OpeningHours): number {
  return (
    one.weekday - other.weekday || (one.opens < other.opens ? -1 : 1)
  );
}

/** Every day of the week with its hours, and days without any. */
export function weekOf(
  hours: readonly OpeningHours[],
): { weekday: number; hours: OpeningHours[] }[] {
  return WEEKDAYS.map((weekday) => ({
    weekday,
    hours: hours.filter((one) => one.weekday === weekday),
  }));
}

/** Two times on one day that run into each other. */
export function hasOverlap(hours: readonly OpeningHours[]): boolean {
  return hours.some((one, index) =>
    hours.slice(index + 1).some((other) => openingHoursOverlap(one, other)),
  );
}`,
  pipes: weekdayPipes,
  display: {
    doc: 'On the page of a listing: the whole week, with the current day standing out.',
    template: `
@if (value()) {
  <table dsTable compact>
    <caption class="visually-hidden">{{ attribute().label | text }}</caption>
    <tbody>
      @for (day of week(); track day.weekday) {
        <tr [attr.aria-current]="day.weekday === today() ? 'date' : null">
          <th scope="row">{{ day.weekday | weekday }}</th>
          <td>
            @for (time of day.hours; track $index) {
              <div>
                @if (time.opens === time.closes) {
                  {{ 'Open all day' | text }}
                } @else {
                  {{ time.opens | clock }} – {{ time.closes | clock }}
                }
              </div>
            } @empty {
              <span class="closed">{{ 'Closed' | text }}</span>
            }
          </td>
        </tr>
      }
    </tbody>
  </table>
}`,
    styles: `
table { inline-size: auto; max-inline-size: 100%; font-variant-numeric: tabular-nums; }
th[scope='row'] { font-weight: inherit; text-align: start; }
tr[aria-current] { font-weight: 600; }
.closed { color: var(--color-text-muted); }
.visually-hidden { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }`,
    members: `
  protected readonly week = computed(() => weekOf(this.value() ?? []));
  /** Only in the browser: the server doesn't know which day it is for the visitor. */
  protected readonly today = signal<number | undefined>(undefined);

  constructor() {
    afterNextRender(() => this.today.set(new Date().getDay() || 7));
  }`,
  },
  cardLabel: {
    doc: 'On a card, which only has room for the days.',
    template: `
@if (value(); as hours) {
  <ds-icon name="clock" /> {{ hours | weekdays }}
}`,
  },
  filter: weekdayFilter,
  formInput: {
    template: `
@for (day of week(); track day.weekday) {
  <div class="day" role="group" [attr.aria-label]="day.weekday | weekday">
    <ds-switch [checked]="day.hours.length > 0" (checkedChange)="toggle(day.weekday)">{{ day.weekday | weekday }}</ds-switch>
    <div class="times">
      @for (time of day.hours; track $index) {
        <div class="time">
          <ds-time-picker [label]="'Opens' | text" [locale]="language()" [step]="1" [value]="time.opens" (valueChange)="change(time, { opens: $event })" />
          <span aria-hidden="true">–</span>
          <ds-time-picker [label]="'Closes' | text" [locale]="language()" [step]="1" [value]="time.closes" (valueChange)="change(time, { closes: $event })" />
        </div>
      }
      @if (day.hours.length > 1) {
        <button dsButton type="button" variant="ghost" (click)="closeBreak(day.hours)">{{ 'No break' | text }}</button>
      } @else if (hasRoomForBreak(day.hours)) {
        <button dsButton type="button" variant="ghost" (click)="addBreak(day.hours[0])">{{ 'Add a break' | text }}</button>
      }
      @if (day.weekday === 1 && day.hours.length) {
        <button dsButton type="button" variant="ghost" (click)="copyMonday()">{{ 'The same until Friday' | text }}</button>
      }
    </div>
  </div>
}
@if (isMixedUp()) {
  <p role="alert">{{ 'Some of these times overlap' | text }}</p>
}`,
    styles: `
:host { display: grid; gap: calc(var(--space) * 3); container-type: inline-size; }
.day { display: grid; gap: calc(var(--space) * 2); }
.times { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 2); }
.time { display: flex; flex: 0 1 17em; align-items: center; gap: calc(var(--space) * 2); }
/* A picker takes the room it gets, and none without being told. */
ds-time-picker { flex: 1; }
p { margin: 0; color: var(--color-danger); }

@container (min-width: 480px) {
  .day { grid-template-columns: 11em 1fr; align-items: center; }
}`,
    members: `
  protected readonly language = computed(() => this.texts.language());
  protected readonly week = computed(() => weekOf(this.value() ?? []));
  protected readonly isMixedUp = computed(() =>
    hasOverlap(this.value() ?? []),
  );

  protected toggle(weekday: number): void {
    const others = this.except(weekday);
    const isOpen = others.length < (this.value()?.length ?? 0);
    this.emit(isOpen ? others : [...others, { weekday, ...USUAL }]);
  }

  /** An emptied field is about to get another time, so it changes nothing yet. */
  protected change(time: OpeningHours, changes: Partial<OpeningHours>): void {
    if (Object.values(changes).includes('')) return;
    const hours = this.value() ?? [];
    this.emit(
      hours.map((one) => (one === time ? { ...one, ...changes } : one)),
    );
  }

  protected hasRoomForBreak([time]: readonly OpeningHours[]): boolean {
    return time?.opens < BREAK.closes && time.closes > BREAK.opens;
  }

  protected addBreak(time: OpeningHours): void {
    this.emit([
      ...this.except(time.weekday),
      { ...time, closes: BREAK.closes },
      { ...time, opens: BREAK.opens },
    ]);
  }

  protected closeBreak(hours: readonly OpeningHours[]): void {
    const { closes } = hours[hours.length - 1];
    this.emit([...this.except(hours[0].weekday), { ...hours[0], closes }]);
  }

  protected copyMonday(): void {
    const hours = this.value() ?? [];
    const monday = hours.filter(({ weekday }) => weekday === 1);
    const weekend = hours.filter(({ weekday }) => weekday > 5);
    const week = [1, 2, 3, 4, 5].flatMap((weekday) =>
      monday.map((time) => ({ ...time, weekday })),
    );
    this.emit([...week, ...weekend]);
  }

  private except(day: number): OpeningHours[] {
    return (this.value() ?? []).filter(({ weekday }) => weekday !== day);
  }

  private emit(hours: readonly OpeningHours[]): void {
    this.valueChange.emit(readOpeningHours(hours));
  }`,
    helpers: `
/** What a day starts with, as most shops are open then. */
const USUAL = { opens: '09:00', closes: '18:00' };
/** It closes for the break, and opens again after it. */
const BREAK = { closes: '12:00', opens: '13:00' };`,
  },
  comparisonCell: 'value() | weekdays',
  tableCell: 'value() | weekdays',
  settings: settings({ filter: 'list' }),
  shows: [
    [
      [
        { weekday: 1, opens: '13:00', closes: '18:00' },
        { weekday: 1, opens: '09:00', closes: '12:00' },
        { weekday: 6, opens: '00:00', closes: '24:00' },
      ],
      'Opening hours Monday 9:00 AM – 12:00 PM 1:00 PM – 6:00 PM TuesdayClosedWednesdayClosedThursdayClosedFridayClosedSaturday Open all day SundayClosed',
    ],
  ],
  hides: [
    [],
    'Mon-Fri',
    [{ weekday: 8, opens: '09:00', closes: '12:00' }],
    [{ weekday: 1, opens: '9', closes: '12' }],
    null,
  ],
  short: [
    [
      'CardLabel',
      `=[1, 2, 3, 6].map((weekday) => ({ weekday, opens: '09:00', closes: '12:00' }))`,
      'Mon–Wed, Sat',
    ],
    ['TableCell', [{ weekday: 7, opens: '09:00', closes: '12:00' }], 'Sun'],
    [
      'ComparisonCell',
      [{ weekday: 7, opens: '09:00', closes: '12:00' }],
      'Sun',
    ],
  ],
  now: '2026-03-10T12:00:00Z',
  tests: [
    [
      'points out the current day',
      `
  show($Display, [{ weekday: 2, opens: '09:00', closes: '12:00' }]);

  await expect
    .poll(() => screen.queryByRole('row', { current: 'date' })?.textContent)
    .toContain('Tuesday');`,
    ],
    [
      'fills the week from what Monday looks like',
      `
  const changed = edit($FormInput);

  await userEvent.click(await screen.findByRole('switch', { name: 'Monday' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Add a break' }));
  expect(changed).toHaveBeenLastCalledWith([
    { weekday: 1, opens: '09:00', closes: '12:00' },
    { weekday: 1, opens: '13:00', closes: '18:00' },
  ]);
  await userEvent.click(await screen.findByRole('button', { name: 'The same until Friday' }));

  expect(changed.mock.lastCall?.[0]).toHaveLength(10);
  await expect
    .poll(() => screen.getAllByRole('switch', { checked: true }).length)
    .toBe(5);`,
    ],
    [
      'finds times that overlap',
      `
  edit($FormInput, [
    { weekday: 1, opens: '09:00', closes: '12:00' },
    { weekday: 1, opens: '13:00', closes: '18:00' },
  ]);
  const monday = await screen.findByRole('group', { name: 'Monday' });
  const [closes] = await within(monday).findAllByLabelText('Closes');
  expect(screen.queryByRole('alert')).toBeNull();

  fireEvent.input(closes, { target: { value: '14:00' } });

  await screen.findByRole('alert');`,
    ],
  ],
};

const schedule = {
  type: 'readonly ScheduleEntry[]',
  model: `
/** Something that takes place every week, such as a course. */
export interface ScheduleEntry {
  /** From 1 for Monday to 7 for Sunday. */
  readonly weekday: number;
  /** Such as \`17:30\`. */
  readonly starts: string;
  readonly ends?: string;
  /** Such as "Beginners". */
  readonly title?: string;
}
${weekdayModel}

export function readSchedule(
  value: unknown,
): readonly ScheduleEntry[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const entries = value.flatMap((one): ScheduleEntry[] => {
    const { weekday, starts, ends, title } = partsOf(one);
    const day = readWeekday(weekday);
    const start = readClock(starts);
    if (!day || !start) return [];
    const end = readClock(ends);
    const name = textIn(title);
    return [
      {
        weekday: day,
        starts: start,
        ...(end ? { ends: end } : {}),
        ...(name ? { title: name } : {}),
      },
    ];
  });
  return entries.length ? entries : undefined;
}

/** In the order in which they take place. */
export function byDay(
  entries: readonly ScheduleEntry[],
): { weekday: number; entries: ScheduleEntry[] }[] {
  return weekdaysOf(entries).map((weekday) => ({
    weekday,
    entries: entries
      .filter((one) => one.weekday === weekday)
      .sort((one, other) => (one.starts < other.starts ? -1 : 1)),
  }));
}`,
  pipes: weekdayPipes,
  display: {
    doc: 'On the page of a listing: what takes place, day by day.',
    template: `
@if (value()) {
  <dl>
    @for (day of days(); track day.weekday) {
      <div>
        <dt>{{ day.weekday | weekday }}</dt>
        @for (entry of day.entries; track $index) {
          <dd>
            <span class="time">
              {{ entry.starts | clock }}
              @if (entry.ends; as ends) {
                – {{ ends | clock }}
              }
            </span>
            @if (entry.title; as title) {
              <span>{{ title | text }}</span>
            }
          </dd>
        }
      </div>
    }
  </dl>
}`,
    styles: `
dl { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 13em), 1fr)); gap: calc(var(--space) * 3); margin: 0; }
dl > div { padding-block-start: calc(var(--space) * 2); border-block-start: 2px solid var(--color-primary); }
dt { font-weight: 600; }
dd { display: flex; flex-wrap: wrap; column-gap: calc(var(--space) * 2); margin: var(--space) 0 0; }
.time { color: var(--color-text-muted); font-variant-numeric: tabular-nums; }`,
    members: `
  protected readonly days = computed(() => byDay(this.value() ?? []));`,
  },
  cardLabel: {
    template: `
@if (value(); as entries) {
  <ds-icon name="calendar" /> {{ entries | weekdays }}
}`,
  },
  filter: weekdayFilter,
  formInput: {
    template: `
@for (entry of value(); track $index) {
  <div class="entry" role="group" [attr.aria-label]="entry.weekday | weekday">
    <select dsSelect [attr.aria-label]="'Day' | text" [options]="weekdays()" [value]="entry.weekday.toString()" (valueChange)="change($index, { weekday: +$event })"></select>
    <div class="time">
      <ds-time-picker [label]="'Starts' | text" [locale]="language()" [step]="1" [value]="entry.starts" (valueChange)="$event && change($index, { starts: $event })" />
      <span aria-hidden="true">–</span>
      <ds-time-picker [label]="'Ends' | text" [locale]="language()" [step]="1" [value]="entry.ends ?? ''" (valueChange)="change($index, { ends: $event })" />
    </div>
    <input dsInput #title autocomplete="off" [attr.aria-label]="'What it is' | text" [placeholder]="'Such as beginners' | text" [value]="entry.title ?? ''" (change)="change($index, { title: title.value() })" />
    <button dsButton type="button" variant="ghost" (click)="remove($index)">{{ 'Remove' | text }}</button>
  </div>
}
<button dsButton type="button" variant="secondary" (click)="add()">{{ 'Add a time' | text }}</button>`,
    styles: `
:host { display: grid; justify-items: start; gap: calc(var(--space) * 4); container-type: inline-size; }
.entry { display: grid; gap: calc(var(--space) * 2); inline-size: 100%; }
.time { display: flex; align-items: center; gap: calc(var(--space) * 2); }
/* A picker takes the room it gets, and none without being told. */
ds-time-picker { flex: 1; }

@container (min-width: 640px) {
  .entry { grid-template-columns: 9em 16em 1fr auto; align-items: center; }
}`,
    members: `
  protected readonly language = computed(() => this.texts.language());
  protected readonly weekdays = computed<SelectOption[]>(() =>
    WEEKDAYS.map((day) => ({
      value: String(day),
      label: nameOfWeekday(day, this.texts.language()),
    })),
  );

  /** The next time is usually at the same hour, a day later. */
  protected add(): void {
    const entries = this.value() ?? [];
    const last = entries.at(-1);
    const next = last
      ? { ...last, weekday: (last.weekday % 7) + 1 }
      : { weekday: 1, starts: '18:00' };
    this.valueChange.emit([...entries, next]);
  }

  protected change(index: number, changes: Partial<ScheduleEntry>): void {
    this.valueChange.emit(
      readSchedule(
        this.value()?.map((entry, at) =>
          at === index ? { ...entry, ...changes } : entry,
        ),
      ),
    );
  }

  protected remove(index: number): void {
    this.valueChange.emit(
      readSchedule(this.value()?.filter((_, at) => at !== index)),
    );
  }`,
  },
  comparisonCell: 'value() | weekdays',
  tableCell: 'value() | weekdays',
  settings: settings({ filter: 'list' }),
  shows: [
    [
      [
        { weekday: 3, starts: '18:00' },
        { weekday: 1, starts: '19:00', ends: '20:30', title: 'Advanced' },
        { weekday: 1, starts: '17:30', title: 'Beginners' },
      ],
      'Monday 5:30 PM Beginners 7:00 PM – 8:30 PM AdvancedWednesday 6:00 PM',
    ],
  ],
  hides: [
    [],
    'Mondays',
    [{ weekday: 0, starts: '18:00' }],
    [{ weekday: 1 }],
    null,
  ],
  short: [
    [
      'CardLabel',
      [
        { weekday: 1, starts: '18:00' },
        { weekday: 3, starts: '18:00' },
      ],
      'Mon, Wed',
    ],
    [
      'TableCell',
      [
        { weekday: 1, starts: '18:00' },
        { weekday: 1, starts: '20:00' },
      ],
      'Mon',
    ],
    [
      'ComparisonCell',
      [
        { weekday: 6, starts: '18:00' },
        { weekday: 7, starts: '18:00' },
      ],
      'Sat, Sun',
    ],
  ],
  tests: [
    [
      'adds the next time at the same hour a day later',
      `
  const changed = edit($FormInput, [{ weekday: 7, starts: '10:00', title: 'Yoga' }]);

  await userEvent.click(await screen.findByRole('button', { name: 'Add a time' }));

  expect(changed).toHaveBeenLastCalledWith([
    { weekday: 7, starts: '10:00', title: 'Yoga' },
    { weekday: 1, starts: '10:00', title: 'Yoga' },
  ]);`,
    ],
    [
      'changes and removes a time',
      `
  const changed = edit($FormInput, [{ weekday: 1, starts: '10:00' }]);
  await screen.findByRole('option', { name: 'Friday' });

  await userEvent.selectOptions(screen.getByLabelText('Day'), '5');
  await userEvent.type(screen.getByLabelText('What it is'), 'Yoga');
  await userEvent.tab();
  expect(changed).toHaveBeenLastCalledWith([
    { weekday: 5, starts: '10:00', title: 'Yoga' },
  ]);

  await userEvent.click(screen.getByRole('button', { name: 'Remove' }));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
    ],
  ],
};

export const dates = {
  date,
  'date range': dateRange,
  time,
  duration,
  'age range': ageRange,
  'opening hours': openingHours,
  schedule,
};
