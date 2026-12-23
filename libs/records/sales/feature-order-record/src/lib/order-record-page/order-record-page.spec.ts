import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { orderTitle } from '@marketplace/entities/order/model';
import {
  orderMother,
  provideOrderRepositoryFake,
  OrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { OrderRecordPage } from './order-record-page';

describe(OrderRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = orderMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideOrderRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(OrderRepositoryFake).setOrders([one]);
    TestBed.createComponent(OrderRecordPage);

    expect(
      (await screen.findAllByText(orderTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
