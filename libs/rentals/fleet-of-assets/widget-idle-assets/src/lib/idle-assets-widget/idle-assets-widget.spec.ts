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
import { IdleAssetsWidget } from '../idle-assets-widget/idle-assets-widget';

describe(IdleAssetsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountIdleAssets({ options: { count: 2 } });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByText(assetMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountIdleAssets({ label: 'In a tab' });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Standing idle' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountIdleAssets({ seed: { assets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is standing around');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountIdleAssets({ seed: { assets: [] } });

    const words = await screen.findByText('Nothing is standing around');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountIdleAssets({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountIdleAssets();

    expect(
      (await screen.findAllByText(assetMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountIdleAssets({
    seed = { assets: assetMother.list(4, { status: 'available' }) },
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
    TestBed.createComponent(IdleAssetsWidget);
    return repository;
  }
});
