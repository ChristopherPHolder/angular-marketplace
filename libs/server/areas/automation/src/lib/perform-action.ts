import { TASK_ABOUT_KIND_OPTIONS } from '@marketplace/entities/task/model';
import { randomInt } from 'node:crypto';
import { FlowValues } from '@marketplace/automation/workflows/util';
import type { About } from './automation-items';
import { AutomationWorld, Colleague, Refusal } from './automation-world';

export interface ActionRequest {
  readonly name: string;
  /** With everything filled in. */
  readonly settings: Readonly<Record<string, unknown>>;
  /** What the workflow is about, as it is now and not as it was when it started. */
  readonly about?: About;
  readonly owner: Colleague;
  /** Who did it, for the history: the workflow, in the name of its owner. */
  readonly by: Colleague;
  /** Starts another workflow. */
  readonly start: (workflowId: string) => Promise<string>;
}

type Perform = (
  request: ActionRequest,
  world: AutomationWorld,
) => Promise<FlowValues>;

const DAY = 86_400_000;
/** Without the letters and numbers people mix up. */
const CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const ACTIONS: Readonly<Record<string, Perform>> = {
  'task.start': async ({ settings, about, owner, by }, world) => {
    const assigneeId = textOf(settings, 'assigneeId');
    if (assigneeId && !(await world.person(assigneeId))) {
      throw new Refusal('This person isn’t here any more');
    }
    const isKnown = TASK_ABOUT_KIND_OPTIONS.some(
      ({ value }) => value === about?.kind,
    );
    const { id } = await world.items.create(
      'task',
      {
        title: textOf(settings, 'title'),
        kind: textOf(settings, 'kind'),
        priority: textOf(settings, 'priority'),
        note: textOf(settings, 'note') || undefined,
        createdById: owner.id,
        ...(assigneeId && { assigneeId }),
        // A task can't be about everything a workflow can.
        ...(about &&
          isKnown && { aboutKind: about.kind, aboutId: about.item.id }),
        steps: [],
        dueAt: inDays(world, settings['dueInDays']),
      },
      by,
    );
    return { task: id };
  },

  'message.start': async ({ settings, about, owner, by }, world) => {
    const withId = await personBehind(about, textOf(settings, 'to'), world);
    if (!withId) throw new Refusal('Nobody knows whom to write to');
    const { id } = await world.items.create(
      'conversation',
      {
        subject: textOf(settings, 'subject'),
        startedById: owner.id,
        withId,
        kind: 'support',
        messages: [
          {
            id: '1',
            authorId: owner.id,
            authorName: owner.name,
            text: textOf(settings, 'text'),
            sentAt: world.now().toISOString(),
          },
        ],
      },
      by,
    );
    return { conversation: id };
  },

  'notification.send': async ({ settings }, world) => {
    const personId = textOf(settings, 'recipientId');
    if (!(await world.person(personId))) {
      throw new Refusal('This person isn’t here any more');
    }
    const tone = textOf(settings, 'tone');
    await world.tell(personId, {
      topic: 'workflow.told',
      // Written by somebody here, with what others wrote in it: never a pattern to fill in again.
      text: '{title}: {text}',
      values: {
        title: textOf(settings, 'title'),
        text: textOf(settings, 'text'),
      },
      tone: tone === 'warning' || tone === 'danger' ? tone : 'neutral',
    });
    return {};
  },

  'order.change': changeStatus('order'),
  'listing.change': changeStatus('listing'),

  'listing.price': async ({ settings, about, by }, world) => {
    if (about?.kind !== 'listing') throw new Refusal('There is no listing');
    const { amount, currency } = about.item['price'] as {
      readonly amount: number;
      readonly currency: string;
    };
    const less = amount * (1 - Number(settings['percentage']) / 100);
    const lowest = Number(settings['lowest'] ?? 0);
    const next = Math.max(Math.round(less * 100) / 100, lowest);
    // Never dearer, not even when somebody lowered it by hand in the meantime.
    if (next < amount) {
      await world.items.change(
        'listing',
        about.item.id,
        {
          price: { amount: next, currency },
          previousPrice: { amount, currency },
        },
        by,
      );
    }
    return { price: Math.min(next, amount) };
  },

  'promotion.create': async ({ settings, by }, world) => {
    const letters = Array.from({ length: 8 }, () => randomInt(CODE.length));
    const code = letters.map((index) => CODE[index]).join('');
    await world.items.create(
      'promotion',
      {
        name: textOf(settings, 'name'),
        kind: 'percentage',
        percentage: Number(settings['percentage']),
        code,
        // For one person: once it was used, nobody else can.
        limit: 1,
        startsAt: world.now().toISOString(),
        endsAt: inDays(world, settings['days']),
        status: 'active',
      },
      by,
    );
    return { voucher: code };
  },

  'case.open': async ({ settings, about, owner, by }, world) => {
    const customer = await personBehind(about, 'customer', world);
    const { id } = await world.items.create(
      'case',
      {
        subject: textOf(settings, 'subject'),
        text: textOf(settings, 'text'),
        priority: textOf(settings, 'priority'),
        topic: about?.kind === 'order' ? 'order' : 'other',
        openedById: customer ?? owner.id,
      },
      by,
    );
    return { case: id };
  },

  'workflow.start': async ({ settings, start }) => ({
    run: await start(textOf(settings, 'workflowId')),
  }),
};

/** Does one thing on the platform. What it gives back is known to the steps after it. */
export function performAction(
  request: ActionRequest,
  world: AutomationWorld,
): Promise<FlowValues> {
  if (!Object.hasOwn(ACTIONS, request.name)) {
    throw new Refusal('This action doesn’t exist any more');
  }
  return ACTIONS[request.name](request, world);
}

function changeStatus(kind: string): Perform {
  return async ({ settings, about, by }, world) => {
    if (about?.kind !== kind) throw new Refusal('There is nothing to change');
    const status = textOf(settings, 'status');
    if (about.item['status'] !== status) {
      await world.items.change(kind, about.item.id, { status }, by);
    }
    return { status };
  };
}

/** The customer or the seller, wherever they are mentioned. */
async function personBehind(
  about: ActionRequest['about'],
  who: string,
  { items }: AutomationWorld,
): Promise<string | undefined> {
  if (!about) return undefined;
  const { item } = about;
  if (who === 'customer') {
    const fields = ['buyerId', 'openedById', 'authorId', 'askedById'];
    return fields.map((name) => item[name]).find(isText);
  }
  const [order] = isText(item['orderId'])
    ? await items.find('order', [item['orderId']])
    : [];
  const sellerId = item['sellerId'] ?? order?.['sellerId'];
  if (!isText(sellerId)) return undefined;
  const [seller] = await items.find('seller', [sellerId]);
  const userId = seller?.['userId'];
  return isText(userId) ? userId : undefined;
}

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value !== '';
const textOf = (settings: ActionRequest['settings'], name: string) =>
  String(settings[name] ?? '');
const inDays = ({ now }: AutomationWorld, days: unknown) =>
  new Date(now().getTime() + Number(days ?? 0) * DAY).toISOString();
