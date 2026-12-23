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
  VendorReturnsSeed,
  provideVendorReturnsFakes,
} from '@marketplace/returns-center/vendor-returns/testing';
import { AgingReturnsWidget } from '../aging-returns-widget/aging-returns-widget';

describe(AgingReturnsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountAgingReturns({ options: { count: 2 } });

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
    mountAgingReturns({ label: 'In a tab' });

    await screen.findAllByText(shipmentMother.list(1)[0].trackingNumber);
    expect(screen.queryByRole('heading', { name: 'Aging returns' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountAgingReturns({
      seed: { shipments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No return is aging');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAgingReturns({ seed: { shipments: [] } });

    const words = await screen.findByText('No return is aging');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAgingReturns({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAgingReturns();

    expect(
      (await screen.findAllByText(shipmentMother.list(1)[0].trackingNumber))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountAgingReturns({
    seed = {
      shipments: shipmentMother.list(4, {
        status: 'delayed',
        sentAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VendorReturnsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVendorReturnsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ShipmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AgingReturnsWidget);
    return repository;
  }
});
