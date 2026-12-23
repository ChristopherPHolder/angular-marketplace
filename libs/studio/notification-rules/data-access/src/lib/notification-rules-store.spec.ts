import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { NotificationRulesStore } from './notification-rules-store';

describe(NotificationRulesStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, notificationFake } = createStore();
    notificationFake.setNotifications(notificationMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('call-back', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'studio/notification-rules/call-back',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/studio/notification-rules/notification-rules';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('notification-rules'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('notification-rules', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideNotificationRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(NotificationRulesStore),
      api: TestBed.inject(ApiClientFake),
      notificationFake: TestBed.inject(NotificationRepositoryFake),
    };
  }
});
