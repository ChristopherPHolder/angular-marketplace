import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { AnnouncementsStore } from './announcements-store';

describe(AnnouncementsStore, () => {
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
    ).toContainEqual({ value: 'read', label: 'Mark as read' });
    expect(store.steps(notificationMother.build({ status: 'read' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, notificationFake } = createStore();
    const notification = notificationMother.build({ status: 'unread' });
    notificationFake.setNotifications([notification]);

    await expect(store.move(notification, 'read')).resolves.toMatchObject({
      status: 'read',
    });

    expect(notificationFake.getNotifications()).toMatchObject([
      { status: 'read' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, notificationFake } = createStore();
    notificationFake.setNotifications(notificationMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    notificationFake.setNotifications(notificationMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'market.announcement',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideNotificationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AnnouncementsStore),
      notificationFake: TestBed.inject(NotificationRepositoryFake),
    };
  }
});
