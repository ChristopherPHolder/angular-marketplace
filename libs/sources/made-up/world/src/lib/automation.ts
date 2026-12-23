/** What runs by itself in the made-up company, for whoever keeps workflows and whoever keeps their runs. */
export interface WorldWorkflow {
  readonly id: string;
  readonly name: string;
  readonly kind: 'flow' | 'approval' | 'table' | 'data-flow' | 'assistant';
  readonly team: 'orders' | 'stock' | 'customers' | 'money' | 'content';
  readonly status: 'draft' | 'on' | 'paused' | 'archived';
  readonly purpose: string;
  readonly trigger?: string;
  readonly minutesSaved: number;
  /** How many times it changed. Zero was never published. */
  readonly version: number;
  /** How many runs a month. */
  readonly runs: number;
  readonly definition: Readonly<Record<string, unknown>>;
}

interface Step {
  readonly id: string;
  readonly type: string;
  readonly uses?: string;
  readonly settings: Readonly<Record<string, unknown>>;
  readonly x: number;
  readonly y: number;
}
type Settings = Readonly<Record<string, unknown>>;

/** `column` and `row` on the canvas. */
const step = (
  id: string,
  type: string,
  [column, row]: readonly [number, number],
  settings: Settings = {},
  uses?: string,
): Step => ({
  id,
  type,
  settings,
  x: column * 288,
  y: row * 160,
  ...(uses ? { uses } : {}),
});
const start = (topic: string, settings?: Settings) =>
  step('s1', 'trigger', [0, 0], settings, topic);
const flow = (steps: readonly Step[], ...links: readonly string[]) => ({
  steps,
  links: links.map((link) => {
    const [from, port, to] = link.split(' ');
    return { from, port, to };
  }),
});
const only = (field: string, is: string, value?: string | number) => ({
  match: 'all',
  rules: [{ field, is, ...(value === undefined ? {} : { value }) }],
});
const task = (
  title: string,
  kind: string,
  priority: string,
  dueInDays: number,
  note?: string,
) => ({
  title,
  kind,
  priority,
  dueInDays,
  ...(note ? { note } : {}),
});
const tell = (
  title: string,
  text: string,
  tone = 'neutral',
  recipientId = 'demo:3',
) => ({ recipientId, title, text, tone });
const write = (to: 'customer' | 'seller', subject: string, text: string) => ({
  to,
  subject,
  text,
});

