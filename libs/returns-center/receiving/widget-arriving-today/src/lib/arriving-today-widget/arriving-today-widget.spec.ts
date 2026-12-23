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
import { ArrivingTodayWidget } from '../arriving-today-widget/arriving-today-widget';

describe(ArrivingTodayWidget, () => {
  it('counts down to the next one', async () => {
    mountArrivingToday();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountArrivingToday({
      seed: { shipments: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('Nothing is arriving')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountArrivingToday({
      seed: { shipments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is arriving');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountArrivingToday({ seed: { shipments: [] } });

    const words = await screen.findByText('Nothing is arriving');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountArrivingToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountArrivingToday({
    seed = {
      shipments: [
        shipmentMother.build({
          id: 'demo:1',
          status: 'sent',
          expectedAt: '2030-05-04T10:00:00Z',
        }),
      ],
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
    TestBed.createComponent(ArrivingTodayWidget);
    return repository;
  }
});
