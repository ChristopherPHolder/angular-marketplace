import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { provideStoreRepositoryFake } from '@marketplace/entities/store/testing';
import { provideTillRepositoryFake } from '@marketplace/entities/till/testing';
import { CounterReturnsStore } from './counter-returns-store';

describe(CounterReturnsStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(claimMother.build({ status: 'open' }))).toContainEqual({
      value: 'decided',
      label: 'Decide',
    });
    expect(store.steps(claimMother.build({ status: 'decided' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, claimFake } = createStore();
    const claim = claimMother.build({ status: 'open' });
    claimFake.setClaims([claim]);

    await expect(store.move(claim, 'decided')).resolves.toMatchObject({
      status: 'decided',
    });

    expect(claimFake.getClaims()).toMatchObject([{ status: 'decided' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'take-back-an-item',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'stores/counter-returns/take-back-an-item',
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
        provideClaimRepositoryFake(),
        provideOrderRepositoryFake(),
        provideTillRepositoryFake(),
        provideStoreRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CounterReturnsStore),
      api: TestBed.inject(ApiClientFake),
      claimFake: TestBed.inject(ClaimRepositoryFake),
    };
  }
});
