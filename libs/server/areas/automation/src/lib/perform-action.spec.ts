import { Effect } from 'effect';
import { it } from '@effect/vitest';
import type { About } from './automation-items';
import { makeMadeUpWorld, refusalOf } from './made-up-world';
import { performAction } from './perform-action';

describe(performAction, () => {
  it.effect('writes to the seller behind an order', () =>
    Effect.gen(function* () {
      const { world, act } = yield* setUp;
      yield* world.add('seller', { userId: 'milo' });
      const about = {
        kind: 'order',
        item: { id: 'o', buyerId: 'ada', sellerId: 'seller-1' },
      };
      const message = { subject: 'Hello', text: 'How is it going?' };

      yield* act('message.start', { to: 'seller', ...message }, about);
      yield* act('message.start', { to: 'customer', ...message }, about);

      expect(world.of('conversation')).toMatchObject([
        { withId: 'milo', startedById: 'noor' },
        {
          withId: 'ada',
          messages: [{ authorId: 'noor', text: 'How is it going?' }],
        },
      ]);
    }),
  );

  it.effect('hands a task to somebody who still works here', () =>
    Effect.gen(function* () {
      const { world, act } = yield* setUp;
      const task = { title: 'Look', kind: 'check', priority: 'low' };
      const claim = { kind: 'claim', item: { id: 'claim-1' } };

      yield* act('task.start', { ...task, assigneeId: 'noor' }, claim);

      const [{ aboutKind, ...started }] = world.of('task');
      expect(started).toMatchObject({ assigneeId: 'noor', kind: 'check' });
      expect(aboutKind).toBeUndefined();
      expect(
        yield* refusalOf(act('task.start', { ...task, assigneeId: 'gone' })),
      ).toContain('isn’t here');
    }),
  );

  it.effect('lowers a price, but never below the limit and never upwards', () =>
    Effect.gen(function* () {
      const { world, act } = yield* setUp;
      const listing = (amount: number) =>
        Effect.map(
          world.add('listing', { price: { amount, currency: 'EUR' } }),
          (item): About => ({ kind: 'listing', item }),
        );

      yield* act(
        'listing.price',
        { percentage: 10, lowest: 50 },
        yield* listing(200),
      );
      yield* act(
        'listing.price',
        { percentage: 10, lowest: 50 },
        yield* listing(52),
      );
      yield* act(
        'listing.price',
        { percentage: 10, lowest: 50 },
        yield* listing(40),
      );

      expect(world.of('listing')).toMatchObject([
        { price: { amount: 180 }, previousPrice: { amount: 200 } },
        { price: { amount: 50 } },
        { price: { amount: 40, currency: 'EUR' } },
      ]);
    }),
  );

  it.effect('gives a voucher only one person can use', () =>
    Effect.gen(function* () {
      const { world, act } = yield* setUp;

      const { voucher } = yield* act('promotion.create', {
        name: 'Thanks',
        percentage: 10,
        days: 30,
      });

      expect(voucher).toMatch(/^[A-Z2-9]{8}$/);
      expect(world.of('promotion')).toMatchObject([
        { code: voucher, limit: 1, endsAt: '2026-04-08T12:00:00.000Z' },
      ]);
    }),
  );

  it.effect('never fills in what somebody wrote a second time', () =>
    Effect.gen(function* () {
      const { world, act } = yield* setUp;

      yield* act('notification.send', {
        recipientId: 'noor',
        title: 'New',
        text: '{title} wins',
        tone: 'danger',
      });

      expect(world.told).toMatchObject([
        {
          to: 'noor',
          message: {
            text: '{title}: {text}',
            values: { text: '{title} wins' },
          },
        },
      ]);
      expect(
        yield* refusalOf(
          act('notification.send', {
            recipientId: 'gone',
            title: 'x',
            text: 'y',
            tone: 'neutral',
          }),
        ),
      ).toContain('This person isn’t here any more');
    }),
  );

  it.effect('knows no other actions', () =>
    Effect.gen(function* () {
      const { act } = yield* setUp;

      expect(yield* refusalOf(act('constructor', {}))).toContain(
        'doesn’t exist any more',
      );
      expect(
        yield* refusalOf(act('order.change', { status: 'ready' })),
      ).toContain('nothing to change');
    }),
  );
});

const setUp = Effect.gen(function* () {
  const world = yield* makeMadeUpWorld;
  const owner = { id: 'noor', name: 'Noor' };
  world.people.set('noor', owner);
  const act = (name: string, settings: object, about?: About) =>
    performAction(
      {
        name,
        settings: { ...settings },
        about,
        owner,
        by: owner,
        start: () => Effect.succeed(''),
      },
      world,
    );
  return { world, act };
});
