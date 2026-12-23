import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  SubscriptionRepositoryFake,
  provideSubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { TrialsStore } from './trials-store';

describe(TrialsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, subscriptionFake } = createStore();
    subscriptionFake.setSubscriptions(subscriptionMother.list(3));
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
      store.steps(subscriptionMother.build({ status: 'trial' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(
      store.steps(subscriptionMother.build({ status: 'cancelled' })),
    ).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, subscriptionFake } = createStore();
    const subscription = subscriptionMother.build({ status: 'trial' });
    subscriptionFake.setSubscriptions([subscription]);

    await expect(store.move(subscription, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(subscriptionFake.getSubscriptions()).toMatchObject([
      { status: 'active' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('extend-a-trial', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'recurring/trials/extend-a-trial',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/recurring/trials/set-up-a-trial';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-up-a-trial'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-up-a-trial', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideSubscriptionRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(TrialsStore),
      api: TestBed.inject(ApiClientFake),
      subscriptionFake: TestBed.inject(SubscriptionRepositoryFake),
    };
  }
});
