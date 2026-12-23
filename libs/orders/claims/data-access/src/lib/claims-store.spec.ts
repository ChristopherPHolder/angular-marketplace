import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { ClaimsStore } from './claims-store';

describe(ClaimsStore, () => {
  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(claimMother.build({ status: 'open' }))).toContainEqual({
      value: 'withdrawn',
      label: 'Withdraw',
      isFinal: true,
    });
    expect(store.steps(claimMother.build({ status: 'escalated' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, claimFake } = createStore();
    const claim = claimMother.build({ status: 'open' });
    claimFake.setClaims([claim]);

    await expect(store.move(claim, 'withdrawn')).resolves.toMatchObject({
      status: 'withdrawn',
    });

    expect(claimFake.getClaims()).toMatchObject([{ status: 'withdrawn' }]);
  });

  it('tells others about a new one', async () => {
    const { store } = createStore();

    await store.open(claimMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'claim.opened' },
    ]);
  });

  it('loads again when it hears something', async () => {
    const { store, claimFake } = createStore();
    claimFake.setClaims(claimMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    claimFake.setClaims(claimMother.list(2));
    TestBed.inject(Notifications).push({
      topic: 'claim.resolved',
      text: 'Something happened',
    });

    await expect.poll(() => page.value()?.total).toBe(2);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideClaimRepositoryFake(),
        provideOrderRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ClaimsStore),
      claimFake: TestBed.inject(ClaimRepositoryFake),
    };
  }
});
