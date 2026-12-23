import { TestBed } from '@angular/core/testing';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { ProtectionStore } from '@marketplace/orders/protection/data-access';
import { provideProtectionFakes } from './provide-protection-fakes';

describe(provideProtectionFakes, () => {
  it('starts with a few orders', async () => {
    TestBed.configureTestingModule({ providers: [provideProtectionFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ProtectionStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideProtectionFakes({
          orders: [orderMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(OrderRepositoryFake).getOrders()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideProtectionFakes()] });
    TestBed.inject(OrderRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(OrderRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
