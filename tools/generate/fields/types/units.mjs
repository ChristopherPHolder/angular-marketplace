import {
  limitFilter,
  rangeFilter,
  settings,
  unitSettings,
} from '../surfaces.mjs';

/** A number and a unit that computers can convert. */
const quantityModel = ({ name, unitType, units, usual, doc, more = '' }) => `
/** ${doc} A bare number is in the unit of the attribute. */
export interface ${name} {
  readonly value: number;
  readonly unit?: ${unitType};
}

/** From small to large, the way people list them. */
export const ${units.name}: readonly ${unitType}[] = [${units.list.map((unit) => `'${unit}'`).join(', ')}];

export function read${name}(value: unknown): ${name} | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: number, unit } = parts as Record<string, unknown>;
  const known = ${units.name}.find((one) => one === unit);
  const isAmount =
    typeof number === 'number' && number >= 0 && Number.isFinite(number);
  if (!isAmount || (unit !== undefined && !known)) return undefined;
  return known ? { value: number, unit: known } : { value: number };
}

/** With its unit: its own, the one of the attribute, or else ${usual}. */
export function complete(
  { value, unit }: ${name},
  usual: string | undefined,
): Required<${name}> {
  const known = ${units.name}.find((one) => one === usual);
  return { value, unit: unit ?? known ?? '${usual}' };
}
${more}`;

/** Writes it as it is, or in one unit for all, to compare. */
const quantityPipe = (compared, before = '') => ({
  takes: `usual: string | undefined, as?: 'compared'`,
  code: `
    const quantity = ${before ? `${before}(complete(value, usual))` : 'complete(value, usual)'};
    return formatQuantity(
      as === 'compared' ? convert(quantity, '${compared}') : quantity,
      this.texts.language(),
    );`,
});

/** The same for people who grew up with the other units. */
const otherPipe = (imperial) => ({
  doc: 'The same for people who grew up with the other units: 1.2 kg is 2.65 lb.',
  takes: 'usual: string | undefined',
  code: `
    const quantity = complete(value, usual);
    const isImperial = [${imperial.map((unit) => `'${unit}'`).join(', ')}].includes(quantity.unit);
    return formatQuantity(
      toReadable(quantity, isImperial ? 'metric' : 'imperial'),
      this.texts.language(),
    );`,
});

const amountInput = ({ read, units, usual = 'm' }) => ({
  template: `
<ds-number-input [label]="attribute().label | text" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [min]="0" [decimalSeparator]="separator()" [required]="attribute().required ?? false" [value]="value()?.value ?? null" (valueChange)="change($event, unit())" />
<select dsSelect [attr.aria-label]="'Unit' | text" [options]="units" [value]="unit()" (valueChange)="pick($event)"></select>`,
  styles: `
:host { display: flex; gap: calc(var(--space) * 2); }
ds-number-input { flex: 2; }
select { flex: 1; min-inline-size: 5em; }`,
  members: `
  protected readonly units: readonly SelectOption[] = ${units};
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  /** Somebody can pick the unit before there is a number. */
  protected readonly unit = linkedSignal<string>(
    () =>
      this.value()?.unit ?? this.attribute().unit ?? '${usual}',
  );

  /** The number stays: people who pick another unit had the wrong one before. */
  protected pick(unit: string): void {
    this.unit.set(unit);
    this.change(this.value()?.value ?? null, unit);
  }

  protected change(value: number | null, unit: string): void {
    this.valueChange.emit(
      value === null
        ? undefined
        : ${read}({ value, unit }),
    );
  }`,
});

const selectOptions = (units) =>
  `${units}.map((unit) => ({
    value: unit,
    label: unit.replace('2', '²').replace('3', '³'),
  }))`;

const amountTests = ({ first, second, number, start }) => [
  [
    'keeps the number when somebody corrects the unit',
    `
  const changed = edit($FormInput, ${JSON.stringify(start)});

  await userEvent.selectOptions(await screen.findByLabelText('Unit'), '${second}');

  expect(changed).toHaveBeenLastCalledWith({ value: ${start.value}, unit: '${second}' });`,
  ],
  [
    'takes a number in the unit of the attribute',
    `
  const changed = edit($FormInput, undefined, { unit: '${first}' });

  await userEvent.type(await screen.findByRole('spinbutton'), '${number}');
  expect(changed).toHaveBeenLastCalledWith({ value: ${number}, unit: '${first}' });

  await userEvent.clear(screen.getByRole('spinbutton'));
  expect(changed).toHaveBeenLastCalledWith(undefined);`,
  ],
];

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

