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
import { DeliveryProblemsWidget } from '../delivery-problems-widget/delivery-problems-widget';

describe(DeliveryProblemsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountDeliveryProblems({ options: { count: 2 } });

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
    mountDeliveryProblems({ label: 'In a tab' });

    await screen.findAllByText(shipmentMother.list(1)[0].trackingNumber);
    expect(
      screen.queryByRole('heading', { name: 'Delivery problems' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountDeliveryProblems({
      seed: { shipments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No problems');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDeliveryProblems({ seed: { shipments: [] } });

    const words = await screen.findByText('No problems');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDeliveryProblems({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDeliveryProblems();

    expect(
      (await screen.findAllByText(shipmentMother.list(1)[0].trackingNumber))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountDeliveryProblems({
    seed = {
      shipments: shipmentMother.list(4, {
        status: 'delayed',
        expectedAt: '2026-03-02T10:00:00Z',
      }),
    },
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
    TestBed.createComponent(DeliveryProblemsWidget);
    return repository;
  }
});
