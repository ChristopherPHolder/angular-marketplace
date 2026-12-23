import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { provideDeliveryFakes } from '@marketplace/orders/delivery/testing';
import { TrackDeliveryPage } from './track-delivery-page';

const parcel = (id: string, changes: Partial<Shipment> = {}) =>
  shipmentMother.build({
    id,
    orderId: 'demo:4',
    orderName: '1024',
    direction: 'outbound',
    status: 'out-for-delivery',
    carrier: 'Pellworth Post',
    ...changes,
  });

describe(TrackDeliveryPage, () => {
  it('says first when it is here', async () => {
    openPage([parcel('demo:1')], { id: 'demo:1' });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'It comes today' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds the parcel of an order', async () => {
    openPage([parcel('demo:1'), parcel('demo:2', { orderId: 'demo:8' })], {
      orderId: 'demo:4',
    });

    expect(await screen.findByText('It comes today')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('lets somebody choose between the parcels of an order', async () => {
    openPage([parcel('demo:1'), parcel('demo:2', { status: 'lost' })], {
      orderId: 'demo:4',
    });

    const link = await screen.findByRole('link', {
      name: 'The carrier can’t find it',
    });

    expect(link.getAttribute('href')).toBe('/wheels/orders/delivery/demo:2');
  });

  it('knows where to look for one that was delivered', async () => {
    openPage([parcel('demo:1', { status: 'delivered' })], { id: 'demo:1' });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: /^The neighbours/ }),
    );

    expect(
      screen.getByText('It says delivered, but it isn’t there?'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says when to expect an order nobody packed yet', async () => {
    openPage([], { orderId: 'demo:4' });

    expect(await screen.findByText('It hasn’t left yet')).toBeInstanceOf(
      HTMLElement,
    );
    expect(await screen.findByText(/Mar 20, 2026/)).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again', async () => {
    const fake = openPage([parcel('demo:1')], { id: 'demo:1' }, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('It comes today')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function openPage(
    shipments: readonly Shipment[],
    { id, orderId }: { id?: string; orderId?: string },
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryFakes({
          shipments,
          orders: [
            orderMother.build({
              id: 'demo:4',
              expectedAt: '2026-03-20T12:00:00Z',
            }),
          ],
        }),
        provideApiClientFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap(id ? { id } : {})) },
        },
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'markets/wheels/settings/orders/delivery/delivery-preferences',
      {},
    );
    const fake = TestBed.inject(ShipmentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(TrackDeliveryPage, {
      bindings: [inputBinding('orderId', () => orderId)],
    });
    return fake;
  }
});
