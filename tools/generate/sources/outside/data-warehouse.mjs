/** Where a client counts everything already. */
const POLL = `private async query<R extends DataWarehouseResource>(
    statement: string,
    parameters: Readonly<Record<string, string>> = {},
  ): Promise<readonly DataWarehouseRecords[R][]> {
    const asked = await this.send('POST', \`/\${this.market}/jobs\`, { statement, parameters });
    let job = (await asked.json()) as Job;
    for (let looks = 0; job.state === 'RUNNING'; looks++) {
      if (looks === MOST_LOOKS) throw new ApiError(503, 'Counting takes longer than anybody would wait');
      await this.reach.wait(FIRST_LOOK * 2 ** looks);
      job = (await (await this.send('GET', \`/\${this.market}/jobs/\${job.id}\`)).json()) as Job;
    }
    if (job.state === 'FAILED') throw new ApiError(502, 'The data warehouse could not answer');
    const { columns = [], rows = [] } = job;
    return rows.map(
      (row) =>
        Object.fromEntries(
          columns.map((column, index) => [column, row[index]]),
        ) as unknown as DataWarehouseRecords[R],
    );
  }`;

export default {
  name: 'data-warehouse',
  what: 'the data warehouse',
  about:
    'Counts what happened, over years and across everything a client runs.',
  style: { names: 'snake', words: 'snake', date: 'iso' },
  dialect: {
    about:
      'Doesn’t answer at once. We hand in a question, look again a little later each time,\n * and get a table: the names of the columns, and rows without names.',
    address: 'https://warehouse.invalid/v1',
    top: `const FIRST_LOOK = 50;
/** Together about thirteen seconds. */
const MOST_LOOKS = 8;

interface Job {
  readonly id: string;
  readonly state: 'RUNNING' | 'DONE' | 'FAILED';
  readonly columns?: readonly string[];
  readonly rows?: readonly (readonly unknown[])[];
}`,
    headers: 'Authorization: `Bearer ${this.reach.key}`',
    sentHeaders: "{ authorization: 'Bearer secret' }",
    all: 'return this.query<R>(`select * from ${resource}`);',
    one: 'const [found] = await this.query<R>(`select * from ${resource} where id = :id`, { id });\n    return found;',
    pathMethod: false,
    members: POLL,
    waitFor: "Number(response.headers.get('Retry-After') ?? 1) * 1000",
    busyHeaders: "{ 'Retry-After': '3' }",
    waited: '3000',
    problemType: '{ reason?: string }',
    problem: 'answer.reason',
    allowed: "request.headers.get('Authorization') === `Bearer ${DEMO_KEY}`",
    refusal: '{ reason: message }',
    helpers: `
/** The two questions our client asks: everything, or one by its id. */
const STATEMENT = /^select \\* from (\\w+)( where id = :id)?$/;

interface Question {
  readonly statement: string;
  readonly parameters: Readonly<Record<string, string>>;
}`,
    standInFields:
      '/** What was asked, until somebody fetches the answer. */\n  private readonly jobs = new Map<string, Question>();\n  private last = 0;',
    answer: `if (!shelf || resource !== 'jobs') return refuse(404, 'There is nothing here');
    if (!id) {
      const question = (await request.json()) as Question;
      if (!KINDS[STATEMENT.exec(question.statement)?.[1] ?? '']) return refuse(400, 'Nobody understands this question');
      const job = \`job-\${++this.last}\`;
      this.jobs.set(job, question);
      return Response.json({ id: job, state: 'RUNNING' }, { status: 202 });
    }
    const question = this.jobs.get(id);
    const [, table = '', byId] = STATEMENT.exec(question?.statement ?? '') ?? [];
    const kind = KINDS[table];
    if (!question || !kind) return refuse(404, \`There is no job \${id}\`);
    this.jobs.delete(id);
    const all = [...this.rowsOf(shelf, table, kind).values()];
    const rows = byId ? all.filter((row) => row.id === question.parameters['id']) : all;
    const columns = Object.keys(all[0] ?? {});
    return Response.json({
      id,
      state: 'DONE',
      columns,
      rows: rows.map((row) => columns.map((column) => (row as unknown as Record<string, unknown>)[column])),
    });`,
    emptyPage:
      "Response.json({ id: 'job-1', state: 'DONE', columns: [], rows: [] })",
  },
  tests: `
  it('looks again, a little later each time, until the answer is there', async () => {
    const running = () => Response.json({ id: 'job-7', state: 'RUNNING' });
    const { account, requests, waits } = setup(
      running(),
      running(),
      Response.json({ id: 'job-7', state: 'DONE', columns: ['id', 'label'], rows: [['m1', 'Visits']] }),
    );

    expect(await account.all('metrics')).toEqual([{ id: 'm1', label: 'Visits' }]);
    expect(waits).toEqual([50, 100]);
    expect(requests[2].url).toBe('https://warehouse.invalid/v1/harbour/jobs/job-7');
  });

  it('gives up when it takes too long', async () => {
    const { account } = setup(
      ...Array.from({ length: 9 }, () => Response.json({ id: 'job-7', state: 'RUNNING' })),
    );

    await expect(account.all('metrics')).rejects.toMatchObject({ status: 503 });
  });
`,
  resources: [
    {
      entity: 'metric',
      path: 'metrics',
      record: 'MetricRow',
      prefix: 'm',
      about: 'A number, and how it got there.',
      cannot: ['create', 'change', 'remove'],
      note: 'What was counted can only be read.',
      renames: {
        name: 'metric',
        label: 'metric_label',
        group: 'subject',
        explanation: 'definition',
        unit: 'unit_type',
        value: 'current_value',
        before: 'previous_value',
        target: 'target_value',
        period: 'grain',
        goodWhen: 'good_direction',
        points: 'series',
        measuredAt: 'computed_at',
        'points.at': 'bucket',
      },
      over: 'METRICS.flatMap((metric) => PERIODS.map((period) => ({ metric, period })))',
      item: '{ metric, period }',
      idOf: '`m${index + 1}`',
      before: `const [name, label, group, unit, low, high, goodWhen] = metric;
    let value = chance.between(low, high);
    const points = Array.from({ length: 12 }, (_, step) => {
      value = Math.max(0, Math.round(value * (0.9 + chance.next() * 0.22) * 10) / 10);
      return { at: at((step - 11) * DAYS[period]), value };
    });`,
      constants: `const METRICS = [
  ['visits', 'Visits', 'traffic', 'count', 900, 9_000, 'up'],
  ['searches', 'Searches', 'traffic', 'count', 700, 7_000, 'up'],
  ['saved', 'Listings saved', 'traffic', 'count', 60, 900, 'up'],
  ['orders', 'Orders', 'sales', 'count', 20, 400, 'up'],
  ['revenue', 'Revenue', 'sales', 'money', 4_000, 90_000, 'up'],
  ['conversion', 'Visits that end in an order', 'sales', 'percent', 1, 6, 'up'],
  ['offers', 'Offers made', 'sales', 'count', 10, 160, 'up'],
  ['new-listings', 'New listings', 'supply', 'count', 30, 600, 'up'],
  ['active-sellers', 'Active sellers', 'supply', 'count', 40, 60, 'up'],
  ['first-answer', 'Time to the first answer', 'service', 'seconds', 900, 9_000, 'down'],
  ['open-cases', 'Open cases', 'service', 'count', 3, 60, 'down'],
  ['returns', 'Orders sent back', 'service', 'percent', 1, 9, 'down'],
  ['ad-clicks', 'Clicks on ads', 'advertising', 'count', 40, 2_000, 'up'],
  ['ad-spend', 'Spent on ads', 'advertising', 'money', 200, 6_000, 'up'],
] as const;
const PERIODS = ['day', 'week', 'month', 'quarter'] as const;
const DAYS = { day: 1, week: 7, month: 30, quarter: 91 };`,
      seed: {
        name: '`${name}-per-${period}`',
        label: 'label',
        group: 'group',
        explanation:
          '`${label}, counted once per ${period}. Cancelled ones don’t count.`',
        unit: 'unit',
        value: 'points[11].value',
        before: 'points[10].value',
        target: 'chance.happens(0.5) ? Math.round(high * 1.1) : undefined',
        period: 'period',
        goodWhen: 'goodWhen',
        points: 'points',
        measuredAt: 'at(0)',
      },
    },
  ],
};
