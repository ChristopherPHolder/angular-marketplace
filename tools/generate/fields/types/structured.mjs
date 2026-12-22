import {
  presenceFilter,
  rangeFilter,
  settings,
  typedInput,
} from '../surfaces.mjs';

const separator = `
  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );`;

const dimensions = {
  type: 'Dimensions',
  numeric: true,
  model: `
/** How large something is, in one unit for all sides. */
export interface Dimensions {
  readonly width: number;
  readonly height: number;
  /** Left out for flat things, such as a picture. */
  readonly depth?: number;
  readonly unit: LengthUnit;
}

/** What things are measured in, from small to large. */
export const DIMENSION_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
];

/** @param unit the one to use when the value has none */
export function readDimensions(
  value: unknown,
  unit?: string,
): Dimensions | undefined {
  const parts = partsOf(value);
  const width = readSide(parts['width']);
  const height = readSide(parts['height']);
  const depth = readSide(parts['depth']);
  if (!width || !height) return undefined;
  return {
    width,
    height,
    ...(depth ? { depth } : {}),
    unit: dimensionUnit(parts['unit'] ?? unit),
  };
}

export function dimensionUnit(unit: unknown): LengthUnit {
  return DIMENSION_UNITS.find((one) => one === unit) ?? 'cm';
}

function readSide(value: unknown): number | undefined {
  const side = finite(value);
  return side !== undefined && side > 0 ? side : undefined;
}

export function inUnit(dimensions: Dimensions, unit: LengthUnit): Dimensions {
  const { width, height, depth } = dimensions;
  const side = (value: number) =>
    convert({ value, unit: dimensions.unit }, unit).value;
  return {
    width: side(width),
    height: side(height),
    ...(depth ? { depth: side(depth) } : {}),
    unit,
  };
}`,
  pipes: {
    dimensions: {
      doc: '"60 × 180 × 40 cm": width, height and depth. In another unit when it is told one.',
      takes: 'as?: LengthUnit',
      code: `
    const { width, height, depth, unit } = as ? inUnit(value, as) : value;
    const sides = [width, height, ...(depth ? [depth] : [])].map((side) =>
      this.texts.number(side, { maximumFractionDigits: 1 }),
    );
    return \`\${sides.join(' × ')}\\u00a0\${unit}\`;`,
    },
  },
  display: {
    doc: 'On the page of a listing. The box is drawn in its proportions, which says more than numbers.',
    template: `
@if (value(); as size) {
  <svg aria-hidden="true" [attr.viewBox]="drawing().viewBox">
    <path vector-effect="non-scaling-stroke" [attr.d]="drawing().path" />
  </svg>
  <dl>
    <div>
      <dt>{{ 'Width' | text }}</dt>
      <dd>{{ size.width | number }} {{ size.unit }}</dd>
    </div>
    <div>
      <dt>{{ 'Height' | text }}</dt>
      <dd>{{ size.height | number }} {{ size.unit }}</dd>
    </div>
    @if (size.depth; as depth) {
      <div>
        <dt>{{ 'Depth' | text }}</dt>
        <dd>{{ depth | number }} {{ size.unit }}</dd>
      </div>
    }
  </dl>
}`,
    styles: `
:host { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 4); }
svg { inline-size: 72px; block-size: 72px; overflow: visible; fill: none; stroke: var(--color-text-muted); }
dl { margin: 0; }
dl > div { display: flex; gap: calc(var(--space) * 2); }
dt { min-inline-size: 4em; color: var(--color-text-muted); }
dd { margin: 0; font-variant-numeric: tabular-nums; }`,
    members: `
  protected readonly drawing = computed(() => {
    const { width = 1, height = 1, depth = 0 } = this.value() ?? {};
    // Seen from the front right, where the depth looks shorter than it is.
    const slant = depth * 0.35;
    const front = \`M0 \${slant}h\${width}v\${height}h\${-width}z\`;
    const back = \`M0 \${slant}l\${slant} \${-slant}h\${width}v\${height}l\${-slant} \${slant}M\${width} \${slant}l\${slant} \${-slant}\`;
    return {
      viewBox: \`0 0 \${width + slant} \${height + slant}\`,
      path: depth ? front + back : front,
    };
  });`,
  },
  cardLabel: 'value() | dimensions',
  filter: {
    ...rangeFilter({
      from: 'Width from',
      to: 'Width to',
      unit: "attribute().unit ?? 'cm'",
      test: [40, 80],
    }),
    doc: 'Beside the search results: the width, as that decides whether it fits.',
  },
  formInput: {
    template: `
@for (side of sides; track side.name) {
  <div class="side">
    <!-- The field has a name for screen readers already. -->
    <span aria-hidden="true">{{ side.label | text }}</span>
    <ds-number-input [label]="side.label | text" [decreaseLabel]="'Less' | text" [increaseLabel]="'More' | text" [min]="0" [decimalSeparator]="separator()" [required]="!side.optional && (attribute().required ?? false)" [value]="draft()[side.name] ?? null" (valueChange)="change(side.name, $event ?? undefined)" />
  </div>
}
<label>
  {{ 'Unit' | text }}
  <select dsSelect [options]="units" [value]="draft().unit ?? 'cm'" (valueChange)="change('unit', $event)"></select>
</label>`,
    styles: `
:host { display: grid; grid-template-columns: repeat(auto-fit, minmax(8.5em, 1fr)); gap: calc(var(--space) * 3); }
label, .side { display: grid; gap: var(--space); min-inline-size: 0; font-size: 0.875em; }`,
    members: `
  protected readonly sides = [
    { name: 'width', label: 'Width', optional: false },
    { name: 'height', label: 'Height', optional: false },
    { name: 'depth', label: 'Depth', optional: true },
  ] as const;
  protected readonly units: readonly SelectOption[] = DIMENSION_UNITS.map(
    (unit) => ({ value: unit, label: unit }),
  );
${separator}
  /** The sides that are there so far. There is no value without width and height. */
  protected readonly draft = linkedSignal<
    Dimensions | undefined,
    Partial<Dimensions>
  >({
    source: this.value,
    computation: (value, previous) =>
      previous && !value && !readDimensions(previous.value)
        ? previous.value
        : (value ?? { unit: dimensionUnit(this.attribute().unit) }),
  });

  protected change(part: keyof Dimensions, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [part]: value }));
    this.valueChange.emit(readDimensions(this.draft()));
  }`,
    tests: [
      [
        'waits for a width and a height',
        `
  const changed = edit($FormInput, undefined, { unit: 'mm' });

  await userEvent.type(await screen.findByRole('spinbutton', { name: 'Width' }), '60');
  expect(changed).toHaveBeenLastCalledWith(undefined);
  await userEvent.type(screen.getByRole('spinbutton', { name: 'Height' }), '180');
  expect(changed).toHaveBeenLastCalledWith({ width: 60, height: 180, unit: 'mm' });

  await userEvent.type(screen.getByRole('spinbutton', { name: 'Depth' }), '40');
  await userEvent.selectOptions(screen.getByLabelText('Unit'), 'cm');
  expect(changed).toHaveBeenLastCalledWith({
    width: 60,
    height: 180,
    depth: 40,
    unit: 'cm',
  });`,
      ],
    ],
  },
  comparisonCell: {
    doc: 'Next to other listings, all in the unit of the attribute so that numbers compare.',
    template: '{{ value() | dimensions: unit() }}',
    members: `
  protected readonly unit = computed(() =>
    dimensionUnit(this.attribute().unit),
  );`,
  },
  tableCell: 'value() | dimensions',
  settings: settings({
    filter: 'range',
    template: `
<ds-form-field [label]="'Unit' | text">
  <select dsSelect [options]="units" [value]="settings().unit ?? 'cm'" (valueChange)="change({ unit: $event })"></select>
</ds-form-field>`,
    members: `
  protected readonly units: readonly SelectOption[] = DIMENSION_UNITS.map(
    (unit) => ({ value: unit, label: unit }),
  );
`,
    tests: [
      [
        'lets the market choose what it measures in',
        `
  const changed = edit($Settings);

  await userEvent.selectOptions(await screen.findByLabelText('Unit'), 'in');

  expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'in' });`,
      ],
    ],
  }),
  shows: [
    [
      { width: 60, height: 180.5, depth: 40, unit: 'cm' },
      'Width60 cmHeight180.5 cmDepth40 cm',
    ],
    [{ width: 30, height: 20 }, 'Width30 cmHeight20 cm'],
  ],
  hides: [
    { width: 60 },
    { width: 0, height: 180 },
    { width: '60', height: '180' },
    '60 × 180 cm',
    null,
  ],
  short: [
    [
      'CardLabel',
      { width: 60, height: 180, depth: 40, unit: 'cm' },
      '60 × 180 × 40 cm',
    ],
    ['TableCell', { width: 8, height: 10, unit: 'in' }, '8 × 10 in'],
    ['ComparisonCell', { width: 0.6, height: 1.8, unit: 'm' }, '60 × 180 cm'],
  ],
  tests: [],
};

