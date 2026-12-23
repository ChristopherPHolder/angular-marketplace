import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';
import { BrandKitStore } from './brand-kit-store';

describe(BrandKitStore, () => {
  it('lists again after something was removed', async () => {
    const { store, mediaAssetFake } = createStore();
    mediaAssetFake.setMediaAssets(mediaAssetMother.list(3));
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
      store.steps(mediaAssetMother.build({ status: 'processing' })),
    ).toContainEqual({ value: 'ready', label: 'Ready for pickup' });
  });

  it('takes a step', async () => {
    const { store, mediaAssetFake } = createStore();
    const mediaAsset = mediaAssetMother.build({ status: 'processing' });
    mediaAssetFake.setMediaAssets([mediaAsset]);

    await expect(store.move(mediaAsset, 'ready')).resolves.toMatchObject({
      status: 'ready',
    });

    expect(mediaAssetFake.getMediaAssets()).toMatchObject([
      { status: 'ready' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideMediaAssetRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(BrandKitStore),
      mediaAssetFake: TestBed.inject(MediaAssetRepositoryFake),
    };
  }
});
