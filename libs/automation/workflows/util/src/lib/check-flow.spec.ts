import { Flow, FlowStep } from './flow';
import { checkFlow, isFlowReady, valuesAt } from './check-flow';
import { largeOrders, link, step } from './testing/flow.mother';

const textsOf = (flow: Flow, around = {}) =>
  checkFlow(flow, around).map(({ stepId = '-', text }) => `${stepId}: ${text}`);
const withStep = (id: string, changes: Partial<FlowStep>): Flow => ({
  ...largeOrders,
  steps: largeOrders.steps.map((one) =>
    one.id === id ? { ...one, ...changes } : one,
  ),
});

describe(checkFlow, () => {
  it('finds nothing wrong with one that works', () => {
    expect(checkFlow(largeOrders)).toEqual([]);
    expect(isFlowReady([])).toBe(true);
  });

  it('wants one start and something to do', () => {
    expect(textsOf({ steps: [], links: [] })).toEqual([
      '-: Say what it starts with',
    ]);
    expect(textsOf({ steps: [largeOrders.steps[0]], links: [] })).toEqual([
      '-: It doesn’t do anything yet',
    ]);
    const two = {
      ...largeOrders,
      steps: [...largeOrders.steps, step('s7', 'trigger', { uses: 'by-hand' })],
    };
    expect(textsOf(two)).toEqual(['s7: It can only start with one thing']);
  });

  it('finds steps nobody gets to, and ways that end without saying so', () => {
    const { steps, links } = largeOrders;
    const cut = {
      steps,
      links: links.filter(({ port }) => port !== 'declined'),
    };

    expect(checkFlow(cut)).toEqual([
      {
        stepId: 's3',
        level: 'hint',
        text: 'Nothing happens after “{way}”',
        values: { way: 'Declined' },
      },
      { stepId: 's5', level: 'error', text: 'Nothing leads here' },
    ]);
  });

  it('never lets a workflow go round in circles', () => {
    const round = {
      ...largeOrders,
      links: [...largeOrders.links, link('s4 next s2')],
    };

    expect(textsOf(round)).toEqual([
      's2: This leads back to itself',
      's3: This leads back to itself',
      's4: This leads back to itself',
    ]);
  });

  it('refuses to start itself, and warns when it could happen on the way', () => {
    const self = withStep('s4', {
      uses: 'workflow.start',
      settings: { workflowId: 'demo:1' },
    });
    const cancelled = withStep('s1', { uses: 'order.cancelled' });

    expect(textsOf(self, { id: 'demo:1' })).toEqual([
      's4: It can’t start itself',
    ]);
    expect(textsOf(self, { id: 'demo:2', workflows: ['demo:3'] })).toEqual([
      's4: This workflow doesn’t exist any more',
    ]);
    const problems = checkFlow(cancelled);
    expect(problems).toMatchObject([{ stepId: 's5', level: 'hint' }]);
    expect(isFlowReady(problems)).toBe(true);
  });

  it('checks what each step was told', () => {
    const wrong = (id: string, settings: FlowStep['settings']) =>
      textsOf(withStep(id, { settings }), { approvals: ['demo:7'] });

    expect(wrong('s2', {})).toEqual(['s2: Say what has to be true']);
    expect(
      wrong('s2', { rules: [{ field: 'stars', is: 'more', value: 1 }] }),
    ).toEqual(['s2: Nobody knows “{name}” here']);
    expect(
      wrong('s2', { rules: [{ field: 'total', is: 'contains', value: 'a' }] }),
    ).toEqual(['s2: “{name}” can’t be compared like this']);
    expect(wrong('s3', { chainId: 'demo:9' })).toEqual([
      's3: Choose who has to approve it',
    ]);
    expect(
      wrong('s4', {
        title: 'Ask {sender}',
        kind: 'other',
        priority: 'low',
        dueInDays: 400,
      }),
    ).toEqual(['s4: Enter {max} or less', 's4: Nobody knows “{name}” here']);
  });

  it('only offers what fits what it is about', () => {
    const review = withStep('s1', { uses: 'review.posted' });

    expect(textsOf(review)).toContain(
      's5: This doesn’t fit what the workflow is about',
    );
  });

  it('does not wait forever', () => {
    const waiting = (settings: FlowStep['settings']) =>
      textsOf(withStep('s6', { type: 'wait', settings }));

    expect(waiting({ amount: 2, unit: 'days' })).toEqual([]);
    expect(waiting({ amount: 100, unit: 'days' })).toEqual([
      's6: Nothing waits for longer than 90 days',
    ]);
    expect(waiting({ amount: 0, unit: 'days' })).toEqual([
      's6: Say how long to wait',
    ]);
  });
});

describe(valuesAt, () => {
  const tables = {
    'demo:4': [
      {
        name: 'discount',
        label: 'Discount',
        type: 'number' as const,
        example: 5,
      },
    ],
  };
  const flow = {
    steps: [
      step('s1', 'trigger', { uses: 'review.posted' }),
      step('s2', 'table', { settings: { tableId: 'demo:4' } }),
      step('s3', 'action', { uses: 'promotion.create' }),
      step('s4', 'end'),
    ],
    links: ['s1 next s2', 's2 next s3', 's3 next s4'].map(link),
  };
  const namesAt = (id: string) =>
    valuesAt(flow, id, { tables }).map(({ name }) => name);

  it('knows more with every step on the way', () => {
    expect(namesAt('s1')).toEqual([]);
    expect(namesAt('s2')).toContain('rating');
    expect(namesAt('s2')).not.toContain('discount');
    expect(namesAt('s3')).toContain('discount');
    expect(namesAt('s4')).toContain('voucher');
  });
});