const materialMix = {
  type: 'readonly Material[]',
  model: `
/** One of the materials something is made of. */
export interface Material {
  readonly name: string;
  /** In percent of the whole. */
  readonly share: number;
}

/** The largest share first, as on the label in a shirt. */
export function readMaterialMix(
  value: unknown,
): readonly Material[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const materials = value.flatMap((one): Material[] => {
    const { name, share } = partsOf(one);
    const known = textIn(name);
    const part = finite(share);
    return known && part !== undefined && part > 0 && part <= 100
      ? [{ name: known, share: part }]
      : [];
  });
  return materials.length
    ? materials.sort((one, other) => other.share - one.share)
    : undefined;
}

/** Without the noise of adding up 33.3 three times. */
export function sumOf(materials: readonly Material[]): number {
  const sum = materials.reduce((all, { share }) => all + share, 0);
  return Math.round(sum * 10) / 10;
}`,
  pipes: {
    materials: {
      doc: '"80% Cotton, 20% Polyester". Only the first one when it has to be short.',
      takes: "length?: 'short'",
      code: `
    const materials = length ? value.slice(0, 1) : value;
    return materials
      .map(({ name, share }) => {
        const percent = this.texts.number(share / 100, {
          style: 'percent',
          maximumFractionDigits: 1,
        });
        return \`\${percent} \${this.texts.text(name)}\`;
      })
      .join(', ');`,
    },
  },
  display: {
    template: `
@if (value(); as materials) {
  <div class="bar" aria-hidden="true">
    @for (material of materials; track $index) {
      <span [style.flex-grow]="material.share" [style.opacity]="1 - $index * 0.6 / materials.length"></span>
    }
  </div>
  <ul>
    @for (material of materials; track $index) {
      <li>
        <span class="key" aria-hidden="true" [style.opacity]="1 - $index * 0.6 / materials.length"></span>
        {{ [material] | materials }}
      </li>
    }
  </ul>
}`,
    styles: `
.bar { display: flex; gap: 2px; block-size: 10px; margin-block-end: calc(var(--space) * 2); border-radius: var(--radius); overflow: hidden; }
.bar span { flex-basis: 0; }
.bar span, .key { background: var(--color-primary); }
ul { display: flex; flex-wrap: wrap; gap: var(--space) calc(var(--space) * 4); margin: 0; padding: 0; list-style: none; }
.key { display: inline-block; inline-size: 0.75em; block-size: 0.75em; border-radius: 2px; }`,
  },
  cardLabel: "value() | materials: 'short'",
  filter: {
    doc: 'Beside the search results: what it should have in it.',
    reads: 'chosen',
    template: `
@for (material of attribute().options; track material) {
  <ds-checkbox [checked]="value().includes(material)" (checkedChange)="toggle(material)">{{ material | text }}</ds-checkbox>
}`,
    styles: `
:host { display: grid; justify-items: start; gap: var(--space); }`,
    members: `
  protected toggle(material: string): void {
    const chosen = toggleItem(this.value(), material);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }`,
    tests: [
      [
        'filters by materials',
        `
  const changed = edit($Filter, undefined, { options: ['Cotton', 'Linen', 'Wool'] });

  await userEvent.click(await screen.findByLabelText('Linen'));
  await userEvent.click(screen.getByLabelText('Wool'));

  expect(changed).toHaveBeenLastCalledWith(['Linen', 'Wool']);`,
      ],
    ],
  },
  formInput: {
    template: `
@for (row of rows(); track $index) {
  <div class="row" role="group" [attr.aria-label]="(row.name || 'New material') | text">
    <input dsInput autocomplete="off" [attr.list]="listId" [attr.aria-label]="'Material' | text" [placeholder]="'Such as cotton' | text" [value]="row.name" (valueChange)="change($index, { name: $event })" />
    <input dsInput type="text" inputmode="decimal" autocomplete="off" maxlength="5" [attr.aria-label]="'Percent' | text" [value]="row.share" (valueChange)="change($index, { share: $event })" />
    <span aria-hidden="true">%</span>
    <button dsButton type="button" variant="ghost" [attr.aria-label]="'Remove {name}' | text: { name: row.name }" (click)="remove($index)"><ds-icon name="trash" /></button>
  </div>
}
<button dsButton type="button" variant="secondary" (click)="add()">{{ 'Add a material' | text }}</button>
<p aria-live="polite" [class.wrong]="sum() > 100">
  @if (sum() > 100) {
    {{ 'This is {percent}% too much' | text: { percent: (sum() - 100 | number) } }}
  } @else if (sum() > 0 && sum() < 100) {
    {{ '{percent}% are missing' | text: { percent: (100 - sum() | number) } }}
  }
</p>
<datalist [id]="listId">
  @for (option of attribute().options; track option) {
    <option [value]="option"></option>
  }
</datalist>`,
    styles: `
:host { display: grid; justify-items: start; gap: calc(var(--space) * 2); }
.row { display: grid; grid-template-columns: 1fr 5em auto auto; align-items: center; gap: calc(var(--space) * 2); inline-size: 100%; }
p { margin: 0; color: var(--color-text-muted); }
p.wrong { color: var(--color-danger); }`,
    members: `
  protected readonly listId = inject(UniqueIds).next('field-material-mix');
  /** Also the ones without a name or a share yet. */
  protected readonly rows = linkedSignal<
    readonly Material[] | undefined,
    readonly Row[]
  >({
    source: this.value,
    computation: (value, previous) =>
      previous &&
      JSON.stringify(readRows(previous.value)) === JSON.stringify(value)
        ? previous.value
        : (value ?? []).map(({ name, share }) => ({
            name,
            share: String(share),
          })),
  });
  protected readonly sum = computed(() => sumOf(this.value() ?? []));

  /** Most mixes have two materials, so the next one gets what is missing. */
  protected add(): void {
    const missing = Math.round((100 - this.sum()) * 10) / 10;
    const share = missing > 0 ? String(missing) : '';
    this.set([...this.rows(), { name: '', share }]);
  }

  protected change(index: number, changes: Partial<Row>): void {
    this.set(
      this.rows().map((row, at) =>
        at === index ? { ...row, ...changes } : row,
      ),
    );
  }

  protected remove(index: number): void {
    this.set(this.rows().filter((_, at) => at !== index));
  }

  private set(rows: readonly Row[]): void {
    this.rows.set(rows);
    this.valueChange.emit(readRows(rows));
  }`,
    helpers: `
interface Row {
  readonly name: string;
  readonly share: string;
}

function readRows(rows: readonly Row[]): readonly Material[] | undefined {
  return readMaterialMix(
    rows.map(({ name, share }) => ({
      name,
      share: Number(share.replace(',', '.')),
    })),
  );
}`,
    tests: [
      [
        'gives the next material what is missing',
        `
  const changed = edit($FormInput, [{ name: 'Cotton', share: 80 }]);
  await screen.findByText('20% are missing');

  await userEvent.click(screen.getByRole('button', { name: 'Add a material' }));
  const row = within(await screen.findByRole('group', { name: 'New material' }));
  await userEvent.type(row.getByLabelText('Material'), 'Linen');

  expect(changed).toHaveBeenLastCalledWith([
    { name: 'Cotton', share: 80 },
    { name: 'Linen', share: 20 },
  ]);
  await expect.poll(() => screen.queryByText(/missing/)).toBeNull();`,
      ],
      [
        'says when it adds up to too much',
        `
  edit($FormInput, [
    { name: 'Cotton', share: 80 },
    { name: 'Linen', share: 30.5 },
  ]);

  await screen.findByText('This is 10.5% too much');`,
      ],
    ],
  },
  comparisonCell: 'value() | materials',
  tableCell: {
    template: `<span [title]="value() | materials">{{ value() | materials: 'short' }}</span>`,
    styles: `
:host { white-space: nowrap; }`,
  },
  settings: settings({
    filter: 'list',
    template: `
<ds-form-field [label]="'Materials' | text" [help]="'To filter by, and to suggest to sellers' | text">
  <ds-tag-input [label]="'Materials' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event.length ? $event : undefined })" />
</ds-form-field>`,
    tests: [
      [
        'lets the market name its materials',
        `
  const changed = edit($Settings);

  await userEvent.type(await screen.findByRole('textbox'), 'Cotton,Linen{Enter}');

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    options: ['Cotton', 'Linen'],
  });`,
      ],
    ],
  }),
  shows: [
    [
      [
        { name: 'Polyester', share: 20 },
        { name: 'Cotton', share: 80 },
      ],
      '80% Cotton 20% Polyester',
    ],
    [[{ name: 'Wool', share: 100 }, { share: 10 }, 'Silk'], '100% Wool'],
  ],
  hides: [
    'Cotton',
    [],
    [{ name: 'Cotton', share: '80' }],
    [{ name: 'Cotton', share: 180 }],
    null,
  ],
  short: [
    [
      'CardLabel',
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton',
    ],
    [
      'TableCell',
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton',
    ],
    [
      'ComparisonCell',
      [
        { name: 'Cotton', share: 80 },
        { name: 'Linen', share: 20 },
      ],
      '80% Cotton, 20% Linen',
    ],
  ],
  tests: [],
};

