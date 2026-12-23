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
  AssetReturnsSeed,
  provideAssetReturnsFakes,
} from '@marketplace/rentals/asset-returns/testing';
import { ArrivingBackWidget } from '../arriving-back-widget/arriving-back-widget';

describe(ArrivingBackWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountArrivingBack({
      seed: { rentals: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is on its way back');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountArrivingBack({ seed: { rentals: [] } });

    const words = await screen.findByText('Nothing is on its way back');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountArrivingBack({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountArrivingBack();

    expect(
      (
        await screen.findAllByText(rentalMother.list(1)[0].assetName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountArrivingBack({
    seed = {
      rentals: rentalMother.list(4, {
        status: 'out',
        until: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AssetReturnsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAssetReturnsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RentalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ArrivingBackWidget);
    return repository;
  }
});
