import { TestBed } from '@angular/core/testing';
import { AddressesStore } from '@marketplace/account/addresses/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { AddressRepository } from '@marketplace/entities/address/data-access';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import { provideAddressesFakes } from './provide-addresses-fakes';

describe(provideAddressesFakes, () => {
  it('starts with a few addresses', async () => {
    TestBed.configureTestingModule({
      providers: [provideAddressesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AddressesStore).mine(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAddressesFakes({
          addresses: [addressMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(AddressRepositoryFake).getAddresses()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAddressesFakes()] });
    TestBed.inject(AddressRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AddressRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
