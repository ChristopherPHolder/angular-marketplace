// @vitest-environment node
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { it } from '@effect/vitest';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { makeMarketVersions } from './market-versions';

const MONDAY = '2026-05-04T09:00:00.000Z';
const TUESDAY = '2026-05-05T09:00:00.000Z';

const start = mergeConfiguration({
  market: 'sneakers',
  name: 'Sneakers',
  modules: ['purchase/bag'],
});

/** A market on a Monday, whose bag needs a checkout. */
const setUp = Effect.gen(function* () {
  yield* TestClock.setTime(Date.parse(MONDAY));
  return yield* makeMarketVersions(start, {
    expandModules: (chosen) =>
      chosen.includes('purchase/bag')
        ? [...new Set([...chosen, 'purchase/checkout'])]
        : chosen,
  });
});

describe(makeMarketVersions, () => {
  it.effect(
    'switches on what the chosen modules need, now and in later versions',
    () =>
      Effect.gen(function* () {
        const versions = yield* setUp;
        expect((yield* versions.published).modules).toEqual([
          'purchase/bag',
          'purchase/checkout',
        ]);

        const { revision } = yield* versions.save(
          1,
          { modules: ['purchase/bag', 'listing/reviews'] },
          'Elif',
        );
        yield* versions.publish(revision, undefined, 'Elif');

        const { modules } = yield* versions.published;
        expect(modules).toContain('purchase/checkout');
      }),
  );

  it.effect(
    'shows a planned version from its moment on, and keeps what was drafted since',
    () =>
      Effect.gen(function* () {
        const versions = yield* setUp;
        const { revision } = yield* versions.save(
          1,
          { name: 'Sneakers & Co' },
          'Elif',
        );
        yield* versions.schedule(revision, TUESDAY, 'New name', 'Elif');
        yield* versions.save(revision, { currency: 'CHF' }, 'Finn');
        expect((yield* versions.published).name).toBe('Sneakers');

        yield* TestClock.setTime(Date.parse(TUESDAY));

        expect(yield* versions.published).toMatchObject({
          name: 'Sneakers & Co',
          currency: start.currency,
        });
        expect((yield* versions.versions)[0]).toMatchObject({
          number: 2,
          publishedAt: TUESDAY,
          note: 'New name',
          sections: ['name'],
        });
        expect((yield* versions.draft).changes).toEqual({ currency: 'CHF' });
        expect(yield* versions.plan).toBeUndefined();
      }),
  );

  it.effect("doesn't let two people undo each other's work", () =>
    Effect.gen(function* () {
      const versions = yield* setUp;
      yield* versions.save(1, { name: 'One' }, 'Elif');

      const { message } = yield* Effect.flip(
        versions.save(1, { name: 'Two' }, 'Finn'),
      );

      expect(message).toBe('Somebody changed this in the meantime');
      expect((yield* versions.draft).changes).toEqual({ name: 'One' });
    }),
  );

  it.effect('publishes nothing that people could not read', () =>
    Effect.gen(function* () {
      const versions = yield* setUp;
      const { revision, problems } = yield* versions.save(
        1,
        { theme: { 'color-text': '#eeeeee', 'color-background': '#ffffff' } },
        'Elif',
      );

      expect(problems[0]).toMatchObject({ section: 'theme' });
      const refused = yield* Effect.flip(
        versions.publish(revision, undefined, 'Elif'),
      );
      expect(refused._tag).toBe('Invalid');
    }),
  );
});
