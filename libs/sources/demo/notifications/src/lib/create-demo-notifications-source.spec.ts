import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { TestClock } from 'effect/testing';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoNotificationsSource } from './create-demo-notifications-source';

const message = {
  id: '7',
  topic: 'offer.accepted',
  text: 'Your offer was accepted',
};

describe(createDemoNotificationsSource, () => {
  it.effect('writes down who would have got what, the newest first', () =>
    Effect.gen(function* () {
      yield* TestClock.setTime(Date.parse('2026-03-09T12:00:00Z'));
      const source = setup();

      yield* source.deliver({ to: 'demo:1', by: 'email', message });
      yield* source.deliver({ to: 'demo:2', by: 'push', message });

      expect(source.sent).toEqual([
        { to: 'demo:2', by: 'push', message, at: '2026-03-09T12:00:00.000Z' },
        { to: 'demo:1', by: 'email', message, at: '2026-03-09T12:00:00.000Z' },
      ]);
    }),
  );

  it.effect('sends the same message once per channel', () =>
    Effect.gen(function* () {
      const source = setup();

      yield* source.deliver({ to: 'demo:1', by: 'email', message });
      yield* source.deliver({ to: 'demo:1', by: 'email', message });
      yield* source.deliver({ to: 'demo:1', by: 'push', message });

      expect(source.sent.map(({ by }) => by)).toEqual(['push', 'email']);
    }),
  );

  it.effect('says so when there is nobody to send it to', () =>
    Effect.gen(function* () {
      const source = setup();

      expect(
        yield* Effect.flip(
          source.deliver({ to: 'demo:900', by: 'email', message }),
        ),
      ).toMatchObject({ _tag: 'NotFound' });
      expect(source.sent).toEqual([]);
    }),
  );
});

function setup() {
  const harbour = mergeConfiguration({ market: 'harbour' });
  return createDemoNotificationsSource(
    harbour,
    createDemoConnection({ firstDay: fixedClock().now() }),
  );
}
