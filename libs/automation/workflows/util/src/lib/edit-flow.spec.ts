import { checkFlow } from './check-flow';
import { compareFlows } from './compare-flows';
import { stepSummary, stepTitle } from './describe-step';
import {
  addStep,
  arrange,
  canConnect,
  changeStep,
  connect,
  disconnect,
  nextStepId,
  removeStep,
} from './edit-flow';
import { Flow, stepAfter, stepOf } from './flow';
import { largeOrders, link } from './testing/flow.mother';
import { valuesAbout } from './flow-values';

const after = (flow: Flow, from: string, port = 'next') =>
  stepAfter(flow, from, port)?.id;

describe('changing a flow', () => {
  it('puts a step between two others', () => {
    const flow = addStep(
      largeOrders,
      { type: 'wait' },
      { from: 's2', port: 'yes' },
    );

    expect(nextStepId(largeOrders)).toBe('s7');
    expect([after(flow, 's2', 'yes'), after(flow, 's7')]).toEqual(['s7', 's3']);
    expect(flow.links).toHaveLength(largeOrders.links.length + 1);
  });

  it('adds one at an open end, or somewhere on its own', () => {
    const behind = addStep(
      largeOrders,
      { type: 'end' },
      { from: 's4', port: 'next' },
    );

    expect(after(behind, 's4')).toBe('s7');
    expect(addStep(largeOrders, { type: 'end' }).links).toEqual(
      largeOrders.links,
    );
  });

  it('closes the gap when a step is taken out', () => {
    const flow = removeStep(largeOrders, 's3');

    expect(after(flow, 's2', 'yes')).toBe('s4');
    expect(stepOf(flow, 's3')).toBeUndefined();
    expect(checkFlow(flow)).toMatchObject([
      { stepId: 's5', text: 'Nothing leads here' },
    ]);
  });

  it('never uses the id of a removed step again', () => {
    expect(nextStepId(removeStep(largeOrders, 's6'))).toBe('s7');
  });

  it('forgets ways out that no longer exist', () => {
    const flow = changeStep(largeOrders, 's2', {
      type: 'branch',
      settings: { field: 'deliveryMode', cases: ['parcel'] },
    });

    expect(flow.links.filter(({ from }) => from === 's2')).toEqual([]);
  });

  it('draws no line that leads back', () => {
    expect(canConnect(largeOrders, link('s4 next s2'))).toBe(false);
    expect(canConnect(largeOrders, link('s4 next s4'))).toBe(false);
    expect(canConnect(largeOrders, link('s4 next s1'))).toBe(false);
    expect(connect(largeOrders, link('s4 next s2'))).toBe(largeOrders);
  });

  it('gives a way out one place to lead to', () => {
    const flow = connect(largeOrders, link('s2 no s5'));

    expect(after(flow, 's2', 'no')).toBe('s5');
    expect(flow.links).toHaveLength(largeOrders.links.length);
    expect(
      after(disconnect(flow, { from: 's2', port: 'no' }), 's2', 'no'),
    ).toBeUndefined();
  });

  it('tidies up without anything lying on something else', () => {
    const { steps } = arrange(largeOrders);
    const places = steps.map(({ x, y }) => `${x}/${y}`);
    const at = (id: string) => stepOf({ ...largeOrders, steps }, id);

    expect(new Set(places).size).toBe(steps.length);
    expect(at('s2')?.y).toBeGreaterThan(at('s1')?.y ?? 0);
    expect(at('s4')?.y).toBe(at('s5')?.y);
    expect(at('s4')?.x).toBeLessThan(at('s5')?.x ?? 0);
  });

  it('tidies up a circle, too', () => {
    const round = {
      ...largeOrders,
      links: [...largeOrders.links, link('s4 next s2')],
    };

    expect(arrange(round).steps).toHaveLength(6);
  });
});

describe(compareFlows, () => {
  it('says what changed, not where it lies now', () => {
    expect(compareFlows(largeOrders, arrange(largeOrders))).toEqual([]);

    const rules = [{ field: 'total', is: 'more', value: 900 }];
    const changed = changeStep(removeStep(largeOrders, 's6'), 's2', {
      settings: { match: 'all', rules },
    });
    const flow = addStep(
      changed,
      { type: 'end' },
      { from: 's4', port: 'next' },
    );

    expect(
      compareFlows(largeOrders, flow).map(
        ({ step, kind }) => `${step.id} ${kind}`,
      ),
    ).toEqual(['s2 changed', 's4 moved', 's7 added', 's6 removed']);
    expect(compareFlows(largeOrders, flow)[0].settings).toMatchObject([
      { name: 'rules', after: rules },
    ]);
  });
});

describe('what a step says about itself', () => {
  const [start, condition, , task, cancel] = largeOrders.steps;

  it('is called what it does until somebody gives it a name', () => {
    expect([start, condition, task].map(stepTitle)).toEqual([
      'An order was placed',
      'Condition',
      'Hand out a task',
    ]);
    expect(stepTitle({ ...task, name: 'Have a look' })).toBe('Have a look');
  });

  it('shows the settings that matter', () => {
    expect(stepSummary(condition, valuesAbout('order'))).toEqual({
      text: '{field} {is} {value}',
      values: { field: 'Total', is: 'is more than', value: '500' },
    });
    expect(stepSummary(task)).toEqual({ text: 'Look at {number}' });
    expect(stepSummary(cancel)).toEqual({ text: 'Cancelled' });
    expect(
      stepSummary({
        ...start,
        type: 'wait',
        settings: { amount: 3, unit: 'days' },
      }),
    ).toEqual({
      text: '{count} days',
      values: { count: 3 },
    });
  });
});
