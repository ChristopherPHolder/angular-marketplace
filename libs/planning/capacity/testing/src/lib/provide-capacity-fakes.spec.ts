import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { StoreRepository } from '@marketplace/entities/store/data-access';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import { CapacityStore } from '@marketplace/planning/capacity/data-access';
import { provideCapacityFakes } from './provide-capacity-fakes';

describe(provideCapacityFakes, () => {
  it('starts with a few stores', async () => {
    TestBed.configureTestingModule({
      providers: [provideCapacityFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CapacityStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCapacityFakes({ stores: [storeMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(StoreRepositoryFake).getStores()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCapacityFakes()] });
    TestBed.inject(StoreRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(StoreRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
