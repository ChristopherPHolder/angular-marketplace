import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';
import {
  DeliveryRunsSeed,
  provideDeliveryRunsFakes,
} from '@marketplace/rentals/delivery-runs/testing';
import { UnassignedWidget } from '../unassigned-widget/unassigned-widget';

describe(UnassignedWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountUnassigned({ seed: { rentals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Everything has a run');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnassigned({ seed: { rentals: [] } });

    const words = await screen.findByText('Everything has a run');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnassigned({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnassigned();

    expect(
      (
        await screen.findAllByText(rentalMother.list(1)[0].assetName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountUnassigned({
    seed = {
      rentals: rentalMother.list(4, {
        status: 'reserved',
        from: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DeliveryRunsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDeliveryRunsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RentalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnassignedWidget);
    return repository;
  }
});