const FLOWS: readonly Omit<WorldWorkflow, 'id' | 'kind'>[] = [
  {
    name: 'Check large orders',
    team: 'orders',
    status: 'on',
    trigger: 'order.placed',
    version: 3,
    runs: 140,
    minutesSaved: 6,
    purpose: 'Somebody looks at every order above a limit before it goes out.',
    definition: flow(
      [
        start('order.placed'),
        step('s2', 'condition', [0, 1], only('total', 'more', 500)),
        step('s3', 'approval', [-0.5, 2], { chainId: 'demo:17' }),
        step(
          's4',
          'action',
          [-1, 3],
          task('Pack {number} with care', 'prepare', 'high', 1),
          'task.start',
        ),
        step('s5', 'action', [0, 3], { status: 'cancelled' }, 'order.change'),
        step('s6', 'end', [1, 2]),
      ],
      's1 next s2',
      's2 yes s3',
      's2 no s6',
      's3 approved s4',
      's3 declined s5',
    ),
  },
  {
    name: 'Reorder what runs low',
    team: 'stock',
    status: 'on',
    trigger: 'stock.low',
    version: 2,
    runs: 38,
    minutesSaved: 12,
    purpose: 'Nobody has to watch the shelves.',
    definition: flow(
      [
        start('stock.low'),
        step('s2', 'condition', [0, 1], only('quantity', 'less', 2)),
        step(
          's3',
          'action',
          [-0.5, 2],
          tell(
            'Nearly nothing left',
            '{itemName} at {placeName}: {quantity} left.',
            'danger',
          ),
          'notification.send',
        ),
        step(
          's4',
          'action',
          [0.5, 3],
          task('Order {itemName}, up to {reorderTo}', 'other', 'high', 1),
          'task.start',
        ),
      ],
      's1 next s2',
      's2 yes s3',
      's2 no s4',
      's3 next s4',
    ),
  },
  {
    name: 'Thank a customer',
    team: 'customers',
    status: 'on',
    trigger: 'order.placed',
    version: 4,
    runs: 140,
    minutesSaved: 4,
    purpose: 'Two weeks later they get a voucher for the next time.',
    definition: flow(
      [
        start('order.placed'),
        step('s2', 'condition', [0, 1], only('total', 'more', 100)),
        step('s3', 'wait', [-0.5, 2], {
          for: 'time',
          amount: 14,
          unit: 'days',
        }),
        step(
          's4',
          'action',
          [-0.5, 3],
          { name: 'Thank you, {buyerName}', percentage: 10, days: 60 },
          'promotion.create',
        ),
        step(
          's5',
          'action',
          [-0.5, 4],
          write(
            'customer',
            'Thank you',
            'Hello {buyerName}, here is something for the next time: {voucher}',
          ),
          'message.start',
        ),
        step('s6', 'end', [0.5, 2]),
      ],
      's1 next s2',
      's2 yes s3',
      's2 no s6',
      's3 next s4',
      's4 next s5',
    ),
  },
  {
    name: 'Answer bad reviews in time',
    team: 'customers',
    status: 'on',
    trigger: 'review.posted',
    version: 2,
    runs: 61,
    minutesSaved: 5,
    purpose: 'Somebody calls before others read it.',
    definition: flow(
      [
        start('review.posted'),
        step('s2', 'condition', [0, 1], {
          match: 'all',
          rules: [
            { field: 'rating', is: 'less', value: 3 },
            { field: 'verified', is: 'yes' },
          ],
        }),
        step(
          's3',
          'action',
          [-0.5, 2],
          {
            subject: '{rating} stars for {listingName}',
            text: '{authorName} wrote: {text}',
            priority: 'urgent',
          },
          'case.open',
        ),
        step('s4', 'end', [0.5, 2]),
      ],
      's1 next s2',
      's2 yes s3',
      's2 no s4',
    ),
  },
  {
    name: 'Sort problems by reason',
    team: 'customers',
    status: 'on',
    trigger: 'claim.opened',
    version: 5,
    runs: 24,
    minutesSaved: 9,
    purpose:
      'What never arrived is somebody else’s job than what arrived broken.',
    definition: flow(
      [
        start('claim.opened'),
        step('s2', 'branch', [0, 1], {
          field: 'reason',
          cases: ['not-arrived', 'damaged'],
        }),
        step(
          's3',
          'action',
          [-1, 2],
          task('Find the parcel of {orderName}', 'follow-up', 'high', 1),
          'task.start',
        ),
        step(
          's4',
          'action',
          [0, 2],
          write(
            'customer',
            'We are sorry',
            'Please send us a picture of the damage to {orderName}.',
          ),
          'message.start',
        ),
        step(
          's5',
          'action',
          [1, 2],
          task('Read “{subject}”', 'follow-up', 'normal', 3),
          'task.start',
        ),
        step(
          's6',
          'action',
          [0, 3],
          task('Look at the picture for {orderName}', 'follow-up', 'normal', 2),
          'task.start',
        ),
      ],
      's1 next s2',
      's2 not-arrived s3',
      's2 damaged s4',
      's2 other s5',
      's4 next s6',
    ),
  },
  {
    name: 'Decide about returns',
    team: 'orders',
    status: 'on',
    trigger: 'return.requested',
    version: 2,
    runs: 31,
    minutesSaved: 8,
    purpose: 'Small amounts are paid back at once.',
    definition: flow(
      [
        start('return.requested'),
        step('s2', 'table', [0, 1], { tableId: 'demo:22' }),
        step('s3', 'branch', [0, 2], {
          field: 'way',
          cases: ['pay-back', 'send-back'],
        }),
        step(
          's4',
          'action',
          [-1, 3],
          write(
            'customer',
            'Keep it',
            'You get your money back for {orderName}. Please keep what you have.',
          ),
          'message.start',
        ),
        step(
          's5',
          'action',
          [0, 3],
          write(
            'customer',
            'Send it back',
            'Here is how to send {orderName} back.',
          ),
          'message.start',
        ),
        step(
          's6',
          'action',
          [1, 3],
          task('Decide about {orderName}', 'follow-up', 'high', 2),
          'task.start',
        ),
      ],
      's1 next s2',
      's2 next s3',
      's3 pay-back s4',
      's3 send-back s5',
      's3 other s6',
    ),
  },
  {
    name: 'Tell the team about large offers',
    team: 'money',
    status: 'on',
    trigger: 'offer.received',
    version: 1,
    runs: 52,
    minutesSaved: 2,
    purpose: 'Nobody misses a good offer.',
    definition: flow(
      [
        start('offer.received'),
        step('s2', 'condition', [0, 1], only('amount', 'more', 1_000)),
        step(
          's3',
          'action',
          [-0.5, 2],
          tell(
            'A large offer',
            '{buyerName} offers {amount} for {listingName}.',
          ),
          'notification.send',
        ),
        step('s4', 'end', [0.5, 2]),
      ],
      's1 next s2',
      's2 yes s3',
      's2 no s4',
    ),
  },
  {
    name: 'Hold back listings without pictures',
    team: 'content',
    status: 'on',
    trigger: 'listing.published',
    version: 3,
    runs: 45,
    minutesSaved: 3,
    purpose: 'Nobody buys what they can’t see.',
    definition: flow(
      [
        start('listing.published'),
        step('s2', 'condition', [0, 1], only('pictures', 'less', 3)),
        step('s3', 'action', [-0.5, 2], { status: 'paused' }, 'listing.change'),
        step(
          's4',
          'action',
          [-0.5, 3],
          task(
            'Ask {sellerName} for pictures of {title}',
            'follow-up',
            'normal',
            3,
          ),
          'task.start',
        ),
        step('s5', 'end', [0.5, 2]),
      ],
      's1 next s2',
      's2 yes s3',
      's2 no s5',
      's3 next s4',
    ),
  },
  {
    name: 'Count a part of the stock',
    team: 'stock',
    status: 'on',
    trigger: 'schedule',
    version: 2,
    runs: 4,
    minutesSaved: 15,
    purpose: 'A little every week instead of everything once a year.',
    definition: flow(
      [
        start('schedule', {
          every: 'week',
          interval: 1,
          days: [1],
          at: '07:00',
          weekend: 'run',
          timeZone: 'Europe/Vienna',
          from: '2026-01-05',
        }),
        step(
          's2',
          'action',
          [0, 1],
          task('Count the shelves of this week', 'check', 'normal', 4),
          'task.start',
        ),
      ],
      's1 next s2',
    ),
  },
  {
    name: 'Start the month-end',
    team: 'money',
    status: 'on',
    trigger: 'schedule',
    version: 2,
    runs: 1,
    minutesSaved: 20,
    purpose: 'Everybody knows what to hand in, and until when.',
    definition: flow(
      [
        start('schedule', {
          every: 'month',
          interval: 1,
          dayOfMonth: 1,
          at: '08:00',
          weekend: 'monday',
          timeZone: 'Europe/Vienna',
          from: '2025-01-01',
        }),
        step(
          's2',
          'action',
          [0, 1],
          task('Hand in what is still missing', 'other', 'high', 2),
          'task.start',
        ),
        step('s3', 'wait', [0, 2], { for: 'time', amount: 3, unit: 'days' }),
        step(
          's4',
          'action',
          [0, 3],
          tell(
            'The month closes today',
            'Whatever comes in later belongs to the next one.',
            'warning',
          ),
          'notification.send',
        ),
      ],
      's1 next s2',
      's2 next s3',
      's3 next s4',
    ),
  },
  {
    name: 'Wake somebody for urgent cases',
    team: 'customers',
    status: 'on',
    trigger: 'case.opened',
    version: 3,
    runs: 66,
    minutesSaved: 3,
    purpose: 'Urgent things don’t wait until Monday.',
    definition: flow(
      [
        start('case.opened'),
        step('s2', 'condition', [0, 1], only('priority', 'equal', 'urgent')),
        step(
          's3',
          'action',
          [-0.5, 2],
          tell(
            'Urgent: {subject}',
            '{openedByName} needs help with this now.',
            'danger',
            'demo:27',
          ),
          'notification.send',
        ),
        step('s4', 'end', [0.5, 2]),
      ],
      's1 next s2',
      's2 yes s3',
      's2 no s4',
    ),
  },
  {
    name: 'Call before heavy deliveries',
    team: 'orders',
    status: 'on',
    trigger: 'order.placed',
    version: 1,
    runs: 140,
    minutesSaved: 7,
    purpose: 'A truck can’t ring twice.',
    definition: flow(
      [
        start('order.placed'),
        step(
          's2',
          'condition',
          [0, 1],
          only('deliveryMode', 'equal', 'freight'),
        ),
        step(
          's3',
          'action',
          [-0.5, 2],
          task(
            'Call {buyerName} about the delivery of {number}',
            'follow-up',
            'normal',
            2,
            'Ask about stairs and where the truck can stop.',
          ),
          'task.start',
        ),
        step('s4', 'end', [0.5, 2]),
      ],
      's1 next s2',
      's2 yes s3',
      's2 no s4',
    ),
  },
  {
    name: 'Friday greetings',
    team: 'content',
    status: 'paused',
    trigger: 'schedule',
    version: 1,
    runs: 2,
    minutesSaved: 1,
    purpose: 'Paused until somebody writes nicer ones.',
    definition: flow(
      [
        start('schedule', {
          every: 'week',
          interval: 1,
          days: [5],
          at: '15:00',
          weekend: 'run',
          timeZone: 'Europe/Vienna',
          from: '2026-01-05',
        }),
        step(
          's2',
          'action',
          [0, 1],
          tell('Have a good weekend', 'See you on Monday.'),
          'notification.send',
        ),
      ],
      's1 next s2',
    ),
  },
  {
    name: 'Lower the price of what nobody wants',
    team: 'money',
    status: 'draft',
    trigger: 'listing.published',
    version: 0,
    runs: 0,
    minutesSaved: 4,
    purpose: 'After two months, it costs a little less.',
    definition: flow(
      [
        start('listing.published'),
        step('s2', 'wait', [0, 1], { for: 'time', amount: 60, unit: 'days' }),
        step(
          's3',
          'action',
          [0, 2],
          { percentage: 10, lowest: 5 },
          'listing.price',
        ),
      ],
      's1 next s2',
      's2 next s3',
    ),
  },
  {
    name: 'Ask how it went',
    team: 'customers',
    status: 'on',
    trigger: 'order.shipped',
    version: 2,
    runs: 118,
    minutesSaved: 3,
    purpose: 'Most people write something nice when somebody asks.',
    definition: flow(
      [
        start('order.shipped'),
        step('s2', 'wait', [0, 1], { for: 'time', amount: 10, unit: 'days' }),
        step(
          's3',
          'action',
          [0, 2],
          write(
            'customer',
            'How do you like it?',
            'Hello {buyerName}, did everything arrive with {number}?',
          ),
          'message.start',
        ),
      ],
      's1 next s2',
      's2 next s3',
    ),
  },
  {
    name: 'Call somebody back',
    team: 'customers',
    status: 'on',
    trigger: 'by-hand',
    version: 1,
    runs: 9,
    minutesSaved: 2,
    purpose: 'One click while still on the phone.',
    definition: flow(
      [
        start('by-hand'),
        step(
          's2',
          'action',
          [0, 1],
          task('Call back whoever just called', 'follow-up', 'high', 0),
          'task.start',
        ),
      ],
      's1 next s2',
    ),
  },
];