/** What there is to choose from, unless the market has a unit of its own. */
export const MEASUREMENT_UNITS: readonly Unit[] = [
  'mm',
  'cm',
  'm',
  'km',
  'cm2',
  'm2',
  'ha',
  'in',
  'ft',
  'ft2',
  'ac',
];

export function readMeasurement(value: unknown): Measurement | undefined {
  const parts = typeof value === 'number' ? { value } : partsOf(value);
  const { value: number, unit } = parts as Record<string, unknown>;
  if (typeof number !== 'number' || !Number.isFinite(number)) return undefined;
  return typeof unit === 'string' && unit
    ? { value: number, unit }
    : { value: number };
}

/** Markets write m², computers m2. */
export function knownUnit(unit: string): Unit | undefined {
  const plain = unit.replace('²', '2').replace('³', '3');
  return MEASUREMENT_UNITS.find((known) => known === plain);
}`,
  pipes: {
    measurement: {
      takes: 'usual?: string',
      code: `
    const unit = value.unit ?? usual ?? '';
    const known = knownUnit(unit);
    if (known) {
      return formatQuantity(
        { value: value.value, unit: known },
        this.texts.language(),
      );
    }
    const number = this.texts.number(value.value, { maximumFractionDigits: 2 });
    return unit ? \`\${number}\\u00a0\${this.texts.text(unit)}\` : number;`,
    },
    inOtherUnits: {
      doc: 'The same in the other system: 82 m² is 883 ft². Nothing for units of a market of its own.',
      takes: 'usual?: string',
      code: `
    const unit = knownUnit(value.unit ?? usual ?? '');
    if (!unit) return '';
    const isImperial = ['in', 'ft', 'ft2', 'ac'].includes(unit);
    return formatQuantity(
      toReadable(
        { value: value.value, unit },
        isImperial ? 'metric' : 'imperial',
      ),
      this.texts.language(),
    );`,
    },
  },
  display: {
    template: `
{{ value() | measurement: attribute().unit }}
@if (value() | inOtherUnits: attribute().unit; as other) {
  <span class="other">({{ other }})</span>
}`,
    styles: `
.other { color: var(--color-text-muted); }`,
  },
  cardLabel: 'value() | measurement: attribute().unit',
  filter: rangeFilter({ unit: 'attribute().unit', test: [60, 100] }),
  formInput: {
    ...amountInput({
      read: 'readMeasurement',
      units: selectOptions('MEASUREMENT_UNITS'),
    }),
    template: `
<ds-number-input [label]="attribute().label | text" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [decimalSeparator]="separator()" [required]="attribute().required ?? false" [value]="value()?.value ?? null" (valueChange)="change($event, unit())">
  @if (attribute().unit) {
    <span slot="end">{{ attribute().unit }}</span>
  }
</ds-number-input>
@if (!attribute().unit) {
  <select dsSelect [attr.aria-label]="'Unit' | text" [options]="units" [value]="unit()" (valueChange)="pick($event)"></select>
}`,
    doc: 'Everybody uses the unit the market chose. Without one, sellers choose.',
  },
  comparisonCell: 'value() | measurement: attribute().unit',
  tableCell: 'value() | measurement: attribute().unit',
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'Unit' | text" [help]="'Such as m² or dB. Leave it empty to let sellers choose.' | text">
  <input dsInput autocomplete="off" autocapitalize="none" spellcheck="false" [value]="settings().unit ?? ''" (valueChange)="change({ unit: $event.trim() || undefined })" />
</ds-form-field>`,
    tests: [
      [
        'takes any unit a market needs',
        `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByLabelText('Unit'), 'dB');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'dB' });`,
      ],
    ],
  }),
  shows: [
    [82, '82 m² (883 ft²)', { unit: 'm²' }],
    [{ value: 6, unit: 'ft' }, '6 ft (1.83 m)'],
    [{ value: 42, unit: 'dB' }, '42 dB'],
  ],
  hides: ['82 m²', { value: '82', unit: 'm²' }, { unit: 'm²' }, null],
  short: [
    ['CardLabel', { value: 82, unit: 'm²' }, '82 m²'],
    ['TableCell', { value: 1250, unit: 'm2' }, '1,250 m²'],
    ['ComparisonCell', { value: 0.5, unit: 'ha' }, '0.5 ha'],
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
  ],
};

const weight = {
  type: 'Weight',
  numeric: true,
  model: quantityModel({
    name: 'Weight',
    unitType: 'WeightUnit',
    units: { name: 'WEIGHT_UNITS', list: ['g', 'kg', 't', 'oz', 'lb'] },
    usual: 'kg',
    doc: 'How heavy something is. Never less than nothing.',
    more: `
