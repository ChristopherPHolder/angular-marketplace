import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import {
  RoutesSeed,
  provideRoutesFakes,
} from '@marketplace/fleet/routes/testing';
import { LateStopsWidget } from '../late-stops-widget/late-stops-widget';

describe(LateStopsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLateStops({ options: { count: 2 } });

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
    mountLateStops({ label: 'In a tab' });

    await screen.findAllByText(shipmentMother.list(1)[0].trackingNumber);
    expect(screen.queryByRole('heading', { name: 'Late stops' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLateStops({ seed: { shipments: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Everything is on time');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLateStops({ seed: { shipments: [] } });

    const words = await screen.findByText('Everything is on time');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLateStops({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['compact-rows', 'table'])(
    'says what matters as “%s”',
    async (design) => {
      mountLateStops({ design });

      expect(
        (await screen.findAllByText(shipmentMother.list(1)[0].trackingNumber))
          .length,
      ).toBeGreaterThan(0);
    },
  );

  function mountLateStops({
    seed = {
      shipments: shipmentMother.list(4, {
        status: 'delayed',
        expectedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RoutesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRoutesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ShipmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LateStopsWidget);
    return repository;
  }
});
