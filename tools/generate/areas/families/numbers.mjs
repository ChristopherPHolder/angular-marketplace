/** Numbers people understand at a glance: scales, scores, goals, rankings, charts and figures. */
import { plain } from '../code.mjs';
import { REPORTS, SPLITS } from '../topics.mjs';
import { choice, items, number, quote } from '../options.mjs';
import { BOX, MUTED, PLAIN_LIST, boxes, dress, family } from './dress.mjs';
import { injectStore, seedOf } from './about.mjs';
import { attributesOf, rowsFrom } from './rows.mjs';
import { shown, valueAttributes, valueFrom } from './values.mjs';

const cells = (row) => row.split('|').map((cell) => cell.trim());

/**
 * Where a value stands among a few levels.
 *
 * @param say.levels `Name | what it means | from`, the lowest first. Without
 *   `from` the value is the name of a level.
 * @param say.unit of the number, or `money`
 * @param say.highIs good, bad or neither
 */
export const scale = family((at, say) => {
  const isNumber = cells(say.levels[0]).length > 2;
  const feed = valueFrom(at, say, 'value', isNumber ? 'number' : 'text');
  const { highIs = 'good' } = say;
  const type = `${at.name}Standing`;
  const example = say.expected ?? (isNumber ? say.example : undefined);
  const names = say.levels.map((level) => cells(level)[0]);
  const expected = isNumber
    ? (say.levels
        .map(cells)
        .filter(([, , from]) => example >= Number(from))
        .at(-1)?.[0] ?? names[0])
    : (say.expected ?? say.example);
  const value = isNumber
    ? `{{ ${shown('standing().value', say.unit)} }}`
    : '{{ standing().name | text }}';
  const word = '{{ standing().name | text }}';
  return dress(at, say, feed, {
    headless: ['badge'],
    skeleton: 'bar',
    options: [
      items(
        'levels',
        'Levels, the lowest first',
        `${at.name}Level`,
        isNumber
          ? { name: 'text', text: 'text', from: 'number' }
          : { name: 'text', text: 'text' },
        say.levels.map((level) =>
          cells(level).map((cell, index) =>
            index === 2 ? Number(cell) : cell,
          ),
        ),
        { about: 'One level, and what it means.' },
      ),
    ],
    parts: [
      plain(
        type,
        `/** Where this one stands. */
export interface ${type} {
  /** Counted from 0. */
  readonly level: number;
  readonly name: string;
  readonly text: string;${isNumber ? '\n  readonly value: number;' : ''}
  readonly tone: 'neutral' | 'success' | 'warning' | 'danger';
}`,
        { isPrivate: true },
      ),
      ...(feed.parts ?? []),
    ],
    inputs: [
      { name: 'standing', type, value: 'at' },
      {
        name: 'levels',
        type: `readonly ${at.name}Level[]`,
        value: 'options.levels',
      },
    ],
    before: [
      say.before,
      highIs !== 'neither' &&
        `const TONES = [${highIs === 'good' ? "'danger', 'warning', 'success'" : "'success', 'warning', 'danger'"}] as const;`,
    ]
      .filter(Boolean)
      .join('\n\n'),
    members: `  protected readonly standing = computed((): ${type} | undefined => {
    const { levels } = this.options;
    const value = this.value();
    if (value === undefined) return undefined;
    const level = ${isNumber ? 'Math.max(0, levels.findLastIndex(({ from }) => value >= from))' : 'levels.findIndex(({ name }) => name === value)'};
    ${isNumber ? '' : 'if (level < 0) return undefined;\n    '}const { name, text } = levels[level];
    return { level, name, text, ${isNumber ? 'value, ' : ''}tone: ${
      highIs === 'neither'
        ? "'neutral'"
        : 'TONES[Math.floor((level / levels.length) * TONES.length)]'
    } };
  });`,
    wrapDesigns: (inside) => `@if (standing(); as at) {
  ${inside}
}`,
    isEmpty: '!standing()',
    designs: {
      full: {
        doc: 'The whole scale, with this one marked on it.',
        template: `<p class="value">${value}</p>
<ol>
  @for (level of levels(); track level.name) {
    <li [class.here]="$index === standing().level" [attr.aria-current]="$index === standing().level || null">
      {{ level.name | text }}
    </li>
  }
</ol>
<p class="text">{{ standing().text | text }}</p>`,
        styles: `ol { display: grid; grid-auto-columns: minmax(0, 1fr); grid-auto-flow: column; gap: 2px; margin: calc(var(--space) * 3) 0; padding: 0; list-style: none; }
li { overflow: hidden; padding: calc(var(--space) * 2) var(--space); background: var(--color-border); font-size: 0.8125rem; text-align: center; text-overflow: ellipsis; }
li:first-child { border-start-start-radius: 99px; border-end-start-radius: 99px; }
li:last-child { border-start-end-radius: 99px; border-end-end-radius: 99px; }
.here { background: var(--color-primary); color: var(--color-on-primary); font-weight: 600; }
.value { margin: 0; font: 600 1.75rem / 1.2 var(--font-heading); }
.text { margin: 0; max-inline-size: 60ch; ${MUTED} }`,
      },
      compact: {
        doc: 'The level in a word, with a small bar beside it.',
        template: `<div class="line">
  <strong>${word}</strong>
  <ds-meter [hideText]="true" [label]="options().title | text" [value]="standing().level + 1" [max]="levels().length" [parts]="levels().length" [valueText]="standing().name | text" />${isNumber ? `\n  <span>${value}</span>` : ''}
</div>`,
        styles: `.line { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 3); }
ds-meter { flex: 1 1 6rem; max-inline-size: 14rem; }
span { ${MUTED} }`,
      },
      steps: {
        doc: 'Steps that rise, filled up to where this one is.',
        template: `<div class="stairs" role="img" [attr.aria-label]="standing().name | text">
  @for (level of levels(); track level.name) {
    <span [class.reached]="$index <= standing().level" [style.block-size.%]="(($index + 1) / levels().length) * 100"></span>
  }
</div>
<p><strong>${word}</strong> {{ standing().text | text }}</p>`,
        styles: `.stairs { display: flex; align-items: end; gap: calc(var(--space) * 1); block-size: 5rem; max-inline-size: 18rem; }
.stairs span { flex: 1; border-radius: calc(var(--radius) / 2) calc(var(--radius) / 2) 0 0; background: var(--color-border); }
.reached { background: var(--color-primary); }
p { margin: calc(var(--space) * 3) 0 0; }`,
      },
      dial: {
        doc: 'A needle on a half circle, as in a car.',
        template: `<core-gauge [label]="options().title | text" [height]="180" [value]="${isNumber ? 'standing().value' : 'standing().level + 1'}" [max]="${isNumber ? 'highest()' : 'levels().length'}" />
<p><strong>${word}</strong><span>{{ standing().text | text }}</span></p>`,
        styles: `:host { display: block; max-inline-size: 24rem; margin-inline: auto; text-align: center; }
p { display: grid; margin: 0; }
strong { font: 600 1.25rem var(--font-heading); }
span { ${MUTED} }`,
        members: isNumber
          ? `  /** Numbers may go beyond where the last level starts. */
  protected readonly highest = computed(() => Math.max(this.standing().value, (this.levels().at(-1)?.from ?? 0) * ${say.beyond ?? 1.25}));`
          : '',
      },
      badge: {
        doc: 'Only the level, to put beside a title.',
        template: `<ds-badge size="medium" [tone]="standing().tone" [dsTooltip]="standing().text | text" tabindex="0">
  ${word}${isNumber ? ` · ${value}` : ''}
</ds-badge>`,
      },
    },
    proof: `/${expected}/`,
    tests: [
      `  it('marks where this one stands', async () => {
    mount${at.name}();
    const here = await screen.findByText(${quote(expected)}, { selector: 'li' });

    expect(here.getAttribute('aria-current')).toBe('true');
  });`,
    ],
  });
}, valueAttributes);

