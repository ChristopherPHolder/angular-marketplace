import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SellerRepository } from '@marketplace/entities/seller/data-access';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';
import { provideTraderChecksFakes } from './provide-trader-checks-fakes';

describe(provideTraderChecksFakes, () => {
  it('starts with a few sellers', async () => {
    TestBed.configureTestingModule({
      providers: [provideTraderChecksFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TraderChecksStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTraderChecksFakes({
          sellers: [sellerMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(SellerRepositoryFake).getSellers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTraderChecksFakes()] });
    TestBed.inject(SellerRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(SellerRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
