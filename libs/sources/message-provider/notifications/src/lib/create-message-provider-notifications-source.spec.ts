import { it } from '@effect/vitest';
import { Effect } from 'effect';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import type { Delivery } from '@marketplace/core/notifications/contract';
import { createMessageProviderConnection } from '@marketplace/sources/message-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createMessageProviderNotificationsSource } from './create-message-provider-notifications-source';

const accepted: Delivery = {
  to: 'demo:1',
  by: 'email',
  message: {
    id: '7',
    topic: 'offer.accepted',
    text: '{seller} accepted your offer',
    values: { seller: 'The Pier' },
  },
};

describe(createMessageProviderNotificationsSource, () => {
  it.effect('fills in the values, and gives an email a subject', () =>
    Effect.gen(function* () {
      const { source, sent } = setup();

      yield* source.deliver(accepted);

      expect(yield* sent()).toMatchObject([
        {
          channel: 'EMAIL',
          recipient: { external_id: 'demo:1' },
          subject: 'Harbour: The Pier accepted your offer',
          body: 'The Pier accepted your offer',
          tags: ['offer.accepted'],
        },
      ]);
    }),
  );

  it.effect('uses the words of the market', () =>
    Effect.gen(function* () {
      const { source, sent } = setup({
        '{seller} accepted your offer': '{seller} said yes',
      });

      yield* source.deliver({ ...accepted, by: 'push' });

      expect(yield* sent()).toMatchObject([
        { channel: 'PUSH', body: 'The Pier said yes' },
      ]);
    }),
  );

  it.effect('sends the same message once per channel', () =>
    Effect.gen(function* () {
      const { source, sent } = setup();

      yield* source.deliver(accepted);
      yield* source.deliver(accepted);
      yield* source.deliver({ ...accepted, by: 'text-message' });

      expect((yield* sent()).map(({ channel }) => channel)).toEqual([
        'SMS',
        'EMAIL',
      ]);
    }),
  );

  it.effect('keeps a text message short', () =>
    Effect.gen(function* () {
      const { source, sent } = setup();
      const message = { id: '8', topic: 'news', text: 'a'.repeat(200) };

      yield* source.deliver({ to: 'demo:1', by: 'text-message', message });

      expect((yield* sent())[0].body).toBe(`${'a'.repeat(159)}…`);
    }),
  );

  it.effect('says so when they don’t know somebody', () =>
    Effect.gen(function* () {
      const unknown = setup().source.deliver({ ...accepted, to: 'demo:900' });

      expect(yield* Effect.flip(unknown)).toMatchObject({ _tag: 'NotFound' });
    }),
  );
});

function setup(texts: Readonly<Record<string, string>> = {}) {
  const harbour = mergeConfiguration({
    market: 'harbour',
    name: 'Harbour',
    texts,
  });
  const connection = createMessageProviderConnection({ now: fixedClock().now });
  return {
    source: createMessageProviderNotificationsSource(harbour, connection),
    sent: () => connection.account(harbour).sent(),
  };
}