/** `[{ label, value }]` from rows with a name and a number. */
const slicesOf = (feed, name, value) =>
  `${feed.value}.map((row) => ({ label: row.${name}, value: row.${value} }))`;

/** How a chart writes its numbers. */
const formatOf = (unit) =>
  unit === 'money'
    ? "{ style: 'currency', currency: currency(), maximumFractionDigits: 0 }"
    : unit === '%'
      ? "{ style: 'unit', unit: 'percent' }"
      : '{ maximumFractionDigits: 1 }';

/** What numbers are drawn from: rows with a label and a number, a report, or code of one's own. */
function pointsFrom(at, say) {
  if (say.report) return reportPoints(at, say);
  if (say.parts) return partPoints(at, say);
  const feed = rowsFrom(
    at,
    {
      columns: `label:${say.axis ?? 'When'}|value:${say.measure}:number`,
      rowsLabel: 'Points',
      ...say,
    },
    'rows',
    'Point',
  );
  return {
    ...feed,
    inputs: [],
    points: slicesOf(feed, 'label', 'value'),
    amount: (value) => `{{ ${shown(value, say.unit)} }}`,
    format: formatOf(say.unit),
    label: `'${say.measure}'`,
  };
}

const PERIOD = choice('period', 'Which days', 'last-30-days', [
  'last-7-days',
  'last-30-days',
  'last-90-days',
]);
const RANGE = 'rangeOf(this.options.period, toDay(new Date()))';
const failing = (
  at,
) => `  it('can be tried again when the numbers don’t come', async () => {
    const api = mount${at.name}();
    api.fail('GET', path, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(path, answer);
    await userEvent.click(again);

    await expect.poll(() => screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });`;
/** How a test answers for a report. */
const answering = (at, path, answer) => ({
  seed: seedOf(at, '{}'),
  fixtures: `const path = '${path}';
const answer = ${answer};`,
  providers: ['provideApiClientFake()'],
  arrange: `const api = TestBed.inject(ApiClientFake);
    api.onGet(path, answer);`,
  returns: 'api',
});
const reading = (at) => `${injectStore(at)}
  private readonly market = inject(MarketStore);`;
const REPORT_TESTING = (at) => [
  `${at.domain}/testing`,
  'core/reporting/testing',
];
const formatMember = (unit) =>
  `  protected readonly format = computed(() => metricFormat(${unit}, this.market.configuration().currency));`;
const FORMAT_INPUT = {
  name: 'format',
  type: 'Intl.NumberFormatOptions',
  value: 'format()',
};

