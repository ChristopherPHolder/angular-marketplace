import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { shipmentTitle } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import {
  DeliverySeed,
  provideDeliveryFakes,
} from '@marketplace/orders/delivery/testing';
import { DeliveryEstimateWidget } from '../delivery-estimate-widget/delivery-estimate-widget';

const shipment = shipmentMother.build({
  id: 'demo:1',
  status: 'out-for-delivery',
});

describe(DeliveryEstimateWidget, () => {
  it('says how far it is', async () => {
    mountDeliveryEstimate();

    const way = within(await screen.findByRole('list', { name: 'Progress' }));
    const now = way.getByRole('listitem', { current: 'step' });
    expect(now.textContent).toContain('Arrives today');
  });

  it('says what happens next', async () => {
    mountDeliveryEstimate();

    expect(
      await screen.findByText(
        'It is in the van. It comes before eight tonight.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountDeliveryEstimate({ seed: { shipments: [] } });

    const words = await screen.findByText('Nothing is on its way to you');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDeliveryEstimate({
      seed: { shipments: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('Nothing is on its way to you');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDeliveryEstimate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDeliveryEstimate();

    expect(
      (await screen.findAllByText(shipmentTitle(shipment))).length,
    ).toBeGreaterThan(0);
  });

  function mountDeliveryEstimate({
    seed = { shipments: [shipment] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DeliverySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDeliveryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ShipmentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DeliveryEstimateWidget);
    return repository;
  }
});
