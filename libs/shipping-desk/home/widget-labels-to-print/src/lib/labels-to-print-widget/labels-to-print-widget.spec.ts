import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/shipping-desk/home/testing';
import { LabelsToPrintWidget } from '../labels-to-print-widget/labels-to-print-widget';

describe(LabelsToPrintWidget, () => {
  it('adds up what counts', async () => {
    mountLabelsToPrint();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountLabelsToPrint({
      seed: { shipments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No parcels yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLabelsToPrint({ seed: { shipments: [] } });

    const words = await screen.findByText('No parcels yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLabelsToPrint({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountLabelsToPrint({
    seed = { shipments: shipmentMother.list(4, { status: 'sent' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ShipmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LabelsToPrintWidget);
    return repository;
  }
});
