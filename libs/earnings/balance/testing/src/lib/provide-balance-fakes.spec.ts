import { TestBed } from '@angular/core/testing';
import { BalanceStore } from '@marketplace/earnings/balance/data-access';
import { PaymentRepository } from '@marketplace/entities/payment/data-access';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import { provideBalanceFakes } from './provide-balance-fakes';

describe(provideBalanceFakes, () => {
  it('starts with a few payments', async () => {
    TestBed.configureTestingModule({ providers: [provideBalanceFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BalanceStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBalanceFakes({
          payments: [paymentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PaymentRepositoryFake).getPayments()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideBalanceFakes()] });
    TestBed.inject(PaymentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PaymentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
