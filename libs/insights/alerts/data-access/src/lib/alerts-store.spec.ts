import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideMetricRepositoryFake } from '@marketplace/entities/metric/testing';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { AlertsStore } from './alerts-store';

describe(AlertsStore, () => {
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

  it('tells others about a new one', async () => {
    const { store } = createStore();

    await store.raise(notificationMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'insight.triggered' },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/insights/alerts/create-an-alert';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('create-an-alert'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('create-an-alert', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  it('asks for a number in the days somebody chose', async () => {
    const { store, api } = createStore();
    const range = { from: '2026-03-01', to: '2026-03-02' };
    api.onGet('reports/alerts', {
      metric: 'alerts',
      range,
      value: 9,
      before: 4,
      days: [4, 5],
    });

    const report = TestBed.runInInjectionContext(() =>
      store.report('alerts', () => range),
    );

    await expect.poll(() => report.value()?.value).toBe(9);
    expect(api.reads).toMatchObject([
      { path: 'reports/alerts', params: range },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideMetricRepositoryFake(),
        provideNotificationRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AlertsStore),
      api: TestBed.inject(ApiClientFake),
      notificationFake: TestBed.inject(NotificationRepositoryFake),
    };
  }
});
