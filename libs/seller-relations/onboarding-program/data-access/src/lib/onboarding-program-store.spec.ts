import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { OnboardingProgramStore } from './onboarding-program-store';

describe(OnboardingProgramStore, () => {
  it('lists again after something was removed', async () => {
    const { store, sellerFake } = createStore();
    sellerFake.setSellers(sellerMother.list(3));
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
      store.steps(sellerMother.build({ status: 'pending' })),
    ).toContainEqual({ value: 'active', label: 'Make active' });
    expect(store.steps(sellerMother.build({ status: 'closed' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, sellerFake } = createStore();
    const seller = sellerMother.build({ status: 'pending' });
    sellerFake.setSellers([seller]);

    await expect(store.move(seller, 'active')).resolves.toMatchObject({
      status: 'active',
    });

    expect(sellerFake.getSellers()).toMatchObject([{ status: 'active' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('unblock-a-seller', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-relations/onboarding-program/unblock-a-seller',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/seller-relations/onboarding-program/build-an-onboarding-checklist';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('build-an-onboarding-checklist'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('build-an-onboarding-checklist', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideSellerRepositoryFake(),
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(OnboardingProgramStore),
      api: TestBed.inject(ApiClientFake),
      sellerFake: TestBed.inject(SellerRepositoryFake),
    };
  }
});
