import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { BroadcastsStore } from './broadcasts-store';

describe(BroadcastsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, notificationFake } = createStore();
    notificationFake.setNotifications(notificationMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(notificationMother.build({ status: 'unread' })),
    ).toContainEqual({ value: 'archived', label: 'Archive' });
    expect(
      store.steps(notificationMother.build({ status: 'archived' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, notificationFake } = createStore();
    const notification = notificationMother.build({ status: 'unread' });
    notificationFake.setNotifications([notification]);

    await expect(store.move(notification, 'archived')).resolves.toMatchObject({
      status: 'archived',
    });

    expect(notificationFake.getNotifications()).toMatchObject([
      { status: 'archived' },
    ]);
  });

  it('tells others about a new one', async () => {
    const { store } = createStore();

    await store.announce(notificationMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'market.announcement' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideNotificationRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BroadcastsStore),
      notificationFake: TestBed.inject(NotificationRepositoryFake),
    };
  }
});
