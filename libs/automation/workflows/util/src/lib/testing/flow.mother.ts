import type { FlowLink, FlowStep, FlowStepType } from '../flow';

/** For the specs in here. Others take a workflow from its own mother. */
export const step = (
  id: string,
  type: FlowStepType,
  more: Partial<FlowStep> = {},
): FlowStep => ({ id, type, settings: {}, x: 0, y: 0, ...more });

/** `link('s1 yes s2')` */
export const link = (text: string): FlowLink => {
  const [from, port, to] = text.split(' ');
  return { from, port, to };
};

const TASK = {
  title: 'Look at {number}',
  kind: 'other',
  priority: 'high',
  dueInDays: 1,
};

/** Large orders are looked at. When nobody wants them, they are cancelled. */
export const largeOrders = {
  steps: [
    step('s1', 'trigger', { uses: 'order.placed' }),
    step('s2', 'condition', {
      settings: {
        match: 'all',
        rules: [{ field: 'total', is: 'more', value: 500 }],
      },
    }),
    step('s3', 'approval', { settings: { chainId: 'demo:7' } }),
    step('s4', 'action', { uses: 'task.start', settings: TASK }),
    step('s5', 'action', {
      uses: 'order.change',
      settings: { status: 'cancelled' },
    }),
    step('s6', 'end'),
  ],
  links: [
    's1 next s2',
    's2 yes s3',
    's2 no s6',
    's3 approved s4',
    's3 declined s5',
  ].map(link),
};
