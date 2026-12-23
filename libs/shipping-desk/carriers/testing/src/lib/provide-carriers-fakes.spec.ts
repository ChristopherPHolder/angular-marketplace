import { TestBed } from '@angular/core/testing';
import { CarrierRepository } from '@marketplace/entities/carrier/data-access';
import {
  CarrierRepositoryFake,
  carrierMother,
} from '@marketplace/entities/carrier/testing';
import { provideCarriersFakes } from './provide-carriers-fakes';

describe(provideCarriersFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCarriersFakes({
          carriers: [carrierMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(CarrierRepositoryFake).getCarriers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCarriersFakes()] });
    TestBed.inject(CarrierRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CarrierRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
