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
  it('writes down who would have got what, the newest first', async () => {
    const source = setup();

    await source.deliver({ to: 'demo:1', by: 'email', message });
    await source.deliver({ to: 'demo:2', by: 'push', message });

    expect(source.sent).toEqual([
      { to: 'demo:2', by: 'push', message, at: '2026-03-09T12:00:00.000Z' },
      { to: 'demo:1', by: 'email', message, at: '2026-03-09T12:00:00.000Z' },
    ]);
  });

  it('sends the same message once per channel', async () => {
    const source = setup();

    await source.deliver({ to: 'demo:1', by: 'email', message });
    await source.deliver({ to: 'demo:1', by: 'email', message });
    await source.deliver({ to: 'demo:1', by: 'push', message });

    expect(source.sent.map(({ by }) => by)).toEqual(['push', 'email']);
  });

  it('says so when there is nobody to send it to', async () => {
    const source = setup();

    await expect(
      source.deliver({ to: 'demo:900', by: 'email', message }),
    ).rejects.toMatchObject({ status: 404 });
    expect(source.sent).toEqual([]);
  });
});

function setup() {
  const harbour = mergeConfiguration({ market: 'harbour' });
  return createDemoNotificationsSource(
    harbour,
    createDemoConnection({ now: fixedClock().now }),
  );
}
