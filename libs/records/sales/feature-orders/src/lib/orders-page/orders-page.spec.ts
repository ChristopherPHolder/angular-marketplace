import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { orderTitle } from '@marketplace/entities/order/model';
import {
  orderMother,
  provideOrderRepositoryFake,
  OrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { OrdersPage } from './orders-page';

describe(OrdersPage, () => {
  it('shows what there is', async () => {
    const one = orderMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideOrderRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(OrderRepositoryFake).setOrders([one]);
    TestBed.createComponent(OrdersPage);

    expect(
      (await screen.findAllByText(orderTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