const level = (
  id: string,
  name: string,
  people: readonly string[],
  more: Settings = {},
) => ({
  id,
  name,
  people,
  need: 'one',
  hours: 24,
  silence: 'remind',
  ...more,
});
const chain = (...levels: readonly Settings[]) => ({
  levels,
  standIns: { 'demo:3': 'demo:27' },
  ownRequests: 'never',
});
const APPROVALS: readonly Omit<WorldWorkflow, 'id' | 'kind'>[] = [
  {
    name: 'Large orders',
    team: 'orders',
    status: 'on',
    version: 2,
    runs: 21,
    minutesSaved: 4,
    purpose: 'Two people for more than 5,000.',
    definition: chain(
      level('l1', 'Order desk', ['demo:3', 'demo:27']),
      level('l2', 'Management', ['demo:27', 'demo:54'], {
        above: 5_000,
        need: 'all',
        hours: 48,
      }),
    ),
  },
  {
    name: 'Goodwill',
    team: 'customers',
    status: 'on',
    version: 1,
    runs: 12,
    minutesSaved: 3,
    purpose: 'Small gestures need nobody.',
    definition: chain(
      level('l1', 'Team lead', ['demo:3', 'demo:27'], {
        above: 50,
        silence: 'go-on',
      }),
      level('l2', 'Money', ['demo:54', 'demo:3'], { above: 500 }),
    ),
  },
  {
    name: 'New prices',
    team: 'money',
    status: 'on',
    version: 3,
    runs: 7,
    minutesSaved: 6,
    purpose: 'Nobody changes a price alone.',
    definition: chain(
      level('l1', 'Everybody who sells', ['demo:3', 'demo:27', 'demo:54'], {
        need: 'most',
        hours: 72,
        silence: 'decline',
      }),
    ),
  },
  {
    name: 'Texts for the front page',
    team: 'content',
    status: 'draft',
    version: 0,
    runs: 0,
    minutesSaved: 5,
    purpose: 'Still being discussed.',
    definition: chain(level('l1', 'Whoever writes', [])),
  },
];

