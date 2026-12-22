import { limitFilter, rangeFilter, settings } from '../surfaces.mjs';

const range = rangeFilter({ unit: 'attribute().unit', test: [60, 100] });
const limits = limitFilter({
  limits: `
    [1, 5, 10, 25, 50, 100].map((max) => ({
      label: this.texts.text('Within {distance}', {
        distance: formatQuantity(
          { value: max, unit: knownUnit(this.attribute().unit) ?? 'km' },
          this.texts.language(),
        ),
      }),
      range: { max },
    }))`,
  test: { label: 'Within 10 km', range: { max: 10 } },
});

const HEAVY = { note: 'Takes two people to carry', noteFrom: 25, noteTo: 100 };

const measurement = {
  type: 'Measurement',
  numeric: true,
  model: `
/** Any number with a unit, also one nobody can convert, such as decibels. */
export interface Measurement {
  readonly value: number;
  /** The one of the attribute when it is left out. */
  readonly unit?: string;
}

/** What a market decides about one of its measurements. */
export interface MeasurementOptions {
  /** It says how far away something is, so people also read how long they walk. */
  readonly isAway: boolean;
  /** What to know from a number on, such as "Takes two people to carry" from 25 kg. */
  readonly note?: {
    readonly text: string;
    readonly from: number;
    readonly to: number;
  };
}

/** What there is to choose from, unless the market has a unit of its own. */
export const MEASUREMENT_UNITS: readonly Unit[] = [
  'mm',
  'cm',
  'm',
  'km',
  'cm2',
  'm2',
  'ha',
  'g',
  'kg',
  't',
  'ml',
  'l',
  'm3',
  'in',
  'ft',
  'mi',
  'ft2',
  'ac',
  'oz',
  'lb',
  'fl oz',
  'gal',
];
const IMPERIAL = ['in', 'ft', 'mi', 'ft2', 'ac', 'oz', 'lb', 'fl oz', 'gal'];

export function readMeasurement(value: unknown): Measurement | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: number, unit } = parts as Record<string, unknown>;
  if (typeof number !== 'number' || !Number.isFinite(number)) return undefined;
  if (typeof unit !== 'string' || !unit) return { value: number };
  return number < 0 && isAmount(unit) ? undefined : { value: number, unit };
}

/** @param settings what the market wrote down for the attribute */
export function readMeasurementOptions(settings: unknown): MeasurementOptions {
  const { away, note, noteFrom, noteTo } = partsOf(settings);
  const text = textIn(note);
  return {
    isAway: away === true,
    note: text && {
      text,
      from: finite(noteFrom) ?? -Infinity,
      to: finite(noteTo) ?? Infinity,
    } || undefined,
  };
}

/** Markets write m², computers m2. */
export function knownUnit(unit = ''): Unit | undefined {
  const plain = unit.replace('²', '2').replace('³', '3');
  return MEASUREMENT_UNITS.find((known) => known === plain);
}

/** Nothing weighs less than nothing. The change of a length can, such as an offset. */
export function isAmount(unit: string | undefined): boolean {
  const known = knownUnit(unit);
  return !!known && ['weight', 'volume'].includes(kindOfUnit(known));
}

/** The same in the other system: 82 m² is 883 ft². Nothing for units of a market of its own. */
export function inOtherUnits(
  { value, unit }: Measurement,
  usual?: string,
): Quantity | undefined {
  const known = knownUnit(unit ?? usual);
  return (
    known &&
    toReadable(
      { value, unit: known },
      IMPERIAL.includes(known) ? 'metric' : 'imperial',
    )
  );
}

/** What everything is compared in when the market has no unit for it. */
const COMPARED_IN: Partial<Record<UnitKind, Unit>> = {
  weight: 'kg',
  volume: 'l',
};

/** For all the same unit, or 900 g looks heavier than 1.2 kg. */
export function toCompare(
  { value, unit }: Measurement,
  usual?: string,
): Measurement {
  const known = knownUnit(unit ?? usual);
  if (!known) return { value, unit: unit ?? usual };
  const kind = kindOfUnit(known);
  const wanted = knownUnit(usual);
  const fits = wanted && kindOfUnit(wanted) === kind;
  return convert(
    { value, unit: known },
    fits ? wanted : (COMPARED_IN[kind] ?? known),
  );
}

/** What sellers can choose from. Weights and volumes come as they stand on the label, a flat always in the unit of the market. */
export function unitsFor(
  unit: string | undefined,
  { isAway }: MeasurementOptions,
): readonly Unit[] {
  if (isAway) return ['m', 'km', 'ft', 'mi'];
  const known = knownUnit(unit);
  if (!known) return unit ? [] : MEASUREMENT_UNITS;
  return isAmount(unit)
    ? MEASUREMENT_UNITS.filter((one) => kindOfUnit(one) === kindOfUnit(known))
    : [];
}

/** Worth knowing before somebody comes to pick it up alone. */
export function noteAbout(
  measurement: Measurement,
  usual: string | undefined,
  { note }: MeasurementOptions,
): string | undefined {
  if (!note) return undefined;
  const { value } = toCompare(measurement, usual);
  return value >= note.from && value <= note.to ? note.text : undefined;
}

/** Meters somebody walks in a minute, with a traffic light now and then. */
const WALKING = 80;
const LONGEST_WALK = 45;

/** In minutes, or nothing when hardly anybody would walk there. */
export function walkingTime(
  { value, unit }: Measurement,
  usual?: string,
): number | undefined {
  const known = knownUnit(unit ?? usual) ?? 'km';
  if (kindOfUnit(known) !== 'length' || value < 0) return undefined;
  const meters = convert({ value, unit: known }, 'm').value;
  const minutes = Math.ceil(meters / WALKING);
  return minutes <= LONGEST_WALK ? minutes : undefined;
}`,
  pipes: {
    measurement: {
      takes: `usual?: string, as?: 'compared'`,
      code: `
    const { value: size, unit = usual ?? '' } =
      as === 'compared' ? toCompare(value, usual) : value;
    const known = knownUnit(unit);
    if (known) {
      const quantity = { value: size, unit: known };
      // Bottles say 750 ml, people say 0.75 l. Uses what is on the bottle.
      const isSmall = known === 'l' && size > 0 && size < 1;
      return formatQuantity(
        isSmall && as !== 'compared' ? convert(quantity, 'ml') : quantity,
        this.texts.language(),
      );
    }
    const number = this.texts.number(size, { maximumFractionDigits: 2 });
    return unit ? \`\${number}\\u00a0\${this.texts.text(unit)}\` : number;`,
    },
    inOtherUnits: {
      doc: 'For people who grew up with the other units: 1.2 kg is 2.65 lb.',
      takes: 'usual?: string',
      code: `
    const other = inOtherUnits(value, usual);
    return other ? formatQuantity(other, this.texts.language()) : '';`,
    },
  },
  display: {
    template: `
@if (options().isAway && value()) {
  <ds-icon name="map-pin" /> {{ value() | measurement: attribute().unit }}
  @if (minutes(); as minutes) {
    <span class="other">{{ '{minutes} min on foot' | text: { minutes } }}</span>
  }
} @else {
  {{ value() | measurement: attribute().unit }}
  @if (value() | inOtherUnits: attribute().unit; as other) {
    <span class="other">({{ other }})</span>
  }
}
@if (note(); as note) {
  <ds-badge tone="warning">{{ note | text }}</ds-badge>
}`,
    styles: `
.other { color: var(--color-text-muted); }`,
    members: `
  protected readonly options = computed(() =>
    readMeasurementOptions(this.attribute().settings),
  );
  protected readonly note = computed(() => {
    const value = this.value();
    return value && noteAbout(value, this.attribute().unit, this.options());
  });
  protected readonly minutes = computed(() => {
    const value = this.value();
    return value && walkingTime(value, this.attribute().unit);
  });`,
  },
  cardLabel: {
    template: `
@if (value() | measurement: attribute().unit; as distance) {
  {{ isAway() ? ('{distance} away' | text: { distance }) : distance }}
}`,
    members: `
  protected readonly isAway = computed(
    () => readMeasurementOptions(this.attribute().settings).isAway,
  );`,
  },
  filter: {
    reads: 'range',
    template: `
@if (isAway()) {
  ${limits.template.trim()}
} @else {
  ${range.template.trim()}
}`,
    styles: range.styles,
    members: `
  protected readonly isAway = computed(
    () => readMeasurementOptions(this.attribute().settings).isAway,
  );
${limits.members}
${range.members}`,
    tests: [
      ...range.tests,
      ...limits.tests.map(([name, code]) => [
        name,
        code.replace(
          'edit($Filter)',
          "edit($Filter, undefined, { unit: 'km', settings: { away: true } })",
        ),
      ]),
    ],
  },
  formInput: {
    doc: 'Everybody uses the unit the market chose. Sellers choose where there is none, and between grams and kilograms.',
    template: `
<ds-number-input [label]="attribute().label | text" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [min]="min()" [decimalSeparator]="separator()" [required]="attribute().required ?? false" [value]="value()?.value ?? null" (valueChange)="change($event, unit())">
  @if (!units().length) {
    <span slot="end">{{ attribute().unit }}</span>
  }
</ds-number-input>
@if (units().length) {
  <select dsSelect [attr.aria-label]="'Unit' | text" [options]="units()" [value]="unit()" (valueChange)="pick($event)"></select>
}`,
    styles: `
:host { display: flex; gap: calc(var(--space) * 2); }
ds-number-input { flex: 2; }
select { flex: 1; min-inline-size: 5em; }`,
    members: `
  private readonly options = computed(() =>
    readMeasurementOptions(this.attribute().settings),
  );
  protected readonly units = computed<readonly SelectOption[]>(() =>
    unitsFor(this.attribute().unit, this.options()).map((unit) => ({
      value: unit,
      label: unit.replace('2', '²').replace('3', '³'),
    })),
  );
  protected readonly min = computed(() =>
    this.options().isAway || isAmount(this.unit()) ? 0 : undefined,
  );
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  /** Somebody can pick the unit before there is a number. */
  protected readonly unit = linkedSignal<string>(
    () =>
      this.value()?.unit ??
      this.attribute().unit ??
      (this.options().isAway ? 'km' : 'm'),
  );

  /** The number stays: people who pick another unit had the wrong one before. */
  protected pick(unit: string): void {
    this.unit.set(unit);
    this.change(this.value()?.value ?? null, unit);
  }

  protected change(value: number | null, unit: string): void {
    this.valueChange.emit(
      value === null ? undefined : readMeasurement({ value, unit }),
    );
  }`,
  },
  comparisonCell: `value() | measurement: attribute().unit : 'compared'`,
  tableCell: 'value() | measurement: attribute().unit',
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'Unit' | text" [help]="'Such as m² or dB. Leave it empty to let sellers choose.' | text">
  <input dsInput autocomplete="off" autocapitalize="none" spellcheck="false" [value]="settings().unit ?? ''" (valueChange)="change({ unit: $event.trim() || undefined })" />
</ds-form-field>
<ds-switch labelFirst [checked]="options().isAway" (checkedChange)="setOwn({ away: $event || undefined })">
  {{ 'It says how far away something is' | text }}
</ds-switch>
<ds-form-field [label]="'Say something from a number on' | text" [help]="'Such as “Takes two people to carry” from 25 kg.' | text">
  <input dsInput autocomplete="off" [value]="options().note?.text ?? ''" (valueChange)="setOwn({ note: $event || undefined })" />
</ds-form-field>
@if (options().note; as note) {
  <ds-form-field [label]="'From' | text">
    <input dsInput #from type="number" step="any" value="{{ note.from === -Infinity ? '' : note.from }}" (change)="setOwn({ noteFrom: numberIn(from.value()) })" />
  </ds-form-field>
  <ds-form-field [label]="'To' | text">
    <input dsInput #to type="number" step="any" value="{{ note.to === Infinity ? '' : note.to }}" (change)="setOwn({ noteTo: numberIn(to.value()) })" />
  </ds-form-field>
}`,
    members: `
  protected readonly Infinity = Infinity;
  protected readonly options = computed(() =>
    readMeasurementOptions(this.settings().settings),
  );

  protected numberIn(text: string): number | undefined {
    return text ? Number(text) : undefined;
  }
`,
    tests: [
      [
        'takes any unit a market needs',
        `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByLabelText('Unit'), 'dB');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'dB' });`,
      ],
      [
        'lets the market say something from a number on',
        `
  const changed = edit($Settings, undefined, { unit: 'kg' });

  await userEvent.type(await screen.findByLabelText('Say something from a number on'), 'Heavy');
  await userEvent.type(await screen.findByLabelText('From'), '25');
  await userEvent.tab();

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    unit: 'kg',
    settings: { note: 'Heavy', noteFrom: 25 },
  });`,
      ],
      [
        'lets the market say that it is a way to go',
        `
  const changed = edit($Settings);

  await userEvent.click(await screen.findByLabelText('It says how far away something is'));

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, settings: { away: true } });`,
      ],
    ],
  }),
  shows: [
    [82, '82 m² (883 ft²)', { unit: 'm²' }],
    [{ value: 6, unit: 'ft' }, '6 ft (1.83 m)'],
    [{ value: 42, unit: 'dB' }, '42 dB'],
    [{ value: 1.2, unit: 'kg' }, '1.2 kg (2.65 lb)'],
    [{ value: 8, unit: 'oz' }, '8 oz (227 g)'],
    [{ value: 0.75, unit: 'l' }, '750 ml (25.4 fl oz)'],
    [{ value: 1, unit: 'gal' }, '1 gal (3.79 l)'],
    [
      40,
      '40 kg (88.2 lb)Takes two people to carry',
      { unit: 'kg', settings: HEAVY },
    ],
    [
      { value: 900, unit: 'g' },
      '900 g (1.98 lb)',
      { unit: 'kg', settings: HEAVY },
    ],
    [
      { value: 350, unit: 'm' },
      '350 m 5 min on foot',
      { settings: { away: true } },
    ],
    [12.5, '12.5 km', { unit: 'km', settings: { away: true } }],
  ],
  hides: [
    '82 m²',
    { value: '82', unit: 'm²' },
    { unit: 'm²' },
    { value: -2, unit: 'kg' },
    null,
  ],
  short: [
    ['CardLabel', { value: 82, unit: 'm²' }, '82 m²'],
    ['CardLabel', 2.5, '2.5 km away', { unit: 'km', settings: { away: true } }],
    ['TableCell', { value: 1250, unit: 'm2' }, '1,250 m²'],
    ['ComparisonCell', { value: 0.5, unit: 'ha' }, '0.5 ha'],
    ['ComparisonCell', { value: 900, unit: 'g' }, '0.9 kg'],
    ['ComparisonCell', { value: 330, unit: 'ml' }, '0.33 l'],
    ['ComparisonCell', { value: 350, unit: 'm' }, '0.35 km', { unit: 'km' }],
  ],
  tests: [
    [
      'asks for the unit only when the market did not choose one',
      `
  const changed = edit($FormInput, undefined, { unit: 'm²' });

  await userEvent.type(await screen.findByRole('spinbutton'), '82');

  expect(screen.queryByLabelText('Unit')).toBeNull();
  expect(changed).toHaveBeenLastCalledWith({ value: 82, unit: 'm²' });`,
    ],
    [
      'lets sellers choose the unit otherwise',
      `
  const changed = edit($FormInput, { value: 3, unit: 'm' });

  await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'cm');

  expect(changed).toHaveBeenLastCalledWith({ value: 3, unit: 'cm' });`,
    ],
    [
      'keeps the number when somebody corrects kilograms to grams',
      `
  const changed = edit($FormInput, { value: 900, unit: 'kg' }, { unit: 'kg' });

  await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'g');

  expect(changed).toHaveBeenLastCalledWith({ value: 900, unit: 'g' });
  expect(screen.queryByRole('option', { name: 'km' })).toBeNull();`,
    ],
  ],
};

export const units = { measurement };
