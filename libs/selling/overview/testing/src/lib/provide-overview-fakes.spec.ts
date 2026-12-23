import { TestBed } from '@angular/core/testing';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { provideOverviewFakes } from './provide-overview-fakes';

describe(provideOverviewFakes, () => {
  it('starts with a few orders', async () => {
    TestBed.configureTestingModule({ providers: [provideOverviewFakes()] });

    await expect(TestBed.inject(OrderRepository).list()).resolves.toMatchObject(
      { total: 5 },
    );
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideOverviewFakes({ orders: [orderMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(OrderRepositoryFake).getOrders()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideOverviewFakes()] });
    TestBed.inject(OrderRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(OrderRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