const nutritionTable = {
  type: 'NutritionTable',
  model: `
/** What has to be on food, in the order in which it has to be there. */
export interface NutritionTable {
  /** What the numbers are for, such as "100 g" or "100 ml". */
  readonly per: string;
  /** In kilocalories. */
  readonly energy: number;
  /** In grams, as all others. */
  readonly fat?: number;
  readonly saturates?: number;
  readonly carbohydrates?: number;
  readonly sugars?: number;
  readonly fibre?: number;
  readonly protein?: number;
  readonly salt?: number;
}

export type Nutrient = Exclude<keyof NutritionTable, 'per' | 'energy'>;

/** \`within\` is part of the one before it. */
export const NUTRIENTS: readonly {
  readonly name: Nutrient;
  readonly label: string;
  readonly within?: boolean;
}[] = [
  { name: 'fat', label: 'Fat' },
  { name: 'saturates', label: 'of which saturates', within: true },
  { name: 'carbohydrates', label: 'Carbohydrates' },
  { name: 'sugars', label: 'of which sugars', within: true },
  { name: 'fibre', label: 'Fibre' },
  { name: 'protein', label: 'Protein' },
  { name: 'salt', label: 'Salt' },
];

/** What an adult needs in a day, by EU regulation 1169/2011. */
export const DAILY_NEED: Readonly<
  Partial<Record<Nutrient | 'energy', number>>
> = {
  energy: 2000,
  fat: 70,
  saturates: 20,
  carbohydrates: 260,
  sugars: 90,
  protein: 50,
  salt: 6,
};

export function readNutritionTable(value: unknown): NutritionTable | undefined {
  const parts = partsOf(value);
  const energy = readAmount(parts['energy']);
  if (energy === undefined) return undefined;
  const amounts = NUTRIENTS.flatMap(({ name }) => {
    const amount = readAmount(parts[name]);
    return amount === undefined ? [] : [[name, amount]];
  });
  return {
    per: textIn(parts['per']) ?? '100 g',
    energy,
    ...Object.fromEntries(amounts),
  };
}

function readAmount(value: unknown): number | undefined {
  const amount = finite(value);
  return amount !== undefined && amount >= 0 ? amount : undefined;
}`,
  pipes: {
    energy: {
      doc: 'In both units that have to be there: "1,046 kJ / 250 kcal".',
      from: 'number | undefined',
      takes: "length?: 'short'",
      code: `
    const calories = \`\${this.texts.number(value, { maximumFractionDigits: 0 })}\\u00a0kcal\`;
    if (length) return calories;
    const joules = this.texts.number(value * 4.184, {
      maximumFractionDigits: 0,
    });
    return \`\${joules}\\u00a0kJ / \${calories}\`;`,
    },
    grams: {
      from: 'number | undefined',
      code: `
    const grams = this.texts.number(value, { maximumFractionDigits: 2 });
    return \`\${grams}\\u00a0g\`;`,
    },
    dailyShare: {
      doc: 'How much of what an adult needs in a day it is: "13%".',
      from: 'number | undefined',
      takes: "of: Nutrient | 'energy'",
      code: `
    const need = DAILY_NEED[of];
    return need
      ? this.texts.number(value / need, {
          style: 'percent',
          maximumFractionDigits: 0,
        })
      : '';`,
    },
  },
  display: {
    template: `
@if (value(); as table) {
  <table dsTable compact>
    <caption>{{ 'Nutrition per {amount}' | text: { amount: table.per } }}</caption>
    <thead>
      <tr>
        <th scope="col">{{ 'Nutrient' | text }}</th>
        <th scope="col" data-numeric>{{ 'Amount' | text }}</th>
        <th scope="col" data-numeric><abbr [title]="'Of what an adult needs in a day' | text">{{ 'Daily' | text }}</abbr></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">{{ 'Energy' | text }}</th>
        <td data-numeric>{{ table.energy | energy }}</td>
        <td data-numeric>{{ table.energy | dailyShare: 'energy' }}</td>
      </tr>
      @for (nutrient of nutrients; track nutrient.name) {
        @if (table[nutrient.name] !== undefined) {
          <tr>
            <th scope="row" [class.within]="nutrient.within">{{ nutrient.label | text }}</th>
            <td data-numeric>{{ table[nutrient.name] | grams }}</td>
            <td data-numeric>{{ table[nutrient.name] | dailyShare: nutrient.name }}</td>
          </tr>
        }
      }
    </tbody>
  </table>
}`,
    styles: `
:host { display: block; max-inline-size: 28em; }
caption { padding-block-end: var(--space); font-weight: 600; text-align: start; }
th[scope='row'] { font-weight: inherit; text-align: start; }
th.within { padding-inline-start: calc(var(--space) * 6); color: var(--color-text-muted); }
abbr { text-decoration: none; }`,
    members: `
  protected readonly nutrients = NUTRIENTS;`,
  },
  cardLabel: "value()?.energy | energy: 'short'",
  filter: presenceFilter('Only with nutrition facts'),
  formInput: {
    doc: 'In the sell form, in the order of the label it is copied from.',
    template: `
<ds-form-field [label]="'Values are for' | text">
  <select dsSelect [options]="amounts()" [value]="draft().per ?? ''" (valueChange)="change('per', $event)"></select>
</ds-form-field>
<ds-form-field [label]="'Energy in kcal' | text">
  <input dsInput type="text" inputmode="decimal" autocomplete="off" [required]="attribute().required ?? false" [value]="draft().energy ?? ''" (valueChange)="change('energy', $event)" />
</ds-form-field>
@for (nutrient of nutrients; track nutrient.name) {
  <ds-form-field [label]="'{nutrient} in g' | text: { nutrient: (nutrient.label | text) }">
    <input dsInput type="text" inputmode="decimal" autocomplete="off" [value]="draft()[nutrient.name] ?? ''" (valueChange)="change(nutrient.name, $event)" />
  </ds-form-field>
}`,
    styles: `
:host { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12em), 1fr)); gap: calc(var(--space) * 3); }`,
    members: `
  protected readonly nutrients = NUTRIENTS;
  protected readonly amounts = computed<SelectOption[]>(() =>
    uniqueBy(
      ['100 g', '100 ml', this.draft().per ?? '100 g'].map((amount) => ({
        value: amount,
        label: amount,
      })),
      ({ value }) => value,
    ),
  );
  /** As it was typed, so that "0," can become "0,5". */
  protected readonly draft = linkedSignal<NutritionTable | undefined, Draft>({
    source: this.value,
    computation: (value, previous) =>
      previous &&
      JSON.stringify(readDraftOf(previous.value)) === JSON.stringify(value)
        ? previous.value
        : draftOf(value),
  });

  protected change(part: keyof NutritionTable, text: string): void {
    this.draft.update((draft) => ({ ...draft, [part]: text }));
    this.valueChange.emit(readDraftOf(this.draft()));
  }`,
    helpers: `
type Draft = Partial<Record<keyof NutritionTable, string>>;

function draftOf(value: NutritionTable | undefined): Draft {
  const texts = Object.entries(value ?? {}).map(([name, amount]) => [
    name,
    String(amount),
  ]);
  return { per: '100 g', ...Object.fromEntries(texts) };
}

function readDraftOf({ per, ...amounts }: Draft): NutritionTable | undefined {
  const numbers = Object.entries(amounts)
    .filter(([, text]) => text.trim())
    .map(([name, text]) => [name, Number(text.replace(',', '.'))]);
  return readNutritionTable({ per, ...Object.fromEntries(numbers) });
}`,
    tests: [
      [
        'copies a label, with the decimals people type',
        `
  const changed = edit($FormInput);
  const fat = await screen.findByLabelText<HTMLInputElement>('Fat in g');

  await userEvent.type(fat, '3,5');
  expect(changed).toHaveBeenLastCalledWith(undefined);
  await userEvent.type(screen.getByLabelText('Energy in kcal'), '250');
  await userEvent.selectOptions(screen.getByLabelText('Values are for'), '100 ml');

  expect(changed).toHaveBeenLastCalledWith({
    per: '100 ml',
    energy: 250,
    fat: 3.5,
  });
  expect(fat.value).toBe('3,5');`,
      ],
    ],
  },
  comparisonCell: {
    doc: 'Next to other listings: what most people compare.',
    template: `
@if (value(); as table) {
  <div>{{ table.energy | energy: 'short' }}</div>
  @if (table.sugars !== undefined) {
    <div>{{ 'Sugars' | text }} {{ table.sugars | grams }}</div>
  }
  @if (table.protein !== undefined) {
    <div>{{ 'Protein' | text }} {{ table.protein | grams }}</div>
  }
  <div class="per">{{ 'per {amount}' | text: { amount: table.per } }}</div>
}`,
    styles: `
.per { color: var(--color-text-muted); font-size: 0.875em; }`,
  },
  tableCell: "value()?.energy | energy: 'short'",
  settings: settings({ filter: 'yes-no' }),
  shows: [
    [
      { per: '100 g', energy: 250, fat: 3.5, saturates: 1, salt: 0 },
      'Nutrition per 100 g NutrientAmountDailyEnergy1,046 kJ / 250 kcal13% Fat 3.5 g 5% of which saturates 1 g 5% Salt 0 g 0%',
    ],
  ],
  hides: [{ per: '100 g' }, { energy: '250' }, { energy: -1 }, 250, null, []],
  short: [
    ['CardLabel', { energy: 250 }, '250 kcal'],
    ['TableCell', { energy: 1250 }, '1,250 kcal'],
    [
      'ComparisonCell',
      { energy: 250, protein: 8 },
      '250 kcalProtein 8 gper 100 g',
    ],
  ],
  tests: [
    [
      'is a table people can go through row by row',
      `
  show($Display, { energy: 250, sugars: 30 });

  const row = await screen.findByRole('row', { name: /sugars/ });
  expect(within(row).getByRole('rowheader').textContent.trim()).toBe('of which sugars');
  expect(within(row).getAllByRole('cell').map((cell) => cell.textContent.trim())).toEqual([
    '30\\u00a0g',
    '33%',
  ]);`,
    ],
  ],
};

