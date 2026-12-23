import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { shipmentTitle } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import {
  MyTourSeed,
  provideMyTourFakes,
} from '@marketplace/fleet/my-tour/testing';
import { NextStopWidget } from '../next-stop-widget/next-stop-widget';

const shipment = shipmentMother.build({
  id: 'demo:1',
  status: 'out-for-delivery',
});

describe(NextStopWidget, () => {
  it('leads to all about it', async () => {
    mountNextStop();

    const link = await screen.findByRole('link', { name: 'Open my tour' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/fleet/my-tour');
  });

  it('disappears when there is nothing to show', async () => {
    mountNextStop({ seed: { shipments: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('You have no stops left');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextStop({ seed: { shipments: [] } });

    const words = await screen.findByText('You have no stops left');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextStop({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNextStop();

    expect(
      (await screen.findAllByText(shipmentTitle(shipment))).length,
    ).toBeGreaterThan(0);
  });

  function mountNextStop({
    seed = { shipments: [shipment] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: MyTourSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideMyTourFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ShipmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextStopWidget);
    return repository;
  }
});