/** What one person can be asked to lift, in kilograms. */
const ONE_PERSON = 25;

/** Worth knowing before somebody comes to pick it up alone. */
export function needsTwoPeople(weight: Required<Weight>): boolean {
  const { value } = convert(weight, 'kg');
  // Nobody carries two tons, with or without help.
  return value > ONE_PERSON && value <= 4 * ONE_PERSON;
}
`,
  }),
  pipes: {
    weight: quantityPipe('kg'),
    inOtherUnits: otherPipe(['oz', 'lb']),
  },
  display: {
    template: `
{{ value() | weight: attribute().unit }}
@if (value(); as weight) {
  <span class="other">({{ weight | inOtherUnits: attribute().unit }})</span>
}
@if (isHeavy()) {
  <ds-badge tone="warning">{{ 'Takes two people to carry' | text }}</ds-badge>
}`,
    styles: `
.other { color: var(--color-text-muted); }`,
    members: `
  protected readonly isHeavy = computed(() => {
    const weight = this.value();
    return weight && needsTwoPeople(complete(weight, this.attribute().unit));
  });`,
  },
  cardLabel: 'value() | weight: attribute().unit',
  filter: rangeFilter({
    from: 'At least',
    to: 'At most',
    unit: "attribute().unit ?? 'kg'",
    test: [1, 20],
  }),
  formInput: amountInput({
    read: 'readWeight',
    usual: 'kg',
    units: selectOptions('WEIGHT_UNITS'),
  }),
  comparisonCell: {
    doc: 'Everything in the same unit, or 900 g looks heavier than 1.2 kg.',
    template: `{{ value() | weight: attribute().unit : 'compared' }}`,
  },
  tableCell: 'value() | weight: attribute().unit',
  settings: unitSettings({
    filter: 'range',
    usual: 'kg',
    units: selectOptions('WEIGHT_UNITS'),
    pick: 'lb',
  }),
  shows: [
    [{ value: 1.2, unit: 'kg' }, '1.2 kg (2.65 lb)'],
    [40, '40 kg (88.2 lb)Takes two people to carry'],
    [{ value: 8, unit: 'oz' }, '8 oz (227 g)'],
  ],
  hides: [-2, '3 kg', { value: 3, unit: 'stone' }, null],
  short: [
    ['CardLabel', { value: 1.2, unit: 'kg' }, '1.2 kg'],
    ['TableCell', { value: 900, unit: 'g' }, '900 g'],
    ['ComparisonCell', { value: 900, unit: 'g' }, '0.9 kg'],
  ],
  tests: amountTests({
    first: 'g',
    second: 'g',
    number: 350,
    start: { value: 900, unit: 'kg' },
  }),
};

const volume = {
  type: 'Volume',
  numeric: true,
  model: quantityModel({
    name: 'Volume',
    unitType: 'VolumeUnit',
    units: { name: 'VOLUME_UNITS', list: ['ml', 'l', 'm3', 'fl oz', 'gal'] },
    usual: 'l',
    doc: 'How much fits into something, or how much of a liquid there is.',
    more: `
/** Bottles say 750 ml, people say 0.75 l. Uses what is on the bottle below a liter. */
export function likeOnTheLabel(volume: Required<Volume>): Quantity {
  return volume.unit === 'l' && volume.value > 0 && volume.value < 1
    ? convert(volume, 'ml')
    : volume;
}`,
  }),
  pipes: {
    volume: quantityPipe('l', 'likeOnTheLabel'),
    inOtherUnits: otherPipe(['fl oz', 'gal']),
  },
  display: {
    template: `
{{ value() | volume: attribute().unit }}
@if (value(); as volume) {
  <span class="other">({{ volume | inOtherUnits: attribute().unit }})</span>
}`,
    styles: `
