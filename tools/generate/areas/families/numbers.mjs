/** Numbers people understand at a glance: scales, scores, goals, rankings, charts and figures. */
import { plain } from '../code.mjs';
import { REPORTS, SPLITS } from '../topics.mjs';
import { choice, items, number, quote } from '../options.mjs';
import { MUTED, dress, family } from './dress.mjs';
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
  return dress(at, say, feed, {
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
      steps: {
        doc: 'The whole scale, with this one marked on it.',
        template: `${isNumber ? `<p class="value">{{ ${shown('standing().value', say.unit)} }}</p>\n` : ''}<ds-scale [label]="options().title | text" [levels]="names()" [current]="standing().level" />
<p class="text">{{ standing().text | text }}</p>`,
        styles: `.value { margin: 0 0 calc(var(--space) * 2); font: 600 1.75rem / 1.2 var(--font-heading); }
.text { max-inline-size: 60ch; margin: calc(var(--space) * 3) 0 0; ${MUTED} }`,
        members: `  private readonly texts = inject(Texts);
  protected readonly names = computed(() => this.levels().map(({ name }) => this.texts.text(name)));`,
      },
      dial: {
        doc: 'A needle on a half circle, as in a car.',
        template: `<core-gauge [label]="options().title | text" [height]="180" [value]="${isNumber ? 'standing().value' : 'standing().level + 1'}" [max]="${isNumber ? 'highest()' : 'levels().length'}" />
<p><strong>{{ standing().name | text }}</strong><span>{{ standing().text | text }}</span></p>`,
        styles: `:host { display: block; max-inline-size: 24rem; margin-inline: auto; text-align: center; }
p { display: grid; margin: 0; }
strong { font: 600 1.25rem var(--font-heading); }
span { ${MUTED} }`,
        members: isNumber
          ? `  /** Numbers may go beyond where the last level starts. */
  protected readonly highest = computed(() => Math.max(this.standing().value, (this.levels().at(-1)?.from ?? 0) * ${say.beyond ?? 1.25}));`
          : '',
      },
    },
    proof: `/${expected}/`,
    tests: [
      `  it('marks where this one stands', async () => {
    mount${at.name}();

    const here = await screen.findByRole('listitem', { current: true });
    expect(here.textContent.trim()).toBe(${quote(expected)});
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
    format: 'format()',
    label: 'measure()',
    tests: [
      `  it('says which day was the best', async () => {
    mount${at.name}();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('42');
    expect(highest.closest('div')?.textContent).toContain('Mar 2, 2026');
  });`,
      `  it('leaves out a day nobody counted', async () => {
    mount${at.name}();
    const table = within(await screen.findByRole('table', { name: '${name}' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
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
    format: 'format()',
    tests: [
      `  it('starts with the most', async () => {
    mount${at.name}();

    const [first] = await screen.findAllByRole('rowheader');
    expect(first.textContent).toContain('Orchard');
  });`,
      `  it('shows no more than the market wants', async () => {
    mount${at.name}({ options: { count: 2 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(2);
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
  const { format } = feed;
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
      one: {
        doc: 'A line to see where it goes, and its ends in words.',
        template: `<core-line-chart ${label} [categories]="labels()" [series]="series()" [format]="${format}" />
<ds-stat-group>
  @for (figure of figures(); track figure.name) {
    <ds-stat [label]="figure.name | text" [value]="figure.value | number: ${format}" [changeNote]="figure.label" />
  }
</ds-stat-group>`,
        styles: `ds-stat-group { margin-block-start: calc(var(--space) * 4); }`,
        members: `${series}
  protected readonly figures = computed(() => {
    const points = this.points().toSorted((one, other) => one.value - other.value);
    const [lowest] = points;
    const highest = points.at(-1);
    return lowest && highest && lowest.value !== highest.value
      ? [{ name: 'Lowest', ...lowest }, { name: 'Highest', ...highest }]
      : [];
  });`,
      },
    },
    proof: undefined,
    tests: feed.tests ?? [
      `  it('says which was the highest', async () => {
    mount${at.name}();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain(${quote(highestOf(say))});
  });`,
      `  it('has every number in its table', async () => {
    mount${at.name}();
    const table = within(await screen.findByRole('table', { name: '${say.measure}' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(${(say.rows?.length ?? 0) + 1});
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
 * @param say.adds true when all of them together are something whole, so shares make sense
 * @param say.parts instead of rows: `{}` for the parts of the domain's first number, or
 *   `{ call, metric, by }` for another method of its store
 */
export const ranking = family(
  (at, say) => {
    const given = { axis: say.what, ...say };
    const feed = pointsFrom(at, given);
    const { format, limit = '' } = feed;
    const [first] = (say.rows ?? [])
      .map(cells)
      .sort((one, other) => Number(other[1]) - Number(one[1]));
    return dress(at, say, feed, {
      skeleton: 'list',
      inputs: [
        { name: 'entries', type: 'readonly ChartSlice[]', value: 'entries()' },
      ],
      members: `  protected readonly entries = computed((): readonly ChartSlice[] =>
    ${feed.points}.toSorted((one, other) => other.value - one.value)${limit},
  );`,
      designs: {
        one: {
          doc: 'The largest first, each with a bar as long as it is large.',
          template: `<core-breakdown-table hideLabel${say.adds || say.parts ? '' : ' hideShares'} [label]="options().title" partLabel="${say.what}" valueLabel="${say.measure}" [parts]="entries()" [format]="${format}" />`,
        },
      },
      proof: undefined,
      tests: feed.tests ?? [
        `  it('starts with the largest', async () => {
    mount${at.name}();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(${say.rows?.length ?? 0});
    expect(rows[0].textContent).toContain(${quote(first?.[0] ?? '')});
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
    inputs: [{ name: 'value', type: 'number', value: 'value() ?? 0' }],
    designs: {
      one: {
        doc: 'A long bar with how much there is, and what is left.',
        template: `<core-goal [label]="options().title | text" [value]="value()" [target]="options().target"${unit ? ` unit="${unit}"` : ''} reached="${reached}" open="${open}"${say.complete ? ` complete="${say.complete}"` : ''} />`,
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
    const feed = rowsFrom(
      at,
      { rowsLabel: 'What counts', ...say },
      'parts',
      'Part',
    );
    const {
      verdicts = ['Not a good match', 'A fair match', 'A very good match'],
    } = say;
    const shares =
      say.expectedShares ?? say.rows.map((row) => Number(cells(row)[1]));
    const score = Math.round(
      shares.reduce((sum, one) => sum + one, 0) / shares.length,
    );
    const verdict = verdicts[score >= 75 ? 2 : score >= 50 ? 1 : 0];
    return dress(at, say, feed, {
      before: say.before,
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
        one: {
          doc: 'The score in a ring, with what it is made of beside it.',
          template: `<core-score [label]="options().title | text" [score]="score()" [verdict]="verdict()" [parts]="parts()" />`,
        },
      },
      proof: quote(verdict),
      tests: feed.tests ?? [
        `  it('weighs all parts the same', async () => {
    mount${at.name}();

    const ring = await screen.findByRole('progressbar');

    await expect.poll(() => ring.getAttribute('aria-valuenow')).toBe('${score}');
  });`,
      ],
    });
  },
  (say) => attributesOf({ columns: PARTS, ...say }),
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
      headless: ['one'],
      options: [PERIOD],
      skeleton: 'chart',
      inputs: [
        { name: 'report', type: 'MetricReport', value: 'report.value()' },
        { name: 'format', type: 'Intl.NumberFormatOptions', value: 'format()' },
      ],
      members: `  protected readonly format = computed(() => metricFormat('${unit}', this.market.configuration().currency));`,
      designs: {
        one: {
          doc: 'The number large, how it changed, and the days behind it.',
          template: `<core-metric-tile [label]="options().title" [report]="report()" [format]="format()"${down} />`,
        },
      },
      mount: {
        seed: seedOf(at, '{}'),
        providers: ['provideApiClientFake()'],
        arrange: `TestBed.inject(ApiClientFake).onGet('reports/${report}', createMetricReport({ metric: '${report}', value: 42, before: 21, days: [20, 22] }));`,
      },
      proof: '/42/',
      tests: [
        `  it('says how much it changed', async () => {
    mount${at.name}();

    expect(await screen.findByText(/100\\s?%/)).toBeInstanceOf(HTMLElement);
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
      skeleton: 'bar',
      inputs: [
        { name: 'figures', type: 'readonly ChartSlice[]', value: 'figures()' },
      ],
      members: `${say.counts.map(([, code], index) => `  private readonly count${index + 1} = ${code};`).join('\n')}
  protected readonly figures = computed((): readonly ChartSlice[] => [
    ${names.map((name, index) => `{ label: ${quote(name)}, value: this.count${index + 1}() ?? 0 }`).join(',\n    ')},
  ]);`,
      designs: {
        one: {
          doc: 'Large numbers beside each other, with a line between them.',
          template: `<ds-stat-group divided>
  @for (figure of figures(); track figure.label) {
    <ds-stat [label]="figure.label | text" [value]="figure.value | number" />
  }
</ds-stat-group>`,
        },
      },
      mount: {
        seed: seedOf(at, expected.seed),
        providers: say.providers ?? [],
        arrange: expected.arrange,
      },
      proof: undefined,
      tests: [
        `  it('counts what there is', async () => {
    mount${at.name}();
    const label = await screen.findByText(${quote(names[0])});

    await expect.poll(() => label.closest('ds-stat')?.textContent).toContain('${expected.value}');
  });`,
      ],
    },
  );
}
