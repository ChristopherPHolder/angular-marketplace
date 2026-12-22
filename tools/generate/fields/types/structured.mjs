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

const composition = {
  type: 'readonly Share[]',
  model: `
/** One of the things something is made of, such as a fabric or a grape. */
export interface Share {
  readonly name: string;
  /** In percent of the whole. */
  readonly share: number;
}

/** The largest share first, as on the label in a shirt. */
export function readComposition(
  value: unknown,
): readonly Share[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const parts = value.flatMap((one): Share[] => {
    const { name, share } = partsOf(one);
    const known = textIn(name);
    const part = finite(share);
    return known && part !== undefined && part > 0 && part <= 100
      ? [{ name: known, share: part }]
      : [];
  });
  return parts.length
    ? parts.sort((one, other) => other.share - one.share)
    : undefined;
}

/** Without the noise of adding up 33.3 three times. */
export function sumOf(parts: readonly Share[]): number {
  const sum = parts.reduce((all, { share }) => all + share, 0);
  return Math.round(sum * 10) / 10;
}`,
  pipes: {
    shares: {
      doc: '"80% Cotton, 20% Polyester". Only the first one when it has to be short.',
      takes: "length?: 'short'",
      code: `
    const parts = length ? value.slice(0, 1) : value;
    return parts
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
@if (value(); as parts) {
  <div class="bar" aria-hidden="true">
    @for (one of parts; track $index) {
      <span [style.flex-grow]="one.share" [style.opacity]="1 - $index * 0.6 / parts.length"></span>
    }
  </div>
  <ul>
    @for (one of parts; track $index) {
      <li>
        <span class="key" aria-hidden="true" [style.opacity]="1 - $index * 0.6 / parts.length"></span>
        {{ [one] | shares }}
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
  cardLabel: "value() | shares: 'short'",
  filter: {
    doc: 'Beside the search results: what it should have in it.',
    reads: 'chosen',
    template: `
@for (one of attribute().options; track one) {
  <ds-checkbox [checked]="value().includes(one)" (checkedChange)="toggle(one)">{{ one | text }}</ds-checkbox>
}`,
    styles: `
:host { display: grid; justify-items: start; gap: var(--space); }`,
    members: `
  protected toggle(one: string): void {
    const chosen = toggleItem(this.value(), one);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }`,
    tests: [
      [
        'filters by what is in it',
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
  <div class="row" role="group" [attr.aria-label]="(row.name || 'Something new') | text">
    <input dsInput autocomplete="off" [attr.list]="listId" [attr.aria-label]="'What it is' | text" [placeholder]="'Such as cotton' | text" [value]="row.name" (valueChange)="change($index, { name: $event })" />
    <input dsInput type="text" inputmode="decimal" autocomplete="off" maxlength="5" [attr.aria-label]="'Percent' | text" [value]="row.share" (valueChange)="change($index, { share: $event })" />
    <span aria-hidden="true">%</span>
    <button dsButton type="button" variant="ghost" [attr.aria-label]="'Remove {name}' | text: { name: row.name }" (click)="remove($index)"><ds-icon name="trash" /></button>
  </div>
}
<button dsButton type="button" variant="secondary" (click)="add()">{{ 'Add one' | text }}</button>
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
  protected readonly listId = inject(UniqueIds).next('field-composition');
  /** Also the ones without a name or a share yet. */
  protected readonly rows = linkedSignal<
    readonly Share[] | undefined,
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

  /** Most mixes have two parts, so the next one gets what is missing. */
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

function readRows(rows: readonly Row[]): readonly Share[] | undefined {
  return readComposition(
    rows.map(({ name, share }) => ({
      name,
      share: Number(share.replace(',', '.')),
    })),
  );
}`,
    tests: [
      [
        'gives the next one what is missing',
        `
  const changed = edit($FormInput, [{ name: 'Cotton', share: 80 }]);
  await screen.findByText('20% are missing');

  await userEvent.click(screen.getByRole('button', { name: 'Add one' }));
  const row = within(await screen.findByRole('group', { name: 'Something new' }));
  await userEvent.type(row.getByLabelText('What it is'), 'Linen');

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
  comparisonCell: 'value() | shares',
  tableCell: {
    template: `<span [title]="value() | shares">{{ value() | shares: 'short' }}</span>`,
    styles: `
:host { white-space: nowrap; }`,
  },
  settings: settings({
    filter: 'list',
    template: `
<ds-form-field [label]="'What it can be made of' | text" [help]="'To filter by, and to suggest to sellers' | text">
  <ds-tag-input [label]="'What it can be made of' | text" [removeLabel]="'Remove' | text" [value]="settings().options ?? []" (valueChange)="change({ options: $event.length ? $event : undefined })" />
</ds-form-field>`,
    tests: [
      [
        'lets the market say what things are made of',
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

const COLUMNS = {
  settings: {
    columns: [
      { label: 'Day', type: 'date' },
      { label: 'Work', type: 'text' },
      { label: 'Read off', type: 'number', unit: 'km' },
      { label: 'Invoice', type: 'yes-no' },
    ],
  },
};
const tableColumns = `
  protected readonly columns = computed(() => columnsOf(this.attribute()));`;

const table = {
  type: 'readonly string[]',
  attribute: COLUMNS,
  model: `
/** One text per line: \`2024-03-01 | New brakes | 84000\`. */
export function readTable(value: unknown): readonly string[] | undefined {
  const rows = rowsIn(value).map(rowOf).filter(Boolean);
  return Array.isArray(value) && rows.length ? rows : undefined;
}

/** What the lines say, without the columns in which none of them says anything. */
export function tableIn(
  rows: readonly string[],
  columns: readonly RowColumn[],
): { columns: readonly RowColumn[]; lines: readonly (readonly string[])[] } {
  const lines = rowsIn(rows);
  const filled = columns.filter((_, index) => lines.some((line) => line[index]));
  return {
    columns: filled,
    lines: lines.map((line) =>
      filled.map((column) => line[columns.indexOf(column)] ?? ''),
    ),
  };
}

/** The way the market writes it, by what the column is for. */
export function writeCell(
  value: string,
  { type, unit, options }: RowColumn,
  texts: Texts,
): string {
    if (options) {
      const known = options.find((option) => option.value === value);
      return texts.text(known?.label ?? value);
    }
    if (type === 'number' && value && Number.isFinite(Number(value))) {
    if (unit === '%') {
      return texts.number(Number(value) / 100, {
        style: 'percent',
        maximumFractionDigits: 1,
      });
    }
      const number = texts.number(Number(value), {
        maximumFractionDigits: 2,
      });
      return unit ? \`\${number}\\u00a0\${texts.text(unit)}\` : number;
    }
    if (type === 'date' && /^\\d{4}-\\d{2}-\\d{2}$/.test(value)) {
      return texts.date(value);
    }
    if (type === 'yes-no' && value) {
      return texts.text(value === 'yes' ? 'Yes' : 'No');
    }
  return value;
}`,
  pipes: {
    cell: {
      doc: '"Mar 1, 2024", "84,000 km" or "Yes", by what the column is for.',
      from: 'string | undefined',
      takes: 'column: RowColumn',
      code: `
    return writeCell(value, column, this.texts);`,
    },
    line: {
      doc: 'A whole line, for places that are too small for a table: "Mar 1, 2024, New brakes, 84,000 km".',
      from: 'string | undefined',
      takes: 'columns: readonly RowColumn[]',
      code: `
    const cells = rowsIn(value)[0] ?? [];
    return columns
      .map((column, index) => writeCell(cells[index] ?? '', column, this.texts))
      .filter(Boolean)
      .join(', ');`,
    },
  },
  display: {
    template: `
@if (value()) {
  <ds-table-container [label]="attribute().label | text">
    <table dsTable compact>
      <caption class="visually-hidden">{{ attribute().label | text }}</caption>
      <thead>
        <tr>
          @for (column of table().columns; track column.name) {
            <th scope="col" [attr.data-numeric]="column.type === 'number' ? '' : null">{{ column.label | text }}</th>
          }
        </tr>
      </thead>
      <tbody>
        @for (line of table().lines; track $index) {
          <tr>
            @for (column of table().columns; track column.name) {
              @let text = line[$index] | cell: column;
              @if ($first) {
                <th scope="row">{{ text }}</th>
              } @else {
                <td [attr.data-numeric]="column.type === 'number' ? '' : null">{{ text }}</td>
              }
            }
          </tr>
        }
      </tbody>
    </table>
  </ds-table-container>
}`,
    styles: `
:host { display: block; min-inline-size: 0; }
table { inline-size: auto; max-inline-size: none; font-variant-numeric: tabular-nums; }
th[scope='row'] { font-weight: inherit; text-align: start; }
.visually-hidden { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }`,
    members: `
  protected readonly table = computed(() =>
    tableIn(this.value() ?? [], columnsOf(this.attribute())),
  );`,
  },
  cardLabel: {
    doc: 'On a card, which only has room for how many lines there are: "Service book (3)".',
    template: `
@if (value(); as rows) {
  <!-- The card reads the name out already. -->
  <span aria-hidden="true">{{ attribute().label | text }}</span> ({{ rows.length | number }})
}`,
  },
  filter: {
    ...presenceFilter('Only with Table'),
    template: `
<ds-switch [checked]="value()" (checkedChange)="valueChange.emit($event || undefined)">
  {{ 'Only with {name}' | text: { name: (attribute().label | text) } }}
</ds-switch>`,
  },
  formInput: {
    doc: 'In the sell form: one line after the other, with a question for every column.',
    template: `
<core-rows-control [columns]="columns()" [most]="most()" [value]="value() ?? []" (valueChange)="valueChange.emit(read($event))" />`,
    members: `${tableColumns}
  protected readonly most = computed(() => mostLinesOf(this.attribute()));
  protected readonly read = readTable;`,
    tests: [
      [
        'takes one line after the other',
        `
  const changed = edit($FormInput, ['2024-03-01 | New brakes | 84000 | yes']);

  await userEvent.click(await screen.findByRole('button', { name: 'Add a line' }));
  const line = within(await screen.findByRole('group', { name: 'New line' }));
  await userEvent.type(line.getByLabelText('Work'), 'Oil');

  expect(changed).toHaveBeenLastCalledWith([
    '2024-03-01 | New brakes | 84000 | yes',
    '| Oil |  |',
  ]);`,
      ],
    ],
  },
  comparisonCell: {
    template: `
<ul>
  @for (row of value(); track $index) {
    <li>{{ row | line: columns() }}</li>
  }
</ul>`,
    styles: `
ul { display: grid; gap: var(--space); margin: 0; padding: 0; list-style: none; }`,
    members: tableColumns,
  },
  tableCell: {
    doc: 'In a table, one line high: the first line, and how many more there are.',
    template: `
@if (value(); as rows) {
  {{ rows[0] | line: columns() }}
  @if (rows.length > 1) {
    +{{ rows.length - 1 | number }}
  }
}`,
    styles: `
:host { white-space: nowrap; }`,
    members: tableColumns,
  },
  settings: settings({
    filter: 'yes-no',
    template: `
<div role="group" [attr.aria-label]="'Columns' | text">
  <core-rows-control [columns]="asked()" [value]="written()" (valueChange)="write($event)" />
</div>`,
    members: `
  /** What there is to say about a column, which makes a small table itself. */
  protected readonly asked = computed<readonly RowColumn[]>(() => [
    { name: 'label', label: 'Name', type: 'text', required: true },
    {
      name: 'type',
      label: 'What goes in it',
      type: 'text',
      options: [
        { value: 'text', label: 'A few words' },
        { value: 'number', label: 'Any number' },
        { value: 'date', label: 'A day' },
        { value: 'yes-no', label: 'Yes or no' },
      ],
    },
    { name: 'unit', label: 'Unit', type: 'text' },
    { name: 'options', label: 'Choices, with commas between', type: 'text' },
    { name: 'required', label: 'Required', type: 'yes-no' },
  ]);
  /** Stays as it was typed for as long as it means the same. */
  protected readonly written = linkedSignal<
    readonly RowColumn[],
    readonly string[]
  >({
    source: () => columnsOf(this.settings()),
    computation: (columns, previous) =>
      previous && isSame(columnsIn(previous.value), columns)
        ? previous.value
        : columns.map(rowOfColumn),
  });

  protected write(rows: readonly string[]): void {
    this.written.set(rows);
    this.setOwn({ columns: columnsIn(rows) });
  }
`,
    helpers: `
function rowOfColumn({ label, type, unit, options, required }: RowColumn) {
  const choices = options?.map(({ value }) => value).join(', ');
  return rowOf([label, type, unit ?? '', choices ?? '', required ? 'yes' : '']);
}

function columnsIn(rows: readonly string[]): readonly RowColumn[] {
  const columns = rowsIn(rows).map(([label, type, unit, options, required]) => ({
    label,
    type,
    unit,
    options: (options ?? '').split(',').filter((option) => option.trim()),
    required: required === 'yes',
  }));
  return columnsOf({ label: '', settings: { columns } });
}

const isSame = (one: unknown, other: unknown) =>
  JSON.stringify(one) === JSON.stringify(other);`,
    tests: [
      [
        'lets the market write the columns',
        `
  const changed = edit($Settings, undefined, {
    settings: { columns: [{ label: 'Day', type: 'date' }] },
  });

  await userEvent.click(await screen.findByRole('button', { name: 'Add a line' }));
  const line = within(await screen.findByRole('group', { name: 'New line' }));
  await userEvent.type(line.getByLabelText('Name'), 'Read off');
  const second = within(await screen.findByRole('group', { name: 'Line 2' }));
  await userEvent.selectOptions(second.getByLabelText('What goes in it'), 'number');
  await userEvent.type(second.getByLabelText('Unit'), 'km');

  expect(changed).toHaveBeenLastCalledWith({
    ...attribute,
    settings: {
      columns: [
        { name: 'day', label: 'Day', type: 'date' },
        { name: 'read-off', label: 'Read off', type: 'number', unit: 'km' },
      ],
    },
  });`,
      ],
    ],
  }),
  shows: [
    [
      [
        '2024-03-01 | New brakes | 84000 | yes',
        '2023-02-11 | Oil | 71000 | no',
      ],
      'Table Day Work Read off Invoice Mar 1, 2024 New brakes 84,000 km Yes Feb 11, 2023 Oil 71,000 km No',
    ],
    [['2024-03-01 | New brakes'], 'Table Day Work Mar 1, 2024 New brakes'],
    [
      ['fat | 3.5 | 5'],
      'Table Fact Per 100 g Of a day Fat 3.5 g 5%',
      {
        settings: {
          columns: [
            { label: 'Fact', options: [{ value: 'fat', label: 'Fat' }] },
            { label: 'Per 100 g', type: 'number', unit: 'g' },
            { label: 'Of a day', type: 'number', unit: '%' },
          ],
        },
      },
    ],
    [['Oak'], 'Table Table Oak', { settings: {} }],
  ],
  hides: ['New brakes', [], [' | | '], [{ work: 'Oil' }], 12, null],
  short: [
    ['CardLabel', ['2024-03-01 | Oil', '2023-02-11 | Oil'], 'Table (2)'],
    ['TableCell', ['2024-03-01 | Oil'], 'Mar 1, 2024, Oil'],
    ['TableCell', ['2024-03-01 | Oil', '| Brakes'], 'Mar 1, 2024, Oil +1'],
    [
      'ComparisonCell',
      ['2024-03-01 | Oil | 84000'],
      'Mar 1, 2024, Oil, 84,000 km',
    ],
  ],
  tests: [
    [
      'is a table people can go through row by row',
      `
  show($Display, ['2024-03-01 | New brakes | 84000']);

  const row = await screen.findByRole('row', { name: /brakes/ });
  expect(within(row).getByRole('rowheader').textContent.trim()).toBe('Mar 1, 2024');
  expect(within(row).getAllByRole('cell').map((cell) => cell.textContent.trim())).toEqual([
    'New brakes',
    '84,000\\u00a0km',
  ]);`,
    ],
  ],
};

export const structured = {
  dimensions,
  composition,
  table,
};
