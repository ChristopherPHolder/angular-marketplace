import type { FlowStep } from '@marketplace/automation/workflows/util';
import { StepChoices, answersOf, stepForm, stepFrom } from './step-form';

const choices: StepChoices = {
  known: [
    {
      name: 'deliveryMode',
      label: 'How it gets there',
      type: 'choice',
      example: 'parcel',
      options: [{ value: 'freight', label: 'Freight' }],
    },
    { name: 'sellerName', label: 'Seller', type: 'text', example: 'Harbour' },
    { name: 'total', label: 'Total', type: 'money', example: 640 },
  ],
  triggers: [
    { name: 'order.placed', label: 'An order was placed', about: 'order' },
    { name: 'schedule', label: 'At a certain time' },
  ],
  actions: [],
  colleagues: [{ value: 'demo:27', label: 'Tarek Moss' }],
  chains: [],
  tables: [],
  workflows: [],
};
const step = (more: Partial<FlowStep>): FlowStep => ({
  id: 's1',
  type: 'action',
  settings: {},
  x: 0,
  y: 0,
  ...more,
});
const namesOf = (one: FlowStep) =>
  stepForm(one, choices).fields.map(({ name }) => name);

describe(stepForm, () => {
  it('asks when, only for what starts at a certain time', () => {
    const start = step({ type: 'trigger', uses: 'schedule' });

    expect(namesOf({ ...start, settings: { every: 'week' } })).toEqual([
      'stepUses',
      'every',
      'days',
      'at',
      'stepName',
    ]);
    expect(namesOf({ ...start, uses: 'order.placed' })).toEqual([
      'stepUses',
      'stepName',
    ]);
  });

  it('lets somebody pick a colleague by name', () => {
    const { fields } = stepForm(step({ uses: 'notification.send' }), choices);

    expect(fields).toContainEqual(
      expect.objectContaining({
        name: 'recipientId',
        type: 'choice',
        options: [{ value: 'demo:27', label: 'Tarek Moss' }],
      }),
    );
  });

  it('tells apart only what has names', () => {
    const [field] = stepForm(step({ type: 'branch' }), choices).fields;

    expect(field.options?.map(({ value }) => value)).toEqual([
      'deliveryMode',
      'sellerName',
    ]);
  });
});

describe(stepFrom, () => {
  it('reads one case from each line', () => {
    const branch = step({ type: 'branch', settings: { field: 'sellerName' } });

    const { settings } = stepFrom(branch, {
      field: 'sellerName',
      cases: 'Harbour\n\n Mill \nHarbour',
    });

    expect(settings).toEqual({
      field: 'sellerName',
      cases: ['Harbour', 'Mill'],
    });
  });

  it('forgets the cases of something else', () => {
    const branch = step({ type: 'branch', settings: { field: 'sellerName' } });

    const { settings } = stepFrom(branch, {
      field: 'deliveryMode',
      cases: 'Harbour',
    });

    expect(settings).toEqual({ field: 'deliveryMode' });
  });

  it('keeps what another action asks as well', () => {
    const { uses, settings } = stepFrom(step({ uses: 'case.open' }), {
      stepUses: 'message.start',
      subject: 'Your order',
      priority: 'urgent',
    });

    expect(uses).toBe('message.start');
    expect(settings).toEqual({ subject: 'Your order' });
  });

  it('gives a schedule everything it needs at once', () => {
    const { settings } = stepFrom(step({ type: 'trigger' }), {
      stepUses: 'schedule',
    });

    expect(settings).toMatchObject({ every: 'day', at: '08:00' });
  });
});

describe(answersOf, () => {
  it('brings days back as the form knows them', () => {
    const start = step({
      type: 'trigger',
      uses: 'schedule',
      settings: { every: 'week', days: [1, 4] },
    });

    expect(answersOf(start, stepForm(start, choices))).toMatchObject({
      days: ['1', '4'],
      at: '08:00',
    });
  });
});
