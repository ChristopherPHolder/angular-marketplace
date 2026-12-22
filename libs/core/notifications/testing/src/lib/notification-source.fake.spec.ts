import {
  NotificationSourceFake,
  createNotificationMessage,
} from './notification-source.fake';

describe(NotificationSourceFake, () => {
  it('keeps what it delivered, and fails for somebody unreachable', async () => {
    const source = new NotificationSourceFake();
    const message = createNotificationMessage({ id: '1' });

    await source.deliver({ to: 'ada', by: 'email', message });

    expect(source.delivered).toEqual([{ to: 'ada', by: 'email', message }]);
    await expect(
      source.deliver({ to: 'nobody', by: 'email', message }),
    ).rejects.toThrow("Can't reach nobody");
  });
});
