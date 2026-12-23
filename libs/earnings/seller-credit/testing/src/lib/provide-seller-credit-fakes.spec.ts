import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { SellerCreditStore } from '@marketplace/earnings/seller-credit/data-access';
import { PayoutRepository } from '@marketplace/entities/payout/data-access';
import {
  PayoutRepositoryFake,
  payoutMother,
} from '@marketplace/entities/payout/testing';
import { provideSellerCreditFakes } from './provide-seller-credit-fakes';

describe(provideSellerCreditFakes, () => {
  it('starts with a few payouts', async () => {
    TestBed.configureTestingModule({
      providers: [provideSellerCreditFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SellerCreditStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSellerCreditFakes({
          payouts: [payoutMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PayoutRepositoryFake).getPayouts()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSellerCreditFakes()] });
    TestBed.inject(PayoutRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PayoutRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