/** A number of the domain, day by day. The studio says which one, and how many days. */
function reportPoints(at, say) {
  const metrics = REPORTS[at.domain];
  const constant = `${at.domain.split('/')[1].replaceAll('-', '_').toUpperCase()}_METRICS`;
  const [, name] = metrics.find(([one]) => one === say.report);
  return {
    base: {
      injects: `${reading(at)}
  private readonly texts = inject(Texts);`,
      resources: [
        {
          name: 'report',
          call: `this.store.report(this.options.metric, () => ${RANGE})`,
          failed: 'We couldn’t count this',
        },
      ],
      testing: REPORT_TESTING(at),
      mount: answering(
        at,
        `reports/${say.report}`,
        `createMetricReport({ metric: '${say.report}', range: { from: '2026-03-01', to: '2026-03-04' }, days: [20, 42, null, 22], value: 84 })`,
      ),
    },
    options: [
      choice(
        'metric',
        'Which number',
        say.report,
        metrics.map(([one]) => one),
      ),
      PERIOD,
    ],
    inputs: [
      FORMAT_INPUT,
      { name: 'measure', type: 'string', value: 'metric.label' },
    ],
    members: `  protected readonly metric = ${constant}.find(({ name }) => name === this.options.metric) ?? ${constant}[0];
${formatMember('this.metric.unit')}`,
    points: `{
    if (!this.report.hasValue()) return [];
    const { range, days } = this.report.value();
    // Days nobody counted are left out, not shown as nothing.
    return daysIn(range).flatMap((day, index) => {
      const value = days[index];
      return value === null ? [] : [{ label: this.texts.date(new Date(day)), value }];
    });
  }`,
    amount: (value) => `{{ ${value} | number: format() }}`,
    format: 'format()',
    label: 'measure()',
    axis: 'Day',
    tests: [
      `  it('says which day was the best', async () => {
    mount${at.name}({ design: 'figures' });
    const highest = await screen.findByText('Highest');

    expect(highest.parentElement?.textContent).toContain('42');
    expect(highest.parentElement?.textContent).toContain('2 Mar');
  });`,
      `  it('leaves out a day nobody counted', async () => {
    mount${at.name}({ design: 'table' });

    await screen.findByRole('columnheader', { name: '${name}' });
    // One more for the head of the table.
    expect(screen.getAllByRole('row')).toHaveLength(4);
  });`,
      failing(at),
    ],
  };
}

/** What the first number of the domain is made of, such as the terms people search for. */
function partPoints(at, say) {
  const [[metric, , unit = 'number']] = REPORTS[at.domain];
  const {
    call = 'parts',
    metric: counted = metric,
    by = SPLITS[at.domain],
  } = say.parts;
  return {
    base: {
      injects: reading(at),
      resources: [
        {
          name: 'parts',
          call: `this.store.${call}(() => ${RANGE})`,
          failed: 'We couldn’t count this',
          isEmpty: '!entries().length',
          empty: say.empty,
        },
      ],
      testing: [`${at.domain}/testing`],
      mount: answering(
        at,
        `reports/${counted}/by/${by}`,
        `[
  { label: 'Harbour', value: 42 },
  { label: 'Orchard', value: 80 },
  { label: 'Station', value: 12 },
  { label: 'Market', value: 5 },
]`,
      ),
    },
    options: [PERIOD, number('count', 'How many of them', 5, 1, 20)],
    inputs: [FORMAT_INPUT],
    members: formatMember(`'${unit}'`),
    points: '(this.parts.hasValue() ? (this.parts.value() ?? []) : [])',
    limit: '.slice(0, this.options.count)',
    amount: (value) => `{{ ${value} | number: format() }}`,
    format: 'format()',
    name: '{{ entry.label }}',
    tests: [
      `  it.each(['full', 'compact', 'podium'])('starts with the most as “%s”', async (design) => {
    mount${at.name}({ design });

    const [first] = await screen.findAllByRole('listitem');
    expect(first.textContent).toContain('Orchard');
  });`,
      `  it('says which place each one has', async () => {
    mount${at.name}({ design: 'table' });
    const row = (await screen.findByRole('rowheader', { name: 'Harbour' })).closest('tr');

    expect(row?.cells[0].textContent).toBe('2');
  });`,
      `  it('shows no more than the market wants', async () => {
    mount${at.name}({ options: { count: 2 } });

    expect(await screen.findAllByRole('listitem')).toHaveLength(2);
  });`,
      failing(at),
    ],
  };
}

const pointAttributes = (say) =>
  say.report || say.parts
    ? []
    : attributesOf({
        columns: `label:${say.axis ?? 'When'}|value:${say.measure}:number`,
        ...say,
      });

/**
 * Numbers over time, or along something else such as speed.
 *
 * @param say.measure what is measured, such as `Price`
 * @param say.unit of the numbers, or `money`
 * @param say.report instead of rows: the number of the domain it starts with
 */
