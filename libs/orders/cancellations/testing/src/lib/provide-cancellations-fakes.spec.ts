import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { CancellationsStore } from '@marketplace/orders/cancellations/data-access';
import { provideCancellationsFakes } from './provide-cancellations-fakes';

describe(provideCancellationsFakes, () => {
  it('starts with a few orders', async () => {
    TestBed.configureTestingModule({
      providers: [provideCancellationsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CancellationsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCancellationsFakes({
          orders: [orderMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(OrderRepositoryFake).getOrders()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideCancellationsFakes()],
    });
    TestBed.inject(OrderRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(OrderRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
