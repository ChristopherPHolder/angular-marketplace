import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AssetRepositoryFake,
  assetMother,
} from '@marketplace/entities/asset/testing';
import {
  FleetOfAssetsSeed,
  provideFleetOfAssetsFakes,
} from '@marketplace/rentals/fleet-of-assets/testing';
import { MostRentedWidget } from '../most-rented-widget/most-rented-widget';

describe(MostRentedWidget, () => {
  it('names the groups and what they come to', async () => {
    mountMostRented();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountMostRented({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountMostRented({ seed: { assets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no assets');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMostRented({ seed: { assets: [] } });

    const words = await screen.findByText('There are no assets');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMostRented({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMostRented({
    seed = { assets: assetMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FleetOfAssetsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFleetOfAssetsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MostRentedWidget);
    return repository;
  }
});
