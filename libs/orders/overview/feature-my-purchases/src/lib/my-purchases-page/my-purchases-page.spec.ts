import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { claimMother } from '@marketplace/entities/claim/testing';
import {
  OrderRepositoryFake,
  orderMother,
} from '@marketplace/entities/order/testing';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import {
  OverviewSeed,
  provideOverviewFakes,
} from '@marketplace/orders/overview/testing';
import { MyPurchasesPage } from './my-purchases-page';

const seed: OverviewSeed = {
  orders: [orderMother.build({ id: 'demo:1', status: 'placed' })],
  claims: [
    claimMother.build({ status: 'waiting-for-buyer', subject: 'Broken chair' }),
  ],
  shipments: [
    shipmentMother.build({
      id: 'demo:7',
      status: 'sent',
      direction: 'outbound',
      orderName: 'Oak table',
      expectedAt: new Date(Date.now() + 2 * 86_400_000).toISOString(),
    }),
  ],
};

describe(MyPurchasesPage, () => {
  it('starts with what waits for them, then what comes', async () => {
    openPage();

    expect(
      await screen.findByRole('link', { name: /Answer the seller/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('link', { name: /Pay for it/ })).toBeInstanceOf(
      HTMLElement,
    );
    const parcel = await screen.findByRole('link', { name: 'Oak table' });
    await expect
      .poll(() => parcel.getAttribute('href'))
      .toContain('orders/delivery/demo:7');
  });

  it('works without the parcels', async () => {
    openPage();
    TestBed.inject(ShipmentRepositoryFake).refuse(503);

    expect(
      await screen.findByRole('heading', { name: 'Bought last' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says so before the first order', async () => {
    openPage({ orders: [], claims: [], shipments: [] });

    expect(
      await screen.findByRole('heading', {
        name: 'You haven’t ordered anything yet',
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    openPage(seed, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(OrderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      await screen.findByRole('heading', { name: 'Waiting for you' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(asked = seed, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideOverviewFakes(asked),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.inject(OrderRepositoryFake).refuse(refusal);
    TestBed.createComponent(MyPurchasesPage);
  }
});
