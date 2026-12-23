import type { FieldSchema } from '@marketplace/core/forms/util';
import { FlowStep } from './flow';
import { FlowValue, valuesAbout } from './flow-values';

/** Something that happens on the platform and can start a workflow. */
export interface FlowTrigger {
  /** The topic, or how else it starts. */
  readonly name: string;
  readonly label: string;
  /** What kind of thing it is about. Nothing, when only the time or a person starts it. */
  readonly about?: string;
  /** The domain it comes from. A market without it doesn't offer it. */
  readonly module?: string;
}

/** Something the platform can do. */
export interface FlowAction {
  readonly name: string;
  readonly label: string;
  readonly fields: readonly FieldSchema[];
  /** The kinds of things it can be done to. Without it, it fits everywhere. */
  readonly for?: readonly string[];
  /** Whoever looks after the workflow has to be allowed to do it themselves. */
  readonly permission: string;
  readonly module?: string;
  /** What later steps know because of it. */
  readonly gives?: readonly FlowValue[];
  /** The topic that is heard because of it. A workflow that starts with it could go round in circles. */
  readonly causes?: (settings: FlowStep['settings']) => string | undefined;
}

export const BY_TIME = 'schedule';
export const BY_HAND = 'by-hand';
export const BY_WORKFLOW = 'workflow';

export const FLOW_TRIGGERS: readonly FlowTrigger[] = [
  {
    name: 'order.placed',
    label: 'An order was placed',
    about: 'order',
    module: 'purchase/checkout',
  },
  {
    name: 'order.cancelled',
    label: 'An order was cancelled',
    about: 'order',
    module: 'orders/cancellations',
  },
  {
    name: 'order.shipped',
    label: 'An order was sent',
    about: 'order',
    module: 'orders/delivery',
  },
  {
    name: 'claim.opened',
    label: 'A buyer reported a problem',
    about: 'claim',
    module: 'orders/claims',
  },
  {
    name: 'return.requested',
    label: 'A buyer wants to send something back',
    about: 'claim',
    module: 'orders/returns',
  },
  {
    name: 'offer.received',
    label: 'Somebody made an offer',
    about: 'offer',
    module: 'purchase/offers',
  },
  {
    name: 'listing.published',
    label: 'A listing went online',
    about: 'listing',
    module: 'selling/editor',
  },
  {
    name: 'review.posted',
    label: 'Somebody wrote a review',
    about: 'review',
    module: 'listing/reviews',
  },
  {
    name: 'case.opened',
    label: 'Somebody asked for help',
    about: 'case',
    module: 'communication/cases',
  },
  {
    name: 'stock.low',
    label: 'Something runs low',
    about: 'stock-item',
    module: 'warehouse/stock',
  },
  { name: BY_TIME, label: 'At a certain time' },
  { name: BY_HAND, label: 'Somebody starts it' },
  { name: BY_WORKFLOW, label: 'Another workflow starts it' },
];

const field = (
  type: FieldSchema['type'],
  name: string,
  label: string,
  more: Partial<FieldSchema> = {},
): FieldSchema => ({ type, name, label, ...more });
const required = { required: true } as const;
const options = (all: Readonly<Record<string, string>>) =>
  Object.entries(all).map(([value, label]) => ({ value, label }));