const options = (all: Readonly<Record<string, string>>) =>
  Object.entries(all).map(([value, label]) => ({ value, label }));
const REASONS = {
  'not-arrived': 'It never arrived',
  'not-as-described': 'Not as described',
  damaged: 'Damaged',
  'changed-mind': 'Changed their mind',
};
const row = (id: string, when: Settings, then: Settings, note?: string) => ({
  id,
  when,
  then,
  ...(note ? { note } : {}),
});
const TABLES: readonly Omit<WorldWorkflow, 'id' | 'kind'>[] = [
  {
    name: 'What happens to a return',
    team: 'orders',
    status: 'on',
    version: 4,
    runs: 31,
    minutesSaved: 2,
    purpose: 'By what it is worth and why it comes back.',
    definition: {
      inputs: [
        { name: 'amount', label: 'Amount', type: 'money', min: 0 },
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          options: options(REASONS),
        },
      ],
      outputs: [
        {
          name: 'way',
          label: 'What we do',
          type: 'choice',
          options: options({
            'pay-back': 'Pay back, they keep it',
            'send-back': 'Send it back',
            ask: 'Ask somebody',
          }),
        },
      ],
      hit: 'first',
      rows: [
        row(
          'r1',
          { reason: { in: ['not-arrived'] } },
          { way: 'ask' },
          'Look for the parcel first',
        ),
        row(
          'r2',
          { amount: { to: 25 } },
          { way: 'pay-back' },
          'The label costs more',
        ),
        row('r3', { amount: { from: 25, to: 500 } }, { way: 'send-back' }),
        row(
          'r4',
          { amount: { from: 500 }, reason: { in: ['changed-mind'] } },
          { way: 'send-back' },
        ),
        row('r5', { amount: { from: 500 } }, { way: 'ask' }),
      ],
    },
  },
  {
    name: 'Discount for companies',
    team: 'money',
    status: 'on',
    version: 2,
    runs: 88,
    minutesSaved: 1,
    purpose: 'The same answer for everybody who asks.',
    definition: {
      inputs: [
        { name: 'revenue', label: 'Bought in a year', type: 'money', min: 0 },
        { name: 'pays', label: 'Always paid in time', type: 'yes-no' },
      ],
      outputs: [
        {
          name: 'discount',
          label: 'Discount',
          type: 'number',
          min: 0,
          max: 30,
          unit: '%',
        },
      ],
      hit: 'only-one',
      rows: [
        row('r1', { revenue: { to: 5_000 } }, { discount: 0 }),
        row(
          'r2',
          { revenue: { from: 5_000, to: 25_000 }, pays: { is: true } },
          { discount: 5 },
        ),
        row(
          'r3',
          { revenue: { from: 5_000 }, pays: { is: false } },
          { discount: 2 },
        ),
        row(
          'r4',
          { revenue: { from: 25_000 }, pays: { is: true } },
          { discount: 10 },
        ),
      ],
    },
  },
  {
    name: 'Who brings it',
    team: 'orders',
    status: 'draft',
    version: 0,
    runs: 0,
    minutesSaved: 1,
    purpose: 'Not finished: nobody knows what happens above 200 kilograms.',
    definition: {
      inputs: [
        {
          name: 'weight',
          label: 'Weight',
          type: 'number',
          min: 0,
          max: 1_000,
          unit: 'kg',
        },
        { name: 'express', label: 'In a hurry', type: 'yes-no' },
      ],
      outputs: [
        {
          name: 'carrier',
          label: 'Who brings it',
          type: 'choice',
          options: options({
            post: 'Pellworth Post',
            haul: 'Heavy Haul',
            own: 'Our own van',
          }),
        },
      ],
      hit: 'only-one',
      rows: [
        row(
          'r1',
          { weight: { from: 0, to: 30 }, express: { is: false } },
          { carrier: 'post' },
        ),
        row(
          'r2',
          { weight: { from: 0, to: 40 }, express: { is: true } },
          { carrier: 'own' },
        ),
        row(
          'r3',
          { weight: { from: 25, to: 200 }, express: { is: false } },
          { carrier: 'haul' },
        ),
      ],
    },
  },
];

const ALL = [
  ...FLOWS.map((one) => ({ ...one, kind: 'flow' as const })),
  ...APPROVALS.map((one) => ({ ...one, kind: 'approval' as const })),
  // The first table is number 22: the flows name it.
  {
    ...APPROVALS[1],
    name: 'Goodwill last year',
    status: 'archived' as const,
    kind: 'approval' as const,
  },
  ...TABLES.map((one) => ({ ...one, kind: 'table' as const })),
];
export const WORLD_WORKFLOWS: readonly WorldWorkflow[] = ALL.map(
  (one, index) => ({ ...one, id: `demo:${index + 1}` }),
);

/** How many days ago it ran, the last time first. It looks random and is always the same. */
export function runDays(
  { id, runs }: Pick<WorldWorkflow, 'id' | 'runs'>,
  count: number,
): readonly number[] {
  if (!runs) return [];
  const shift = (Number(id.slice(5)) * 0.37) % 1;
  return Array.from(
    { length: count },
    (_, index) => ((index + shift + 0.05) * 30) / runs,
  );
}
