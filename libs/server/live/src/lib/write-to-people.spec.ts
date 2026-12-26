// @vitest-environment node
import { Effect } from 'effect';
import { it } from '@effect/vitest';
import {
  Delivery,
  NotificationSource,
} from '@marketplace/core/notifications/contract';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { OpenMarket } from '@marketplace/server/open-market';
import { writeTo } from './write-to-people';

const OFFER = { topic: 'offer.received', text: 'You received an offer' };

describe('writeTo', () => {
  it.effect('sends an email', () =>
    Effect.gen(function* () {
      const { market, sent } = setUp();

      yield* writeTo('demo:ben', OFFER, market);

      expect(sent).toMatchObject([
        { to: 'demo:ben', by: 'email', message: OFFER },
      ]);
    }),
  );

  it.effect("doesn't write about what the market keeps quiet", () =>
    Effect.gen(function* () {
      const { market, sent } = setUp({ show: 'inbox' });

      yield* writeTo('demo:ben', OFFER, market);

      expect(sent).toEqual([]);
    }),
  );

  it.effect("doesn't try with somebody who can't send emails", () =>
    Effect.gen(function* () {
      const { market, sent } = setUp({ channels: ['push'] });

      yield* writeTo('demo:ben', OFFER, market);

      expect(sent).toEqual([]);
    }),
  );

  function setUp({
    show = 'toast',
    channels = ['email'],
  }: {
    show?: 'toast' | 'inbox';
    channels?: NotificationSource['channels'];
  } = {}) {
    const sent: Delivery[] = [];
    const source: NotificationSource = {
      channels,
      deliver: (delivery) => Effect.sync(() => void sent.push(delivery)),
    };
    const market = {
      configuration: Effect.succeed(
        mergeConfiguration({ notifications: [{ topic: OFFER.topic, show }] }),
      ),
      data: { service: () => source },
    } as unknown as OpenMarket;
    return { market, sent };
  }
});