export const FLOW_ACTIONS: readonly FlowAction[] = [
  {
    name: 'task.start',
    label: 'Hand out a task',
    permission: 'automation.approvals.manage',
    fields: [
      field('text', 'title', 'What is to do', { ...required, max: 120 }),
      field('long-text', 'note', 'Note', { max: 500 }),
      field('custom', 'assigneeId', 'For whom', {
        help: 'Leave it empty, and whoever has time takes it.',
      }),
      field('choice', 'kind', 'Kind', {
        ...required,
        options: options({
          check: 'Check',
          prepare: 'Preparation',
          'follow-up': 'Follow-up',
          maintenance: 'Maintenance',
          other: 'Something else',
        }),
      }),
      field('choice', 'priority', 'Priority', {
        ...required,
        options: options({ low: 'Low', normal: 'Normal', high: 'High' }),
      }),
      field('number', 'dueInDays', 'Due in days', {
        ...required,
        min: 0,
        max: 90,
      }),
    ],
    gives: [
      { name: 'task', label: 'The task', type: 'text', example: 'demo:141' },
    ],
  },
  {
    name: 'message.start',
    label: 'Write to somebody',
    permission: 'operations.order-admin.manage',
    module: 'communication/messages',
    for: ['order', 'claim', 'offer', 'review', 'case'],
    fields: [
      field('choice', 'to', 'To whom', {
        ...required,
        options: options({ customer: 'The customer', seller: 'The seller' }),
      }),
      field('text', 'subject', 'Subject', { ...required, max: 120 }),
      field('long-text', 'text', 'Message', { ...required, max: 2_000 }),
    ],
  },
  {
    name: 'notification.send',
    label: 'Tell a colleague',
    permission: 'studio.broadcasts.manage',
    fields: [
      field('custom', 'recipientId', 'Whom', required),
      field('text', 'title', 'Title', { ...required, max: 80 }),
      field('long-text', 'text', 'Text', { ...required, max: 300 }),
      field('choice', 'tone', 'How urgent it is', {
        ...required,
        options: options({
          neutral: 'Good to know',
          warning: 'Soon',
          danger: 'Now',
        }),
      }),
    ],
  },
  {
    name: 'order.change',
    label: 'Move an order on',
    permission: 'operations.order-admin.manage',
    for: ['order'],
    fields: [
      field('choice', 'status', 'What it becomes', {
        ...required,
        options: options({
          preparing: 'Being prepared',
          ready: 'Ready',
          cancelled: 'Cancelled',
        }),
      }),
    ],
    causes: ({ status }) =>
      status === 'cancelled' ? 'order.cancelled' : undefined,
  },
  {
    name: 'listing.change',
    label: 'Show or hide a listing',
    permission: 'operations.moderation.manage',
    for: ['listing'],
    fields: [
      field('choice', 'status', 'What it becomes', {
        ...required,
        options: options({ live: 'Online', paused: 'Paused' }),
      }),
    ],
    causes: ({ status }) =>
      status === 'live' ? 'listing.published' : undefined,
  },
  {
    name: 'listing.price',
    label: 'Lower a price',
    permission: 'operations.moderation.manage',
    module: 'selling/repricing',
    for: ['listing'],
    fields: [
      field('number', 'percentage', 'By how much', {
        ...required,
        min: 1,
        max: 50,
        unit: '%',
      }),
      field('number', 'lowest', 'But never below', { min: 0 }),
    ],
  },
  {
    name: 'promotion.create',
    label: 'Give a voucher',
    permission: 'studio.selling-rules.manage',
    module: 'purchase/vouchers',
    fields: [
      field('text', 'name', 'What it is called', { ...required, max: 80 }),
      field('number', 'percentage', 'Discount', {
        ...required,
        min: 1,
        max: 50,
        unit: '%',
      }),
      field('number', 'days', 'Valid for days', {
        ...required,
        min: 1,
        max: 365,
      }),
    ],
    gives: [
      {
        name: 'voucher',
        label: 'The code of the voucher',
        type: 'text',
        example: 'THANKS-4F2A',
      },
    ],
  },
  {
    name: 'case.open',
    label: 'Open a support case',
    permission: 'operations.support-desk.manage',
    module: 'communication/cases',
    for: ['order', 'claim', 'offer', 'review'],
    fields: [
      field('text', 'subject', 'Subject', { ...required, max: 120 }),
      field('long-text', 'text', 'What happened', { ...required, max: 2_000 }),
      field('choice', 'priority', 'Priority', {
        ...required,
        options: options({ low: 'Low', normal: 'Normal', urgent: 'Urgent' }),
      }),
    ],
    causes: () => 'case.opened',
    gives: [
      { name: 'case', label: 'The case', type: 'text', example: 'demo:81' },
    ],
  },
  {
    name: 'workflow.start',
    label: 'Start another workflow',
    permission: 'automation.workflows.manage',
    fields: [field('custom', 'workflowId', 'Which one', required)],
    causes: () => BY_WORKFLOW,
  },
];

export function triggerOf(name: string | undefined): FlowTrigger | undefined {
  return FLOW_TRIGGERS.find((one) => one.name === name);
}

export function actionOf(name: string | undefined): FlowAction | undefined {
  return FLOW_ACTIONS.find((one) => one.name === name);
}

/** What can be done with what a workflow is about. */
export function actionsFor(about: string | undefined): readonly FlowAction[] {
  return FLOW_ACTIONS.filter(
    (action) =>
      !action.for || (about !== undefined && action.for.includes(about)),
  );
}

/** What there is to know at the start. */
export function valuesOfTrigger(
  name: string | undefined,
): readonly FlowValue[] {
  return valuesAbout(triggerOf(name)?.about);
}
