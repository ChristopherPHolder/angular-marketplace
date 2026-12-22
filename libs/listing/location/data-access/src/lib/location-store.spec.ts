import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AddressRepositoryFake,
  addressMother,
  provideAddressRepositoryFake,
} from '@marketplace/entities/address/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { LocationStore } from './location-store';

describe(LocationStore, () => {
  it('lists again after something was removed', async () => {
    const { store, addressFake } = createStore();
    addressFake.setAddresses(addressMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, addressFake } = createStore();
    addressFake.setAddresses(addressMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideAddressRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LocationStore),
      addressFake: TestBed.inject(AddressRepositoryFake),
    };
  }
});