.other { color: var(--color-text-muted); }`,
  },
  cardLabel: 'value() | volume: attribute().unit',
  filter: rangeFilter({
    from: 'At least',
    to: 'At most',
    unit: "attribute().unit ?? 'l'",
    test: [30, 60],
  }),
  formInput: amountInput({
    read: 'readVolume',
    usual: 'l',
    units: selectOptions('VOLUME_UNITS'),
  }),
  comparisonCell: {
    doc: 'Everything in liters, so the numbers can be compared.',
    template: `{{ value() | volume: attribute().unit : 'compared' }}`,
  },
  tableCell: 'value() | volume: attribute().unit',
  settings: unitSettings({
    filter: 'range',
    usual: 'l',
    units: selectOptions('VOLUME_UNITS'),
    pick: 'm3',
  }),
  shows: [
    [{ value: 0.75, unit: 'l' }, '750 ml (25.4 fl oz)'],
    [40, '40 l (10.6 gal)'],
    [{ value: 1, unit: 'gal' }, '1 gal (3.79 l)'],
  ],
  hides: [-1, 'a lot', { value: 3, unit: 'kg' }, null],
  short: [
    ['CardLabel', { value: 0.5, unit: 'l' }, '500 ml'],
    ['TableCell', { value: 2, unit: 'm3' }, '2 m³'],
    ['ComparisonCell', { value: 330, unit: 'ml' }, '0.33 l'],
  ],
  tests: amountTests({
    first: 'l',
    second: 'ml',
    number: 45,
    start: { value: 330, unit: 'l' },
  }),
};

const distance = {
  type: 'Distance',
  numeric: true,
  model: quantityModel({
    name: 'Distance',
    unitType: 'LengthUnit',
    units: { name: 'DISTANCE_UNITS', list: ['m', 'km', 'ft', 'mi'] },
    usual: 'km',
    doc: 'How far away something is.',
    more: `
/** Meters somebody walks in a minute, with a traffic light now and then. */
const WALKING = 80;
const LONGEST_WALK = 45;

/** In minutes, or nothing when hardly anybody would walk there. */
export function walkingTime(distance: Required<Distance>): number | undefined {
  const minutes = Math.ceil(convert(distance, 'm').value / WALKING);
  return minutes <= LONGEST_WALK ? minutes : undefined;
}`,
  }),
  pipes: { distance: quantityPipe('km') },
  display: {
    template: `
@if (value(); as distance) {
  <ds-icon name="map-pin" /> {{ distance | distance: attribute().unit }}
  @if (minutes(); as minutes) {
    <span class="walk">{{ '{minutes} min on foot' | text: { minutes } }}</span>
  }
}`,
    styles: `
.walk { color: var(--color-text-muted); }`,
    members: `
  protected readonly minutes = computed(() => {
    const distance = this.value();
    return (
      distance && walkingTime(complete(distance, this.attribute().unit))
    );
  });`,
  },
  cardLabel: {
    template: `
@if (value() | distance: attribute().unit; as distance) {
  {{ '{distance} away' | text: { distance } }}
}`,
  },
  filter: limitFilter({
    limits: `
    [1, 5, 10, 25, 50, 100].map((max) => ({
      label: this.texts.text('Within {distance}', {
        distance: formatQuantity(
          complete({ value: max }, this.attribute().unit),
          this.texts.language(),
        ),
      }),
      range: { max },
    }))`,
    test: { label: 'Within 10 km', range: { max: 10 } },
  }),
  formInput: amountInput({
    read: 'readDistance',
    usual: 'km',
    units: selectOptions('DISTANCE_UNITS'),
  }),
  comparisonCell: {
    template: `{{ value() | distance: attribute().unit : 'compared' }}`,
  },
  tableCell: 'value() | distance: attribute().unit',
  settings: unitSettings({
    filter: 'range',
    usual: 'km',
    units: selectOptions('DISTANCE_UNITS'),
    pick: 'mi',
  }),
  shows: [
    [{ value: 350, unit: 'm' }, '350 m 5 min on foot'],
    [12.5, '12.5 km'],
    [3, '3 mi', { unit: 'mi' }],
  ],
  hides: [-1, 'around the corner', { value: 3, unit: 'l' }, null],
  short: [
    ['CardLabel', 2.5, '2.5 km away'],
    ['TableCell', { value: 350, unit: 'm' }, '350 m'],
    ['ComparisonCell', { value: 350, unit: 'm' }, '0.35 km'],
  ],
  tests: amountTests({
    first: 'km',
    second: 'm',
    number: 12,
    start: { value: 350, unit: 'km' },
  }),
};

export const units = { measurement, weight, volume, distance };
