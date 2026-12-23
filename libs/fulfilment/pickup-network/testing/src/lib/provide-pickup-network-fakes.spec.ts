import { TestBed } from '@angular/core/testing';
import { StoreRepository } from '@marketplace/entities/store/data-access';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { providePickupNetworkFakes } from './provide-pickup-network-fakes';

describe(providePickupNetworkFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePickupNetworkFakes({
          stores: [storeMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(StoreRepositoryFake).getStores()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [providePickupNetworkFakes()],
    });
    TestBed.inject(StoreRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StoreRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