const coordinates = {
  type: 'Coordinates',
  model: `
/** In degrees, south and west are negative. */
export function readCoordinates(value: unknown): Coordinates | undefined {
  const { latitude, longitude } = partsOf(value);
  const north = finite(latitude);
  const east = finite(longitude);
  return north !== undefined &&
    east !== undefined &&
    Math.abs(north) <= 90 &&
    Math.abs(east) <= 180
    ? { latitude: north, longitude: east }
    : undefined;
}

/**
 * What maps let people copy: "48.2082, 16.3738", "48.2082° N, 16.3738° E" or
 * "48°12'30"N 16°22'26"E".
 */
export function parseCoordinates(text: string): Coordinates | undefined {
  const plain = /^\\s*(-?\\d+(?:\\.\\d+)?)\\s*[,;\\s]\\s*(-?\\d+(?:\\.\\d+)?)\\s*$/.exec(text);
  if (plain) {
    return readCoordinates({
      latitude: Number(plain[1]),
      longitude: Number(plain[2]),
    });
  }
  const angles = Array.from(
    text.matchAll(
      /(\\d+(?:\\.\\d+)?)\\s*°\\s*(?:(\\d+(?:\\.\\d+)?)\\s*['′]\\s*)?(?:(\\d+(?:\\.\\d+)?)\\s*["″]\\s*)?([NSEW])/gi,
    ),
    ([, degrees, minutes = '0', seconds = '0', side]) => ({
      side: side.toUpperCase(),
      angle:
        (Number(degrees) + Number(minutes) / 60 + Number(seconds) / 3600) *
        (/[SW]/i.test(side) ? -1 : 1),
    }),
  );
  const angle = (sides: string) =>
    angles.find(({ side }) => sides.includes(side))?.angle;
  return readCoordinates({ latitude: angle('NS'), longitude: angle('EW') });
}

/** Opens a map anybody can use, with a pin at the place. */
export function mapLinkOf({ latitude, longitude }: Coordinates): string {
  const place = buildQuery({ mlat: latitude, mlon: longitude });
  return \`https://www.openstreetmap.org/?\${place}#map=15/\${latitude}/\${longitude}\`;
}`,
  pipes: {
    coordinates: {
      doc: '"48.2082° N, 16.3738° E". Four decimals are about ten meters.',
      code: `
    const { latitude, longitude } = value;
    const write = (angle: number, positive: string, negative: string) => {
      const degrees = this.texts.number(Math.abs(angle), {
        maximumFractionDigits: 4,
      });
      return \`\${degrees}°\\u00a0\${angle < 0 ? negative : positive}\`;
    };
    return \`\${write(latitude, 'N', 'S')}, \${write(longitude, 'E', 'W')}\`;`,
    },
  },
  display: {
    template: `
@if (value(); as place) {
  <span class="place">{{ place | coordinates }}</span>
  <a dsLink look="standalone" [href]="map()" [newTabLabel]="'opens in a new tab' | text">{{ 'Show on a map' | text }}</a>
}`,
    styles: `
:host { display: flex; flex-wrap: wrap; gap: var(--space) calc(var(--space) * 3); }
.place { font-variant-numeric: tabular-nums; }`,
    members: `
  protected readonly map = computed(() => {
    const place = this.value();
    return place && mapLinkOf(place);
  });`,
  },
  cardLabel: {
    doc: 'On a card. Numbers say nothing there, but that it can be found on a map does.',
    template: `
@if (value(); as place) {
  <span [title]="place | coordinates"><ds-icon name="map-pin" /> {{ 'On the map' | text }}</span>
}`,
  },
  filter: presenceFilter('Only with a place on the map'),
  formInput: typedInput({
    type: 'Coordinates',
    attributes:
      'type="text" autocomplete="off" spellcheck="false" placeholder="48.2082, 16.3738"',
    read: 'parseCoordinates(text)',
    write: '`${value.latitude}, ${value.longitude}`',
    same: 'JSON.stringify(parseCoordinates(previous.value)) === JSON.stringify(value)',
    problem: 'Copy the numbers from a map, such as 48.2082, 16.3738',
    before: `
<button dsButton type="button" variant="ghost" [disabled]="isLooking()" (click)="useHere()"><ds-icon name="map-pin" /> {{ 'Use where I am' | text }}</button>`,
    after: `
@if (isLost()) {
  <p role="alert">{{ 'Your device does not say where you are' | text }}</p>
}`,
    members: `
  protected readonly isLooking = signal(false);
  protected readonly isLost = signal(false);

  protected useHere(): void {
    this.isLooking.set(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        this.isLooking.set(false);
        this.isLost.set(false);
        // Four decimals are about ten meters, and more is nobody's business.
        this.type(
          \`\${coords.latitude.toFixed(4)}, \${coords.longitude.toFixed(4)}\`,
        );
      },
      () => {
        this.isLooking.set(false);
        this.isLost.set(true);
      },
    );
  }`,
    tests: [
      [
        'takes what people copy from a map',
        `
  const changed = edit($FormInput);
  const field = await screen.findByRole<HTMLInputElement>('textbox');

  await userEvent.click(field);
  await userEvent.paste('48.2082° N, 16.3738° E');

  expect(changed).toHaveBeenLastCalledWith({
    latitude: 48.2082,
    longitude: 16.3738,
  });
  expect(field.value).toBe('48.2082° N, 16.3738° E');`,
      ],
      [
        'finds out where somebody is',
        `
  vi.stubGlobal('navigator', {
    ...navigator,
    geolocation: {
      getCurrentPosition: (found: (position: unknown) => void) =>
        found({ coords: { latitude: 48.20821234, longitude: -16.3738 } }),
    },
  });
  const changed = edit($FormInput);

  fireEvent.click(await screen.findByRole('button', { name: 'Use where I am' }));

  expect(changed).toHaveBeenLastCalledWith({
    latitude: 48.2082,
    longitude: -16.3738,
  });
  vi.unstubAllGlobals();`,
      ],
    ],
  }),
  comparisonCell: 'value() | coordinates',
  tableCell: {
    template: '{{ value() | coordinates }}',
    styles: `
:host { white-space: nowrap; font-variant-numeric: tabular-nums; }`,
  },
  settings: settings({ filter: 'yes-no' }),
  shows: [
    [
      { latitude: 48.20821, longitude: 16.3738 },
      '48.2082° N, 16.3738° EShow on a map',
    ],
    [{ latitude: -33.8568, longitude: -70 }, '33.8568° S, 70° WShow on a map'],
  ],
  hides: [
    { latitude: 91, longitude: 0 },
    { latitude: '48', longitude: '16' },
    { latitude: 48 },
    [48, 16],
    null,
  ],
  short: [
    ['CardLabel', { latitude: 48.2082, longitude: 16.3738 }, 'On the map'],
    ['TableCell', { latitude: 0, longitude: 0 }, '0° N, 0° E'],
    [
      'ComparisonCell',
      { latitude: 48.2082, longitude: 16.3738 },
      '48.2082° N, 16.3738° E',
    ],
  ],
  tests: [
    [
      'reads degrees with minutes and seconds',
      `
  expect(parseCoordinates('33°30\\'0"S 70°15\\'0"W')).toEqual({
    latitude: -33.5,
    longitude: -70.25,
  });
  expect(parseCoordinates('48.2 N')).toBeUndefined();
  expect(parseCoordinates('91, 16')).toBeUndefined();`,
    ],
  ],
};

export const structured = {
  dimensions,
  'material mix': materialMix,
  'nutrition table': nutritionTable,
  coordinates,
};
