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

  it('keeps the old ones on screen until the new ones are there', async () => {
    const { store, claimFake } = createStore();
    claimFake.setClaims(claimMother.list(1));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(1);

    claimFake.setClaims(claimMother.list(2));
    store.refresh();
    TestBed.tick();

    expect(page.isLoading()).toBe(true);
    expect(page.value()?.total).toBe(1);
    await expect.poll(() => page.value()?.total).toBe(2);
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
