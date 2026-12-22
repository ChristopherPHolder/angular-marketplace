import { TestBed } from '@angular/core/testing';
import { PaymentRepository } from '@marketplace/entities/payment/data-access';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import { RefundsStore } from '@marketplace/orders/refunds/data-access';
import { provideRefundsFakes } from './provide-refunds-fakes';

describe(provideRefundsFakes, () => {
  it('starts with a few payments', async () => {
    TestBed.configureTestingModule({ providers: [provideRefundsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RefundsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRefundsFakes({
          payments: [paymentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PaymentRepositoryFake).getPayments()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRefundsFakes()] });
    TestBed.inject(PaymentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PaymentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
