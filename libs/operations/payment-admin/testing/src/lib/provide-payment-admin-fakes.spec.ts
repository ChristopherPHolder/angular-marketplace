import { TestBed } from '@angular/core/testing';
import { PaymentRepository } from '@marketplace/entities/payment/data-access';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import { PaymentAdminStore } from '@marketplace/operations/payment-admin/data-access';
import { providePaymentAdminFakes } from './provide-payment-admin-fakes';

describe(providePaymentAdminFakes, () => {
  it('starts with a few payments', async () => {
    TestBed.configureTestingModule({ providers: [providePaymentAdminFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PaymentAdminStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePaymentAdminFakes({
          payments: [paymentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PaymentRepositoryFake).getPayments()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePaymentAdminFakes()] });
    TestBed.inject(PaymentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PaymentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
