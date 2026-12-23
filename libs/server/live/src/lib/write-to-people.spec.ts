// @vitest-environment node
import {
  Delivery,
  NotificationSource,
} from '@marketplace/core/notifications/contract';
import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { OpenMarket } from '@marketplace/server/open-market';
import { writeTo } from './write-to-people';

const OFFER = { topic: 'offer.received', text: 'You received an offer' };

describe(writeTo, () => {
  it('sends an email', async () => {
    const { market, sent } = setUp();

    await writeTo('demo:ben', OFFER, market);

    expect(sent).toMatchObject([
      { to: 'demo:ben', by: 'email', message: OFFER },
    ]);
  });

  it("doesn't write about what the market keeps quiet", async () => {
    const { market, sent } = setUp({ show: 'inbox' });

    await writeTo('demo:ben', OFFER, market);

    expect(sent).toEqual([]);
  });

  it("doesn't try with somebody who can't send emails", async () => {
    const { market, sent } = setUp({ channels: ['push'] });

    await writeTo('demo:ben', OFFER, market);

    expect(sent).toEqual([]);
  });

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
      deliver: async (delivery) => void sent.push(delivery),
    };
    const market = {
      configuration: mergeConfiguration({
        notifications: [{ topic: OFFER.topic, show }],
      }),
      data: { service: () => source },
    } as unknown as OpenMarket;
    return { market, sent };
  }
});
