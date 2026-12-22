import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  provideSignedInUser,
  signOut,
} from '@marketplace/core/session/testing';
import {
  AddressRepositoryFake,
  addressMother,
  provideAddressRepositoryFake,
} from '@marketplace/entities/address/testing';
import { AddressAnswers, AddressesStore } from './addresses-store';

describe(AddressesStore, () => {
  it('shows somebody their own addresses, the preferred one first', async () => {
    const { mine } = createStore();

    await expect
      .poll(() => mine.value()?.items.map(({ label }) => label))
      .toEqual(['Office', 'Home']);
  });

  it('shows nothing to a visitor', async () => {
    const { mine } = createStore();
    await expect.poll(() => mine.value()?.total).toBe(2);

    signOut();

    await expect.poll(() => mine.value()).toBeUndefined();
  });

  it('has a new one right away, under the name of who added it', async () => {
    const { store, mine } = createStore();

    const added = await store.add(SUMMER_HOUSE);

    expect(added.userId).toBe('demo:1');
    await expect.poll(() => mine.value()?.total).toBe(3);
  });

  it('prefers only one for the same use', async () => {
    const { store, preferred } = createStore();

    await store.change('demo:1', { preferred: true });

    expect(preferred()).toEqual(['Home', 'Somebody else’s']);
  });

  it('forgets one', async () => {
    const { store, mine } = createStore();

    await store.remove('demo:2');

    await expect
      .poll(() => mine.value()?.items.map(({ label }) => label))
      .toEqual(['Home']);
  });

  const SUMMER_HOUSE: AddressAnswers = {
    label: 'Summer house',
    recipient: 'Ada Field',
    street: '3 Ferry Quay',
    postalCode: '30150',
    city: 'Port Alder',
    country: 'ES',
    use: 'delivery',
    preferred: false,
  };

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSignedInUser({ id: 'demo:1', name: 'Ada', permissions: [] }),
        provideAddressRepositoryFake(),
      ],
    });
    const fake = TestBed.inject(AddressRepositoryFake);
    const address = (
      id: string,
      userId: string,
      label: string,
      preferred: boolean,
    ) => addressMother.build({ id, userId, label, preferred, use: 'delivery' });
    fake.setAddresses([
      address('demo:1', 'demo:1', 'Home', false),
      address('demo:2', 'demo:1', 'Office', true),
      address('demo:3', 'demo:2', 'Somebody else’s', true),
    ]);
    const store = TestBed.inject(AddressesStore);
    return {
      store,
      mine: TestBed.runInInjectionContext(() => store.mine()),
      preferred: () =>
        fake
          .getAddresses()
          .filter((one) => one.preferred)
          .map(({ label }) => label),
    };
  }
});
