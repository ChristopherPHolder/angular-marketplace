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
  SplitsSeed,
  provideSplitsFakes,
} from '@marketplace/fulfilment/splits/testing';
import { ParcelsPerOrderWidget } from '../parcels-per-order-widget/parcels-per-order-widget';

describe(ParcelsPerOrderWidget, () => {
  it('names the groups and what they come to', async () => {
    mountParcelsPerOrder();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountParcelsPerOrder({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountParcelsPerOrder({
      seed: { shipments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No parcels yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountParcelsPerOrder({ seed: { shipments: [] } });

    const words = await screen.findByText('No parcels yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountParcelsPerOrder({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountParcelsPerOrder({
    seed = { shipments: shipmentMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SplitsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSplitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ShipmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ParcelsPerOrderWidget);
    return repository;
  }
});
