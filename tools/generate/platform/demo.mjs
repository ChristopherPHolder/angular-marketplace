/** What is special about each of them in the demo, like ../sources/demo-entities.mjs. */
const MODEL = (thing) => `@marketplace/entities/${thing}/model`;

export const PLATFORM_DEMO_ENTITIES = {
  workflow: {
    few: true,
    make: `return WORLD_WORKFLOWS.map(({ runs, version, status, ...one }) => {
      const ownerId = OWNERS[one.team];
      const changed = chance.between(1, 40);
      const [last] = runDays({ id: one.id, runs }, 1);
      return {
        ...one,
        status,
        version,
        ownerId,
        limitPerHour: chance.pick([30, 60, 100]),
        versions: count(version, (number) => ({
          number,
          note: number === 1 ? 'The first one' : chance.pick(NOTES),
          publishedById: ownerId,
          publishedByName: demo.nameOf('user', ownerId),
          publishedAt: demo.at(-(changed + (version - number) * 34)),
          // Older ones only differ in what they were called for: the demo starts with one definition each.
          definition: one.definition,
        })),
        runs: runs * (3 + (changed % 5)),
        successRate: runs ? chance.pick([100, 99, 98, 97, 96, 91, 84]) : 0,
        lastRunAt: last === undefined ? undefined : demo.at(-last),
        updatedAt: demo.at(-changed),
      };
    });`,
    before: `/** Somebody of the staff looks after what each team needs. */
    const OWNERS = { orders: 'demo:3', stock: 'demo:27', customers: 'demo:3', money: 'demo:54', content: 'demo:27' };
    const NOTES = ['A higher limit', 'Asks somebody, too', 'Nicer words', 'Fewer steps'];`,
    from: ['WORLD_WORKFLOWS', 'runDays'],
    uses: ['workflowProblem'],
    problem: 'workflowProblem(after)',
    draft: { name: 'Say hello', kind: 'flow', team: 'customers', ownerId: 'demo:3', definition: { steps: [], links: [] }, limitPerHour: 30, minutesSaved: 2 },
    expects: { version: 0, runs: 0 },
    tests: `
  it('is only switched on once it was published', async () => {
    const source = setup();
    const { id } = await source.create(draft);

    await expect(source.change(id, { status: 'on' })).rejects.toMatchObject({ status: 409 });
  });`,
  },

  'workflow-run': {
    make: `const now = demo.now();
    const all = WORLD_WORKFLOWS.filter(({ kind, runs }) => kind === 'flow' && runs > 0).flatMap((workflow) => {
      const trigger = workflow.trigger ?? 'by-hand';
      return runDays(workflow, Math.min(12, workflow.runs)).map((day, index) => {
        const { values, daysAgo = day, ...about } = whatHappened(trigger, index, demo, chance);
        const startedAt = demo.at(-daysAgo);
        return {
          workflowId: workflow.id,
          version: workflow.version,
          startedBy: trigger,
          ...about,
          isTest: false,
          depth: 0,
          startedAt,
          ...walk(workflow, values, new Date(startedAt), now, chance),
        };
      });
    });
    return all
      .sort((one, other) => one.startedAt.localeCompare(other.startedAt))
      .map((run, index) => ({ ...run, id: \`demo:\${index + 1}\`, number: \`R-\${5_001 + index}\` }));`,
    from: ['WORLD_WORKFLOWS', 'runDays'],
    types: [`import { walk } from './walk';`, `import { whatHappened } from './what-happened';`],
    begin: { number: '`R-${5_000 + number}`' },
    draft: { workflowId: 'demo:1', startedBy: 'order.placed', isTest: false },
    tests: `
  it('tells the whole way of a run, one step after the other', async () => {
    const { items } = await setup().list({ pageSize: 200 });

    for (const { steps, status, values } of items) {
      expect(steps[0].type).toBe('trigger');
      const text = JSON.stringify(steps.map(({ input }) => input));
      expect(text, JSON.stringify(values)).not.toMatch(/\\{\\w+\\}/);
      const last = steps[steps.length - 1];
      expect(['running', 'waiting', 'failed'].includes(status) ? last.result : 'done').toBe(status === 'done' ? 'done' : status);
    }
    expect(new Set(items.map(({ status }) => status)).size).toBeGreaterThan(2);
  });`,
  },
};
