import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PaymentRepository } from '@marketplace/entities/payment/data-access';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import { EscrowStore } from '@marketplace/purchase/escrow/data-access';
import { provideEscrowFakes } from './provide-escrow-fakes';

describe(provideEscrowFakes, () => {
  it('starts with a few payments', async () => {
    TestBed.configureTestingModule({
      providers: [provideEscrowFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(EscrowStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEscrowFakes({
          payments: [paymentMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PaymentRepositoryFake).getPayments()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideEscrowFakes()] });
    TestBed.inject(PaymentRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PaymentRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
