import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import { provideShippingFakes } from '@marketplace/selling/shipping/testing';
import { LabelsAnswer, ParcelLabel } from '@marketplace/selling/shipping/util';
import { ShippingLabelsPage } from './shipping-labels-page';

const LABELS = 'markets/wheels/areas/selling/labels';
const label = (number: string): ParcelLabel => ({
  shipmentId: `demo:${number}`,
  orderId: `demo:o${number}`,
  orderNumber: number,
  carrier: 'Pellworth Post',
  trackingCode: `HH${number}`,
  sender: { name: 'Kicks & Co', address: ['Quay 2'] },
  receiver: { name: `Buyer ${number}`, address: ['Elm Street 1'] },
  weight: 2,
  parcels: 1,
});

describe(ShippingLabelsPage, () => {
  it('prints everything that waits, except what somebody leaves out', async () => {
    openPage({ labels: [label('1'), label('2')], notPacked: [] });
    expect(await printButton(2)).toBeInstanceOf(HTMLElement);

    await userEvent.click(screen.getByRole('checkbox', { name: 'Print 2' }));

    expect(await printButton(1)).toBeInstanceOf(HTMLElement);
  });

  it('makes a label for each parcel, and keeps what it weighs', async () => {
    const { shipments } = openPage({ labels: [label('1')], notPacked: [] });
    const parcels = await screen.findByRole('spinbutton', { name: /Parcels/ });

    await userEvent.clear(parcels);
    await userEvent.type(parcels, '3');
    await userEvent.tab();

    expect(await printButton(3)).toBeInstanceOf(HTMLElement);
    await expect
      .poll(() => shipments.getShipments())
      .toMatchObject([{ parcels: 3 }]);
  });

  it('prints nothing that is too heavy to carry', async () => {
    openPage({ labels: [{ ...label('1'), weight: 60 }], notPacked: [] });

    expect(await screen.findByText(/Too heavy for one parcel/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('button', { name: /Print/ })).toBeNull();
  });

  it('tells buyers once the parcels left', async () => {
    const { shipments } = openPage({ labels: [label('1')], notPacked: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'They are on their way' }),
    );

    expect(await screen.findByText(/On their way: 1/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(shipments.getShipments()).toMatchObject([{ status: 'sent' }]);
  });

  it('says which ones nobody packs yet', async () => {
    openPage({ labels: [], notPacked: [{ id: 'demo:o1', number: '1' }] });

    expect(
      await screen.findByRole('button', { name: 'Start packing them' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const printButton = (count: number) =>
    screen.findByRole('button', { name: `Print ${count} labels` });

  function openPage(answer: LabelsAnswer) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideShippingFakes({
          shipments: answer.labels.map(({ shipmentId, orderId }) =>
            shipmentMother.build({
              id: shipmentId,
              orderId,
              status: 'preparing',
              direction: 'outbound',
            }),
          ),
        }),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(LABELS, answer);
    TestBed.createComponent(ShippingLabelsPage);
    return { shipments: TestBed.inject(ShipmentRepositoryFake) };
  }
});
