import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideCategoryRepositoryFake } from '@marketplace/entities/category/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';
import { SavedSearchesStore } from './saved-searches-store';

describe(SavedSearchesStore, () => {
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

    await store.match(notificationMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'search.new-match' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, notificationFake } = createStore();
    notificationFake.setNotifications(notificationMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    notificationFake.setNotifications(notificationMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'listing.published',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/search/saved-searches/search-alert';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('search-alert'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('search-alert', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideNotificationRepositoryFake(),
        provideCategoryRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SavedSearchesStore),
      api: TestBed.inject(ApiClientFake),
      notificationFake: TestBed.inject(NotificationRepositoryFake),
    };
  }
});
