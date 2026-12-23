import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { CarrierRepository } from '@marketplace/entities/carrier/data-access';
import {
  CarrierRepositoryFake,
  carrierMother,
} from '@marketplace/entities/carrier/testing';
import { CarriersStore } from '@marketplace/shipping-desk/carriers/data-access';
import { provideCarriersFakes } from './provide-carriers-fakes';

describe(provideCarriersFakes, () => {
  it('starts with a few carriers', async () => {
    TestBed.configureTestingModule({
      providers: [provideCarriersFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CarriersStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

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
