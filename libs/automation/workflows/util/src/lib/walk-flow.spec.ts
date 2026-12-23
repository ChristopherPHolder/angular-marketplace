import { FlowStep, readFlow, stepOf } from './flow';
import { exampleValues, fillIn, readValues, valuesAbout } from './flow-values';
import { areMet, isMet } from './conditions';
import { largeOrders, link, step } from './testing/flow.mother';
import { tryFlow } from './walk-flow';

const wayOf = (values: Parameters<typeof tryFlow>[1], options = {}) =>
  tryFlow(largeOrders, values, options).map((one) => one.step.id);

describe(tryFlow, () => {
  it('goes the way the values lead', () => {
    expect(wayOf({ total: 640, number: 'A-1' })).toEqual([
      's1',
      's2',
      's3',
      's4',
    ]);
    expect(wayOf({ total: 20 })).toEqual(['s1', 's2', 's6']);
  });

  it('shows what it would really say', () => {
    const [, , , task] = tryFlow(largeOrders, { total: 640, number: 'A-1' });

    expect(task).toMatchObject({
      input: { title: 'Look at A-1' },
      output: { task: 'demo:141' },
    });
  });

  it('follows what somebody decides on the way', () => {
    expect(wayOf({ total: 640 }, { answers: { s3: 'declined' } })).toEqual([
      's1',
      's2',
      's3',
      's5',
    ]);
  });

  it('goes on with what a decision table answers, and stops without an answer', () => {
    const flow = {
      steps: [
        step('s1', 'trigger', { uses: 'by-hand' }),
        step('s2', 'table', { settings: { tableId: 'demo:4' } }),
        step('s3', 'branch', {
          settings: { field: 'way', cases: ['fast', 'slow'] },
        }),
        step('s4', 'end'),
        step('s5', 'end'),
      ],
      links: ['s1 next s2', 's2 next s3', 's3 slow s4', 's3 other s5'].map(
        link,
      ),
    };
    const last = (way?: string) =>
      tryFlow(flow, {}, { decide: () => (way ? { way } : undefined) }).at(-1);

    expect(last('slow')?.step.id).toBe('s4');
    expect(last('by boat')?.step.id).toBe('s5');
    expect(last()).toMatchObject({ step: { id: 's2' }, result: 'stopped' });
  });

  it('ends even when somebody drew a circle', () => {
    const round = {
      ...largeOrders,
      links: [...largeOrders.links, link('s4 next s2')],
    };

    expect(tryFlow(round, { total: 640 })).toHaveLength(4);
  });
});

describe('conditions', () => {
  const now = new Date('2026-03-09T12:00:00Z');

  it.each([
    ['more', 500, 640, true],
    ['more', 640, 640, false],
    ['less', 500, 20, true],
    ['equal', 'Ada field', ' ada Field', true],
    ['different', 'Milo', 'Ada', true],
    ['contains', 'TABLE', 'Oak table', true],
    ['contains', '', 'Oak table', false],
    ['older', 7, '2026-03-01T12:00:00Z', true],
    ['newer', 7, '2026-03-01T12:00:00Z', false],
    ['older', 7, 'yesterday', false],
  ] as const)('%s %s fits %s: %s', (is, value, known, expected) => {
    expect(isMet({ field: 'it', is, value }, { it: known }, now)).toBe(
      expected,
    );
  });

  it('takes what nobody knows for missing, and never for more or less', () => {
    const fits = (is: 'missing' | 'no' | 'less' | 'equal') =>
      isMet({ field: 'note', is, value: 5 }, {});

    expect([fits('missing'), fits('no'), fits('less'), fits('equal')]).toEqual([
      true,
      true,
      false,
      false,
    ]);
    expect(isMet({ field: 'constructor', is: 'missing' }, {})).toBe(true);
  });

  it('is never met without a line', () => {
    expect(areMet({ match: 'all', rules: [] }, {})).toBe(false);
    const rules = [
      { field: 'a', is: 'yes' as const },
      { field: 'b', is: 'yes' as const },
    ];
    expect(areMet({ match: 'any', rules }, { a: true, b: false })).toBe(true);
    expect(areMet({ match: 'all', rules }, { a: true, b: false })).toBe(false);
  });
});

describe('values', () => {
  it('takes only what a workflow may know out of an order', () => {
    const order = {
      number: 'A-1',
      total: { amount: 12 },
      lines: [{}, {}],
      addressName: 'Home',
      note: null,
    };

    expect(readValues(valuesAbout('order'), order)).toEqual({
      number: 'A-1',
      total: 12,
      lines: 2,
    });
    expect(exampleValues(valuesAbout('order'))).toMatchObject({ total: 640 });
  });

  it('leaves what nobody knows in the text', () => {
    expect(fillIn('{number} for {who}, {toString}', { number: 7 })).toBe(
      '7 for {who}, {toString}',
    );
  });
});

describe(readFlow, () => {
  it('opens whatever was kept, without the parts that make no sense', () => {
    const broken = {
      steps: [
        { id: 's1', type: 'trigger', x: 'left' },
        { id: 's1', type: 'end' },
        { type: 'end' },
        { id: 's2', type: 'magic' },
        null,
      ],
      links: [link('s1 next s2'), { from: 's1' }],
    };

    expect(readFlow(broken)).toEqual({
      steps: [
        {
          id: 's1',
          type: 'trigger',
          settings: {},
          x: 0,
          y: 0,
        } satisfies FlowStep,
      ],
      links: [],
    });
    expect(readFlow(undefined)).toEqual({ steps: [], links: [] });
    expect(stepOf(readFlow(largeOrders), 's3')?.settings).toEqual({
      chainId: 'demo:7',
    });
  });
});
