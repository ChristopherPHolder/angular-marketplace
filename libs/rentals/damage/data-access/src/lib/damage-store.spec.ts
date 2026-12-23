import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAssetRepositoryFake } from '@marketplace/entities/asset/testing';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { DamageStore } from './damage-store';

describe(DamageStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(claimMother.build({ status: 'open' }))).toContainEqual({
      value: 'waiting-for-buyer',
      label: 'Ask the buyer',
    });
    expect(store.steps(claimMother.build({ status: 'decided' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, claimFake } = createStore();
    const claim = claimMother.build({ status: 'open' });
    claimFake.setClaims([claim]);

    await expect(store.move(claim, 'waiting-for-buyer')).resolves.toMatchObject(
      { status: 'waiting-for-buyer' },
    );

    expect(claimFake.getClaims()).toMatchObject([
      { status: 'waiting-for-buyer' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'charge-for-damage',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rentals/damage/charge-for-damage',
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
        provideAssetRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(DamageStore),
      api: TestBed.inject(ApiClientFake),
      claimFake: TestBed.inject(ClaimRepositoryFake),
    };
  }
});
