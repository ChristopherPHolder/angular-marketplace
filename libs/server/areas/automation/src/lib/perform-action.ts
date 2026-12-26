import { randomInt } from 'node:crypto';
import { Clock, Effect, Predicate } from 'effect';
import { FlowValues } from '@marketplace/automation/workflows/util';
import { TASK_ABOUT_KIND_OPTIONS } from '@marketplace/entities/task/model';
import { Conflict, Item } from '@marketplace/server/http';
import type { About } from './automation-items';
import {
  AutomationWorld,
  Colleague,
  WorldError,
  rightNow,
} from './automation-world';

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
  readonly start: (workflowId: string) => Effect.Effect<string, WorldError>;
}

type Perform = (
  request: ActionRequest,
  world: AutomationWorld,
) => Effect.Effect<FlowValues, WorldError>;

const DAY = 86_400_000;
/** Without the letters and numbers people mix up. */
const CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const ACTIONS: Readonly<Record<string, Perform>> = {
  'task.start': Effect.fnUntraced(function* (
    { settings, about, owner, by },
    world,
  ) {
    const assigneeId = textOf(settings, 'assigneeId');
    if (assigneeId && !(yield* world.person(assigneeId))) {
      return yield* refuse('This person isn’t here any more');
    }
    const isKnown = TASK_ABOUT_KIND_OPTIONS.some(
      ({ value }) => value === about?.kind,
    );
    const { id } = yield* world.items.create(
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
        dueAt: yield* inDays(settings['dueInDays']),
      },
      by,
    );
    return { task: id };
  }),

  'message.start': Effect.fnUntraced(function* (
    { settings, about, owner, by },
    world,
  ) {
    const withId = yield* personBehind(about, textOf(settings, 'to'), world);
    if (!withId) return yield* refuse('Nobody knows whom to write to');
    const { id } = yield* world.items.create(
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
            sentAt: yield* rightNow,
          },
        ],
      },
      by,
    );
    return { conversation: id };
  }),

  'notification.send': Effect.fnUntraced(function* ({ settings }, world) {
    const personId = textOf(settings, 'recipientId');
    if (!(yield* world.person(personId))) {
      return yield* refuse('This person isn’t here any more');
    }
    const tone = textOf(settings, 'tone');
    yield* world.tell(personId, {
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
  }),

  'order.change': changeStatus('order'),
  'listing.change': changeStatus('listing'),

  'listing.price': Effect.fnUntraced(function* (
    { settings, about, by },
    world,
  ) {
    if (about?.kind !== 'listing') return yield* refuse('There is no listing');
    const { amount, currency } = about.item['price'] as {
      readonly amount: number;
      readonly currency: string;
    };
    const less = amount * (1 - Number(settings['percentage']) / 100);
    const lowest = Number(settings['lowest'] ?? 0);
    const next = Math.max(Math.round(less * 100) / 100, lowest);
    // Never dearer, not even when somebody lowered it by hand in the meantime.
    if (next < amount) {
      yield* world.items.change(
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
  }),

  'promotion.create': Effect.fnUntraced(function* ({ settings, by }, world) {
    // Worth money, so nobody may be able to guess it.
    const letters = yield* Effect.sync(() =>
      Array.from({ length: 8 }, () => randomInt(CODE.length)),
    );
    const code = letters.map((index) => CODE[index]).join('');
    yield* world.items.create(
      'promotion',
      {
        name: textOf(settings, 'name'),
        kind: 'percentage',
        percentage: Number(settings['percentage']),
        code,
        // For one person: once it was used, nobody else can.
        limit: 1,
        startsAt: yield* rightNow,
        endsAt: yield* inDays(settings['days']),
        status: 'active',
      },
      by,
    );
    return { voucher: code };
  }),

  'case.open': Effect.fnUntraced(function* (
    { settings, about, owner, by },
    world,
  ) {
    const customer = yield* personBehind(about, 'customer', world);
    const { id } = yield* world.items.create(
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
  }),

  'workflow.start': ({ settings, start }) =>
    Effect.map(start(textOf(settings, 'workflowId')), (run) => ({ run })),
};

/** Does one thing on the platform. What it gives back is known to the steps after it. */
export function performAction(
  request: ActionRequest,
  world: AutomationWorld,
): Effect.Effect<FlowValues, WorldError> {
  return Object.hasOwn(ACTIONS, request.name)
    ? ACTIONS[request.name](request, world)
    : refuse('This action doesn’t exist any more');
}

function changeStatus(kind: string): Perform {
  return Effect.fnUntraced(function* ({ settings, about, by }, world) {
    if (about?.kind !== kind)
      return yield* refuse('There is nothing to change');
    const status = textOf(settings, 'status');
    if (about.item['status'] !== status) {
      yield* world.items.change(kind, about.item.id, { status }, by);
    }
    return { status };
  });
}

/** The customer or the seller, wherever they are mentioned. */
const personBehind = Effect.fnUntraced(function* (
  about: ActionRequest['about'],
  who: string,
  { items }: AutomationWorld,
) {
  if (!about) return undefined;
  const { item } = about;
  if (who === 'customer') {
    const fields = ['buyerId', 'openedById', 'authorId', 'askedById'];
    return fields.map((name) => item[name]).find(isText);
  }
  const [order] = isText(item['orderId'])
    ? yield* items.find('order', [item['orderId']])
    : ([] as readonly Item[]);
  const sellerId = item['sellerId'] ?? order?.['sellerId'];
  if (!isText(sellerId)) return undefined;
  const [seller] = yield* items.find('seller', [sellerId]);
  const userId = seller?.['userId'];
  return isText(userId) ? userId : undefined;
});

const refuse = (message: string) => new Conflict({ message });
const isText = (value: unknown): value is string =>
  Predicate.isString(value) && value !== '';
const textOf = (settings: ActionRequest['settings'], name: string) =>
  String(settings[name] ?? '');
const inDays = (days: unknown) =>
  Effect.map(Clock.currentTimeMillis, (now) =>
    new Date(now + Number(days ?? 0) * DAY).toISOString(),
  );
