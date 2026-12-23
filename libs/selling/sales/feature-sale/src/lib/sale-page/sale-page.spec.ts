import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import { Claim } from '@marketplace/entities/claim/model';
import { claimMother } from '@marketplace/entities/claim/testing';
import { Shipment } from '@marketplace/entities/shipment/model';
import { shipmentMother } from '@marketplace/entities/shipment/testing';
import { provideSalesFakes } from '@marketplace/selling/sales/testing';
import { SalePage } from './sale-page';

const sale = orderMother.build({
  id: 'demo:1',
  number: 'A-1',
  status: 'paid',
  deliveryMode: 'parcel',
  lines: [
    {
      listingId: 'demo:7',
      listingName: 'Lamp',
      quantity: 2,
      price: { amount: 40, currency: 'EUR' },
    },
  ],
});

describe(SalePage, () => {
  it('goes from paid to packed, thing by thing', async () => {
    const fake = openPage(sale);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start packing' }),
    );

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Lamp is in the box' }),
    );

    expect(await screen.findByText(/Everything is in/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(fake.getOrders()).toMatchObject([{ status: 'preparing' }]);
  });

  it('asks before a sale is cancelled', async () => {
    const fake = openPage(sale);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel the sale' }),
    );

    expect(fake.getOrders()).toMatchObject([{ status: 'paid' }]);
  });

  it('says from when on the money is free', async () => {
    const arrived = new Date(Date.now() - 86_400_000).toISOString();
    openPage(
      { ...sale, status: 'delivered' },
      {
        shipments: [
          shipmentMother.build({
            orderId: 'demo:1',
            direction: 'outbound',
            status: 'delivered',
            events: [{ at: arrived, place: 'Harlow', text: 'Delivered' }],
          }),
        ],
      },
    );

    expect(await screen.findByText(/It is yours from/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows what the buyer isn’t happy with', async () => {
    openPage(
      { ...sale, status: 'delivered' },
      {
        claims: [
          claimMother.build({ orderId: 'demo:1', subject: 'Broken shade' }),
        ],
      },
    );

    expect(await screen.findByText('Broken shade')).toBeInstanceOf(HTMLElement);
  });

  function openPage(
    order: Order,
    seed: {
      readonly shipments?: readonly Shipment[];
      readonly claims?: readonly Claim[];
    } = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideSalesFakes({ orders: [order], ...seed }),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    TestBed.createComponent(SalePage);
    return TestBed.inject(OrderRepositoryFake);
  }
});
