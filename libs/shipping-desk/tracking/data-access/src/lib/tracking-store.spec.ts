import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { TrackingStore } from './tracking-store';

describe(TrackingStore, () => {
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'report-a-tracking-fault',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'shipping-desk/tracking/report-a-tracking-fault',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideShipmentRepositoryFake(),
        provideNotificationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TrackingStore),
      api: TestBed.inject(ApiClientFake),
      notificationFake: TestBed.inject(NotificationRepositoryFake),
    };
  }
});
