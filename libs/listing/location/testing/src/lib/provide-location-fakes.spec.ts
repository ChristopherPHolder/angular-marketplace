import { TestBed } from '@angular/core/testing';
import { AddressRepository } from '@marketplace/entities/address/data-access';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import { LocationStore } from '@marketplace/listing/location/data-access';
import { provideLocationFakes } from './provide-location-fakes';

describe(provideLocationFakes, () => {
  it('starts with a few addresses', async () => {
    TestBed.configureTestingModule({ providers: [provideLocationFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LocationStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLocationFakes({
          addresses: [addressMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(AddressRepositoryFake).getAddresses()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLocationFakes()] });
    TestBed.inject(AddressRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(AddressRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
