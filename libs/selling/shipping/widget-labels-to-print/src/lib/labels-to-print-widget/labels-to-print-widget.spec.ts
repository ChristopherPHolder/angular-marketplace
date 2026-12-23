import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Shipment } from '@marketplace/entities/shipment/model';
import { shipmentMother } from '@marketplace/entities/shipment/testing';
import { provideShippingFakes } from '@marketplace/selling/shipping/testing';
import { LabelsToPrintWidget } from './labels-to-print-widget';

describe(LabelsToPrintWidget, () => {
  it('counts what waits, and leaves out what already left', async () => {
    mountLabels(['preparing', 'preparing', 'sent']);

    expect(await screen.findByText('2 parcels')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('link', { name: 'Print the labels' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says when everything is packed', async () => {
    mountLabels(['sent']);

    expect(await screen.findByText(/Everything is packed/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountLabels(statuses: readonly Shipment['status'][]) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideShippingFakes({
          shipments: statuses.map((status, index) =>
            shipmentMother.build({
              id: `demo:${index}`,
              status,
              direction: 'outbound',
            }),
          ),
        }),
        provideWidget({ options: {}, context: {} }),
      ],
    });
    TestBed.createComponent(LabelsToPrintWidget);
  }
});
