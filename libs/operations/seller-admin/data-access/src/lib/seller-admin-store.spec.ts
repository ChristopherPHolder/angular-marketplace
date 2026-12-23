import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  SellerRepositoryFake,
  provideSellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { SellerAdminStore } from './seller-admin-store';

describe(SellerAdminStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSellerRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SellerAdminStore),
      sellerFake: TestBed.inject(SellerRepositoryFake),
    };
  }
});
