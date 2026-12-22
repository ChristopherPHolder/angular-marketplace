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
  it('fills in the values, and gives an email a subject', async () => {
    const { source, sent } = setup();

    await source.deliver(accepted);

    expect(await sent()).toMatchObject([
      {
        channel: 'EMAIL',
        recipient: { external_id: 'demo:1' },
        subject: 'Harbour: The Pier accepted your offer',
        body: 'The Pier accepted your offer',
        tags: ['offer.accepted'],
      },
    ]);
  });

  it('uses the words of the market', async () => {
    const { source, sent } = setup({
      '{seller} accepted your offer': '{seller} said yes',
    });

    await source.deliver({ ...accepted, by: 'push' });

    expect(await sent()).toMatchObject([
      { channel: 'PUSH', body: 'The Pier said yes' },
    ]);
  });

  it('sends the same message once per channel', async () => {
    const { source, sent } = setup();

    await source.deliver(accepted);
    await source.deliver(accepted);
    await source.deliver({ ...accepted, by: 'text-message' });

    expect((await sent()).map(({ channel }) => channel)).toEqual([
      'SMS',
      'EMAIL',
    ]);
  });

  it('keeps a text message short', async () => {
    const { source, sent } = setup();
    const message = { id: '8', topic: 'news', text: 'a'.repeat(200) };

    await source.deliver({ to: 'demo:1', by: 'text-message', message });

    expect((await sent())[0].body).toBe(`${'a'.repeat(159)}…`);
  });

  it('says so when they don’t know somebody', async () => {
    const unknown = setup().source.deliver({ ...accepted, to: 'demo:900' });

    await expect(unknown).rejects.toMatchObject({ status: 404 });
  });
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