export const chart = family((at, say) => {
  const feed = pointsFrom(at, say);
  const { format, amount, axis = say.axis ?? 'When' } = feed;
  const label = `[label]="${feed.label} | text"`;
  const series = `  protected readonly labels = computed(() => this.points().map(({ label }) => label));
  protected readonly series = computed(() => [{ name: ${say.report ? 'this.measure()' : `'${say.measure}'`}, values: this.points().map(({ value }) => value) }]);`;
  return dress(at, say, feed, {
    skeleton: 'chart',
    inputs: [
      { name: 'points', type: 'readonly ChartSlice[]', value: 'points()' },
    ],
    members: `  protected readonly points = computed((): readonly ChartSlice[] => ${feed.points});`,
    designs: {
      full: {
        doc: 'A line, to see where it goes.',
        template: `<core-line-chart ${label} [categories]="labels()" [series]="series()" [format]="${format}" />`,
        members: series,
      },
      compact: {
        doc: 'The last number, with a small line beside it.',
        template: `<div class="line">
  <strong>${amount('last().value')}</strong>
  <core-sparkline ${label} [height]="48" [values]="values()" />
  <small>{{ last().label }}</small>
</div>`,
        styles: `.line { display: grid; grid-template-columns: auto minmax(4rem, 14rem); align-items: center; column-gap: calc(var(--space) * 4); }
strong { font: 600 1.5rem var(--font-heading); }
small { ${MUTED} }`,
        members: `  protected readonly values = computed(() => this.points().map(({ value }) => value));
  protected readonly last = computed(() => this.points()[this.points().length - 1]);`,
      },
      bars: {
        doc: 'A bar for each, to compare them one by one.',
        template: `<core-bar-chart ${label} [values]="points()" [format]="${format}" />`,
      },
      table: {
        doc: 'The numbers themselves, for who wants to know exactly.',
        template: `<ds-table-container [label]="options().title | text">
  <table dsTable compact striped>
    <thead>
      <tr>
        <th scope="col">{{ '${axis}' | text }}</th>
        <th scope="col">{{ ${feed.label} | text }}</th>
      </tr>
    </thead>
    <tbody>
      @for (point of points(); track $index) {
        <tr>
          <td>{{ point.label }}</td>
          <td>${amount('point.value')}</td>
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
        styles:
          'td:last-child, th:last-child { text-align: end; font-variant-numeric: tabular-nums; }',
      },
      figures: {
        doc: 'The lowest, the highest and the last one in words.',
        template: `<dl>
  @for (figure of figures(); track figure.name) {
    <div>
      <dt>{{ figure.name | text }}</dt>
      <dd>${amount('figure.point.value')}</dd>
      <small>{{ figure.point.label }}</small>
    </div>
  }
</dl>`,
        styles: `dl { ${boxes('9rem')} margin: 0; }
div { display: grid; }
dt, small { ${MUTED} font-size: 0.875rem; }
dd { margin: 0; font: 600 1.5rem / 1.3 var(--font-heading); }`,
        members: `  protected readonly figures = computed(() => {
    const byValue = [...this.points()].sort((one, other) => one.value - other.value);
    return [
      { name: 'Lowest', point: byValue[0] },
      { name: 'Highest', point: byValue[byValue.length - 1] },
      { name: 'Last', point: this.points()[this.points().length - 1] },
    ];
  });`,
      },
    },
    proof: undefined,
    tests: feed.tests ?? [
      `  it('says which was the highest', async () => {
    mount${at.name}({ design: 'figures' });
    const highest = await screen.findByText('Highest');

    expect(highest.parentElement?.textContent).toContain(${quote(highestOf(say))});
  });`,
      `  it('lists every number in the table', async () => {
    mount${at.name}({ design: 'table' });

    // One more for the head of the table.
    await expect
      .poll(() => screen.queryAllByRole('row').length)
      .toBe(${say.rows.length + 1});
  });`,
    ],
  });
}, pointAttributes);

const highestOf = (say) =>
  say.rows
    ? say.rows
        .map(cells)
        .sort((one, other) => Number(one[1]) - Number(other[1]))
        .at(-1)[0]
    : '';

/**
 * What comes first, second and third.
 *
 * @param say.measure what they are ordered by, @param say.what what each is
 * @param say.parts instead of rows: `{}` for the parts of the domain's first number, or
 *   `{ call, metric, by }` for another method of its store
 */
export const ranking = family(
  (at, say) => {
    const given = { axis: say.what, ...say };
    const feed = pointsFrom(at, given);
    const { amount, format, limit = '' } = feed;
    const sorted = say.rows
      ?.map(cells)
      .sort((one, other) => Number(other[1]) - Number(one[1]));
    const name =
      feed.name ??
      (say.attribute ? '{{ entry.label }}' : '{{ entry.label | text }}');
    return dress(at, say, feed, {
      skeleton: 'list',
      inputs: [
        { name: 'entries', type: 'readonly ChartSlice[]', value: 'entries()' },
      ],
      members: `  protected readonly entries = computed((): readonly ChartSlice[] =>
    ${feed.points}.toSorted((one, other) => other.value - one.value)${limit},
  );`,
      designs: {
        full: {
          doc: 'In order, each with a bar as long as its share.',
          template: `<ol>
  @for (entry of entries(); track entry.label) {
    <li>
      <span class="name">${name}</span>
      <strong>${amount('entry.value')}</strong>
      <span class="bar" [style.inline-size.%]="(entry.value / entries()[0].value) * 100"></span>
    </li>
  }
</ol>`,
          styles: `ol { display: grid; gap: calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }
li { display: grid; grid-template-columns: 1fr auto; gap: var(--space) calc(var(--space) * 3); }
.bar { grid-column: 1 / -1; block-size: 6px; border-radius: 99px; background: var(--color-primary); }
strong { font-variant-numeric: tabular-nums; }`,
        },
        compact: {
          doc: 'The first three, in a corner of a page.',
          template: `<ol>
  @for (entry of entries().slice(0, 3); track entry.label) {
    <li>${name} <small>${amount('entry.value')}</small></li>
  }
</ol>`,
          styles: `ol { margin: 0; padding-inline-start: calc(var(--space) * 5); }
li { padding-block: calc(var(--space) / 2); }
li::marker { font-weight: 600; color: var(--color-primary); }
small { ${MUTED} }`,
        },
        bars: {
          doc: 'A chart with all of them, and lines to read it by.',
          template: `<core-horizontal-bar-chart [label]="options().title | text" [values]="entries()" [format]="${format}" />`,
        },
        table: {
          doc: 'Their place, name and number in columns.',
          template: `<ds-table-container [label]="options().title | text">
  <table dsTable compact>
    <thead>
      <tr>
        <th scope="col">{{ 'Place' | text }}</th>
        <th scope="col">{{ '${say.what}' | text }}</th>
        <th scope="col">{{ '${say.measure}' | text }}</th>
      </tr>
    </thead>
    <tbody>
      @for (entry of entries(); track entry.label) {
        <tr>
          <td>{{ $index + 1 }}</td>
          <th scope="row">${name}</th>
          <td>${amount('entry.value')}</td>
        </tr>
      }
    </tbody>
  </table>
</ds-table-container>`,
          styles:
            'tbody th { font-weight: 600; text-align: start; }\ntd { font-variant-numeric: tabular-nums; }',
        },
        podium: {
          doc: 'The first three on a podium.',
          template: `<ol>
  @for (entry of entries().slice(0, 3); track entry.label) {
    <li>
      <span>${name}</span>
      <strong>${amount('entry.value')}</strong>
      <b aria-hidden="true">{{ $index + 1 }}</b>
    </li>
  }
</ol>`,
          styles: `ol { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); align-items: end; gap: calc(var(--space) * 2); max-inline-size: 34rem; margin: 0; padding: 0; list-style: none; text-align: center; }
li { display: grid; overflow-wrap: anywhere; }
li:first-child { order: 1; }
li:nth-child(2) { order: 0; }
li:nth-child(3) { order: 2; }
b { display: grid; place-items: center; block-size: 3rem; border-radius: var(--radius) var(--radius) 0 0; background: color-mix(in srgb, var(--color-primary) 30%, transparent); font-size: 1.5rem; }
li:first-child b { block-size: 7rem; background: var(--color-primary); color: var(--color-on-primary); }
li:nth-child(2) b { block-size: 5rem; }
span { ${MUTED} }`,
        },
      },
      proof: undefined,
      tests: feed.tests ?? [
        `  it.each(['full', 'compact', 'podium'])('starts with the first as “%s”', async (design) => {
    mount${at.name}({ design });

    const [first] = await screen.findAllByRole('listitem');
    expect(first.textContent).toContain(${quote(sorted[0][0])});
  });`,
        `  it('says which place each one has', async () => {
    mount${at.name}({ design: 'table' });
    const row = (await screen.findByRole('rowheader', { name: ${quote(sorted[1][0])} })).closest('tr');

    expect(row?.cells[0].textContent).toBe('2');
  });`,
      ],
    });
  },
  (say) => pointAttributes({ axis: say.what, ...say }),
);

/**
 * How far it is to the end.
 *
 * @param say.example how much there is, @param say.target how much it takes
 * @param say.reached, say.open what the two are, such as `raised` and `to go`
 */
export const goal = family((at, say) => {
  const feed = valueFrom(at, say, 'value');
  const { reached = 'done', open = 'to go', unit } = say;
  const amount = (value) => `{{ ${shown(value, unit)} }}`;
  const example = say.example;
  const plainNumber = (value) => new Intl.NumberFormat('en').format(value);
  return dress(at, say, feed, {
    skeleton: 'bar',
    options: [
      number(
        'target',
        'What it takes',
        say.target,
        1,
        Math.max(say.target * 100, 100),
      ),
    ],
    inputs: [
      { name: 'value', type: 'number', value: 'value() ?? 0' },
      { name: 'rest', type: 'number', value: 'rest()' },
    ],
    members: `  protected readonly rest = computed(() => Math.max(0, this.options.target - (this.value() ?? 0)));`,
    designs: {
      full: {
        doc: 'A long bar with how much there is, and what is left.',
        template: `<p class="value"><strong>${amount('value()')}</strong> {{ '${reached}' | text }}</p>
<ds-progress [label]="options().title | text" [value]="value()" [max]="options().target" />
<p class="rest">
  @if (rest()) {
    <span>${amount('rest()')} {{ '${open}' | text }}</span>
  } @else {
    <span>{{ '${say.complete ?? 'That’s all of it'}' | text }}</span>
  }
  <span>${amount('options().target')}</span>
</p>`,
        styles: `p { margin: 0; }
.value strong { font: 600 1.75rem var(--font-heading); }
.rest { display: flex; justify-content: space-between; ${MUTED} }
ds-progress { margin-block: calc(var(--space) * 2); }`,
      },
      compact: {
        doc: 'Both numbers on one line, with a thin bar below them.',
        template: `<p><strong>${amount('value()')}</strong> / ${amount('options().target')} <span>{{ '${reached}' | text }}</span></p>
<ds-progress [label]="options().title | text" [value]="value()" [max]="options().target" />`,
        styles: `p { margin: 0 0 var(--space); }
span { ${MUTED} }`,
      },
      ring: {
        doc: 'A ring that closes, with the share in the middle.',
        template: `<ds-progress shape="ring" [label]="options().title | text" [value]="value()" [max]="options().target">
  <strong>{{ share() | number }}%</strong>
</ds-progress>
<p>${amount('value()')} {{ '${reached}' | text }}<br />${amount('rest()')} {{ '${open}' | text }}</p>`,
        styles: `:host { display: flex; flex-wrap: wrap; align-items: center; gap: calc(var(--space) * 5); }
ds-progress { inline-size: 7rem; }
p { margin: 0; }`,
        members:
          '  protected readonly share = computed(() => Math.min(100, Math.round((this.value() / this.options().target) * 100)));',
      },
      thermometer: {
        doc: 'Fills up from below, like on the wall of a school.',
        template: `<div class="glass" role="progressbar" aria-valuemin="0" [attr.aria-label]="options().title | text" [attr.aria-valuenow]="value()" [attr.aria-valuemax]="options().target">
  <span [style.block-size.%]="(value() / options().target) * 100"></span>
</div>
<ol>
  <li>${amount('options().target')}</li>
  <li><strong>${amount('value()')}</strong> {{ '${reached}' | text }}</li>
  <li>${amount('0')}</li>
</ol>`,
        styles: `:host { display: flex; gap: calc(var(--space) * 4); block-size: 14rem; }
.glass { display: flex; align-items: end; overflow: hidden; inline-size: 2.5rem; border: 3px solid var(--color-border); border-radius: 99px; background: var(--color-surface); }
.glass span { inline-size: 100%; max-block-size: 100%; background: var(--color-primary); }
ol { display: flex; flex-direction: column; justify-content: space-between; margin: 0; padding: 0; list-style: none; }`,
      },
      steps: {
        doc: 'Four quarters, ticked off one after the other.',
        template: `<ol>
  @for (quarter of quarters(); track quarter.amount) {
    <li [class.reached]="quarter.isReached">
      <ds-icon [name]="quarter.isReached ? 'check' : 'clock'" />
      ${amount('quarter.amount')}
    </li>
  }
</ol>
<p>${amount('value()')} {{ '${reached}' | text }}</p>`,
        styles: `${PLAIN_LIST}
ol { display: grid; grid-template-columns: repeat(4, 1fr); gap: calc(var(--space) * 2); }
li { display: grid; justify-items: center; gap: var(--space); padding: calc(var(--space) * 3); border-radius: var(--radius); background: var(--color-border); font-size: 0.875rem; }
.reached { background: color-mix(in srgb, var(--color-success) 20%, transparent); }
p { margin: calc(var(--space) * 2) 0 0; ${MUTED} }`,
        members: `  protected readonly quarters = computed(() =>
    [1, 2, 3, 4].map((quarter) => {
      const amount = Math.round((this.options().target * quarter) / 4);
      return { amount, isReached: this.value() >= amount };
    }),
  );`,
      },
    },
    proof:
      unit === 'money'
        ? undefined
        : `/${plainNumber(example).replace('.', '\\\\.')}/`,
    tests: feed.tests ?? [
      `  it('says how much is left', async () => {
    mount${at.name}({ options: { target: ${Math.ceil(example + 5)} } });
    const bar = await screen.findByRole('progressbar');

    expect(bar.getAttribute('aria-valuemax')).toBe('${Math.ceil(example + 5)}');
    expect(screen.getByText(/${open}/).textContent).toMatch(/\\b${plainNumber(Math.round((Math.ceil(example + 5) - example) * 100) / 100).replace('.', '\\\\.')}\\b/);
  });`,
    ],
  });
}, valueAttributes);

/**
 * A score, and what it is made of.
 *
 * @param say.rows `Part | share from 0 to 100 | what that means`
 * @param say.verdicts words for a low, a fair and a good score
 */
const PARTS = 'name:What|share:Share:number:%|text:Why';
export const match = family(
  (at, given) => {
    const say = { columns: PARTS, ...given };
    const feed = say.source
      ? say.source(at, say)
      : rowsFrom(at, { rowsLabel: 'What counts', ...say }, 'parts', 'Part');
    const {
      verdicts = ['Not a good match', 'A fair match', 'A very good match'],
    } = say;
    const shares =
      say.expectedShares ?? say.rows.map((row) => Number(cells(row)[1]));
    const score = Math.round(
      shares.reduce((sum, one) => sum + one, 0) / shares.length,
    );
    const verdict = verdicts[score >= 75 ? 2 : score >= 50 ? 1 : 0];
    const name = say.attribute || say.source ? 'part.name' : 'part.name | text';
    const why = say.attribute || say.source ? 'part.text' : 'part.text | text';
    return dress(at, say, feed, {
      skeleton: 'row',
      inputs: [
        { name: 'score', type: 'number', value: 'score()' },
        { name: 'verdict', type: 'string', value: 'verdict()' },
      ],
      members: `  protected readonly score = computed(() => {
    const parts = ${feed.value};
    return Math.round(parts.reduce((sum, { share }) => sum + share, 0) / (parts.length || 1));
  });
  protected readonly verdict = computed(() =>
    this.score() >= 75 ? '${verdicts[2]}' : this.score() >= 50 ? '${verdicts[1]}' : '${verdicts[0]}',
  );`,
      designs: {
        full: {
          doc: 'The score in a ring, with what it is made of beside it.',
          template: `<ds-progress shape="ring" [label]="options().title | text" [value]="score()">
  <strong>{{ score() }}</strong>
</ds-progress>
<div>
  <h3>{{ verdict() | text }}</h3>
  <ul>
    @for (part of parts(); track part.name) {
      <li>
        <span>{{ ${name} }}</span>
        <ds-meter [hideText]="true" [label]="${name}" [value]="part.share" />
        <small>{{ ${why} }}</small>
      </li>
    }
  </ul>
</div>`,
          styles: `${PLAIN_LIST}
:host { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 8); }
ds-progress { inline-size: 9rem; font-size: 1.75rem; }
div { flex: 1 1 16rem; }
h3 { margin: 0 0 calc(var(--space) * 3); font: 600 1.25rem var(--font-heading); }
li { display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding-block: calc(var(--space) * 2); }
small { grid-column: 1 / -1; ${MUTED} }`,
        },
        compact: {
          doc: 'The verdict and the score, on one line.',
          template: `<p><ds-badge variant="solid" tone="primary">{{ score() }}%</ds-badge> {{ verdict() | text }}</p>`,
          styles: 'p { margin: 0; font-weight: 600; }',
        },
        ring: {
          doc: 'Only the ring, large, with the verdict below it.',
          template: `<ds-progress shape="ring" [label]="options().title | text" [value]="score()">
  <strong>{{ score() }}%</strong>
</ds-progress>
<p>{{ verdict() | text }}</p>`,
          styles: `:host { display: grid; justify-items: center; }
ds-progress { inline-size: 11rem; font-size: 2.25rem; }
p { margin: calc(var(--space) * 3) 0 0; font: 600 1.125rem var(--font-heading); }`,
        },
        bars: {
          doc: 'A bar for each part, to see where it falls short.',
          template: `<core-horizontal-bar-chart [label]="options().title | text" [values]="slices()" [format]="{ style: 'unit', unit: 'percent' }" />
<p>{{ verdict() | text }}</p>`,
          styles: `p { margin: calc(var(--space) * 2) 0 0; ${MUTED} }`,
          members:
            '  protected readonly slices = computed(() => this.parts().map(({ name, share }) => ({ label: name, value: share })));',
        },
        verdict: {
          doc: 'In words: what speaks for it, and what against it.',
          template: `<h3>{{ verdict() | text }}</h3>
<ul>
  @for (part of parts(); track part.name) {
    <li [class.good]="part.share >= 75">
      <ds-icon [name]="part.share >= 75 ? 'thumbs-up' : 'info'" />
      <span><strong>{{ ${name} }}</strong> {{ ${why} }}</span>
    </li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
:host { display: block; ${BOX} }
h3 { margin: 0 0 calc(var(--space) * 3); font: 600 1.375rem var(--font-heading); }
li { display: grid; grid-template-columns: auto 1fr; gap: calc(var(--space) * 3); padding-block: calc(var(--space) * 2); }
ds-icon { color: var(--color-warning); }
.good ds-icon { color: var(--color-success); }`,
        },
      },
      proof: quote(verdict),
      tests: feed.tests ?? [
        `  it('weighs all parts the same', async () => {
    mount${at.name}({ design: 'compact' });

    expect(await screen.findByText('${score}%')).toBeInstanceOf(HTMLElement);
  });`,
      ],
    });
  },
  (say) => (say.source ? [] : attributesOf({ columns: PARTS, ...say })),
);

/**
 * A number, and how it moves.
 *
 * @param say.report `[name, unit]` of a report the store knows: with a period before
 * @param say.counts or numbers without a history: `[[label, "this.store.count()"], …]`
 * @param say.lessIsBetter for refunds and the like
 */
export const stat = family((at, say) =>
  say.report ? reportStat(at, say) : countStat(at, say),
);

function reportStat(at, say) {
  const [report, unit = ''] = say.report;
  const down = say.lessIsBetter ? ' lessIsBetter' : '';
  const value = '{{ report().value | number: format() }}';
  const change = `<core-change [value]="report().value" [before]="report().before"${down} />`;
  const label = '[label]="options().title | text"';
  const base = {
    injects: `${injectStore(at)}\n  private readonly market = inject(MarketStore);`,
    resources: [
      {
        name: 'report',
        call: `this.store.report('${report}', () => ${RANGE})`,
        failed: 'We couldn’t count this',
      },
    ],
    testing: [`${at.domain}/testing`, 'core/reporting/testing'],
  };
  return dress(
    at,
    say,
    { base },
    {
      headless: ['compact', 'tile'],
      options: [PERIOD],
      skeleton: 'chart',
      inputs: [
        { name: 'report', type: 'MetricReport', value: 'report.value()' },
        { name: 'format', type: 'Intl.NumberFormatOptions', value: 'format()' },
      ],
      members: `  protected readonly format = computed(() => metricFormat('${unit}', this.market.configuration().currency));`,
      designs: {
        full: {
          doc: 'The number large, how it changed, and the days behind it.',
          template: `<p class="value">${value} ${change}</p>
<core-sparkline ${label} [height]="64" [values]="report().days" [format]="format()" />
<p class="muted">{{ 'In the last {count} days' | text: { count: report().days.length } }}</p>`,
          styles: `p { margin: 0; }
.value { display: flex; flex-wrap: wrap; align-items: baseline; gap: calc(var(--space) * 3); font: 600 2.25rem / 1.2 var(--font-heading); }
core-change { font-size: 1rem; }
.muted { ${MUTED} }`,
        },
        compact: {
          doc: 'Name, number and change on one line.',
          template: `<p>{{ options().title | text }} <strong>${value}</strong> ${change}</p>`,
          styles:
            'p { display: flex; flex-wrap: wrap; gap: calc(var(--space) * 2); margin: 0; }',
        },
        tile: {
          doc: 'A tile like the ones in reports.',
          template: `<core-metric-tile ${label} [report]="report()" [format]="format()"${down} />`,
          styles: ':host { display: block; max-inline-size: 18rem; }',
        },
        chart: {
          doc: 'Day by day, with an axis to read it by.',
          template: `<core-area-chart ${label} [categories]="days()" [series]="series()" [format]="format()" />
<p>${value} ${change}</p>`,
          styles:
            'p { display: flex; gap: calc(var(--space) * 2); margin: calc(var(--space) * 2) 0 0; }',
          members: `  protected readonly days = computed(() => daysIn(this.report().range).map((day) => day.slice(5)));
  protected readonly series = computed(() => [{ name: this.options().title, values: this.report().days }]);`,
        },
        comparison: {
          doc: 'This period and the one before as two bars.',
          template: `<dl>
  @for (bar of bars(); track bar.name) {
    <div>
      <dt>{{ bar.name | text }}</dt>
      <dd>
        <span [class.now]="$first" [style.inline-size.%]="bar.share"></span>
        {{ bar.value | number: format() }}
      </dd>
    </div>
  }
</dl>
${change}`,
          styles: `dl { display: grid; gap: calc(var(--space) * 3); margin: 0 0 calc(var(--space) * 3); }
dt { ${MUTED} }
dd { display: grid; margin: 0; font-weight: 600; }
span { block-size: 1.25rem; min-inline-size: 2px; border-radius: 4px; background: var(--color-border); }
.now { background: var(--color-primary); }`,
          members: `  protected readonly bars = computed(() => {
    const { value, before } = this.report();
    const most = Math.max(value, before, 1);
    return [
      { name: 'These days', value },
      { name: 'As many before', value: before },
    ].map((bar) => ({ ...bar, share: (bar.value / most) * 100 }));
  });`,
        },
      },
      mount: {
        seed: seedOf(at, '{}'),
        providers: ['provideApiClientFake()'],
        arrange: `TestBed.inject(ApiClientFake).onGet('reports/${report}', createMetricReport({ metric: '${report}', value: 42, before: 21, days: [20, 22] }));`,
      },
      proof: '/42/',
      tests: [
        `  it('compares it with the days before', async () => {
    mount${at.name}({ design: 'comparison' });

    expect((await screen.findByText('As many before')).parentElement?.textContent).toContain('21');
    expect(screen.getByText('These days').parentElement?.textContent).toContain('42');
  });`,
        `  it('says how much it changed', async () => {
    mount${at.name}();

    expect(await screen.findByText(/100/)).toBeInstanceOf(HTMLElement);
  });`,
      ],
    },
  );
}

function countStat(at, say) {
  const names = say.counts.map(([label]) => label);
  const { expected } = say;
  return dress(
    at,
    say,
    {
      base: {
        injects: [say.withoutStore ? '' : injectStore(at), say.injects]
          .filter(Boolean)
          .join('\n'),
        testing: [`${at.domain}/testing`, ...(say.testing ?? [])],
      },
    },
    {
      headless: ['compact'],
      skeleton: 'bar',
      inputs: [
        { name: 'figures', type: 'readonly ChartSlice[]', value: 'figures()' },
      ],
      members: `${say.counts.map(([, code], index) => `  private readonly count${index + 1} = ${code};`).join('\n')}
  protected readonly figures = computed((): readonly ChartSlice[] => [
    ${names.map((name, index) => `{ label: ${quote(name)}, value: this.count${index + 1}() ?? 0 }`).join(',\n    ')},
  ]);`,
      designs: {
        full: {
          doc: 'Large numbers beside each other, with a line between them.',
          template: `<ds-stat-group divided>
  @for (figure of figures(); track figure.label) {
    <ds-stat [label]="figure.label | text" [value]="figure.value | number" />
  }
</ds-stat-group>`,
        },
        compact: {
          doc: 'All of them in one sentence.',
          template: `<p>
  @for (figure of figures(); track figure.label) {
    <span><strong>{{ figure.value | number }}</strong> {{ figure.label | text }}</span>
  }
</p>`,
          styles: `p { margin: 0; ${MUTED} }
strong { color: var(--color-text); }
span:not(:last-child)::after { content: ' · '; }`,
        },
        tile: {
          doc: 'A coloured tile for each.',
          template: `<ul>
  @for (figure of figures(); track figure.label) {
    <li><strong>{{ figure.value | number }}</strong> {{ figure.label | text }}</li>
  }
</ul>`,
          styles: `${PLAIN_LIST}
ul { ${boxes('9rem')} }
li { display: grid; padding: calc(var(--space) * 5); border-radius: var(--radius); background: var(--color-primary); color: var(--color-on-primary); }
strong { font: 700 2.25rem / 1.1 var(--font-heading); }`,
        },
        chart: {
          doc: 'As bars, to see what there is most of.',
          template: `<core-bar-chart [label]="options().title | text" [values]="figures()" />`,
        },
        comparison: {
          doc: 'Each as long as its share, below each other.',
          template: `<dl>
  @for (figure of figures(); track figure.label) {
    <div>
      <dt>{{ figure.label | text }}</dt>
      <dd><span [style.inline-size.%]="(figure.value / most()) * 100"></span> {{ figure.value | number }}</dd>
    </div>
  }
</dl>`,
          styles: `dl { display: grid; gap: calc(var(--space) * 3); margin: 0; }
dd { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: calc(var(--space) * 3); margin: 0; font-weight: 600; }
span { block-size: 0.75rem; border-radius: 99px; background: var(--color-primary); }`,
          members:
            '  protected readonly most = computed(() => Math.max(1, ...this.figures().map(({ value }) => value)));',
        },
      },
      mount: {
        seed: seedOf(at, expected.seed),
        providers: say.providers ?? [],
        arrange: expected.arrange,
      },
      proof: undefined,
      tests: [
        `  it.each(['full', 'tile', 'comparison'])('counts what there is as “%s”', async (design) => {
    mount${at.name}({ design });
    const label = await screen.findByText(${quote(names[0])}, { exact: false });

    await expect.poll(() => label.closest('ds-stat, li, div')?.textContent).toContain('${expected.value}');
  });`,
      ],
    },
  );
}
