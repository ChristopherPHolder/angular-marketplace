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
  ReceivingSeed,
  provideReceivingFakes,
} from '@marketplace/returns-center/receiving/testing';
import { UnmatchedParcelsWidget } from '../unmatched-parcels-widget/unmatched-parcels-widget';

describe(UnmatchedParcelsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnmatchedParcels({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(shipmentMother.list(4).map((one) => one.trackingNumber)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnmatchedParcels({ label: 'In a tab' });

    await screen.findAllByText(shipmentMother.list(1)[0].trackingNumber);
    expect(
      screen.queryByRole('heading', { name: 'Unmatched parcels' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnmatchedParcels({
      seed: { shipments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every parcel is matched');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnmatchedParcels({ seed: { shipments: [] } });

    const words = await screen.findByText('Every parcel is matched');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnmatchedParcels({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnmatchedParcels();

    expect(
      (await screen.findAllByText(shipmentMother.list(1)[0].trackingNumber))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountUnmatchedParcels({
    seed = {
      shipments: shipmentMother.list(4, {
        status: 'lost',
        sentAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReceivingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReceivingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ShipmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnmatchedParcelsWidget);
    return repository;
  }
});
