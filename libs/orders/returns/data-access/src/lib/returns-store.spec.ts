import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ClaimRepositoryFake,
  claimMother,
  provideClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { provideOrderRepositoryFake } from '@marketplace/entities/order/testing';
import { provideShipmentRepositoryFake } from '@marketplace/entities/shipment/testing';
import { ReturnsStore } from './returns-store';

describe(ReturnsStore, () => {
  it('tells others about a new one', async () => {
    const { store } = createStore();

    await store.open(claimMother.build());

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'return.requested' },
    ]);
  });

  it('counts the ones that fit', async () => {
    const { store, claimFake } = createStore();
    claimFake.setClaims(claimMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideClaimRepositoryFake(),
        provideOrderRepositoryFake(),
        provideShipmentRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ReturnsStore),
      claimFake: TestBed.inject(ClaimRepositoryFake),
    };
  }
});
