import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { LocalPaymentsStore } from '@marketplace/cross-border/local-payments/data-access';
import { PaymentRepository } from '@marketplace/entities/payment/data-access';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import { provideLocalPaymentsFakes } from './provide-local-payments-fakes';

describe(provideLocalPaymentsFakes, () => {
  it('starts with a few payments', async () => {
    TestBed.configureTestingModule({
      providers: [provideLocalPaymentsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LocalPaymentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLocalPaymentsFakes({
          payments: [paymentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PaymentRepositoryFake).getPayments()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideLocalPaymentsFakes()],
    });
    TestBed.inject(PaymentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PaymentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
