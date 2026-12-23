import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  AssetRepositoryFake,
  assetMother,
  provideAssetRepositoryFake,
} from '@marketplace/entities/asset/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import { FleetOfAssetsStore } from './fleet-of-assets-store';

describe(FleetOfAssetsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, assetFake } = createStore();
    assetFake.setAssets(assetMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(assetMother.build({ status: 'available' })),
    ).toContainEqual({ value: 'workshop', label: 'Send to the workshop' });
    expect(store.steps(assetMother.build({ status: 'retired' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, assetFake } = createStore();
    const asset = assetMother.build({ status: 'available' });
    assetFake.setAssets([asset]);

    await expect(store.move(asset, 'workshop')).resolves.toMatchObject({
      status: 'workshop',
    });

    expect(assetFake.getAssets()).toMatchObject([{ status: 'workshop' }]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/rentals/fleet-of-assets/set-maintenance-buffers';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-maintenance-buffers'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-maintenance-buffers', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideAssetRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(FleetOfAssetsStore),
      api: TestBed.inject(ApiClientFake),
      assetFake: TestBed.inject(AssetRepositoryFake),
    };
  }
});
