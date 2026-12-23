import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideCollectionRepositoryFake } from '@marketplace/entities/collection/testing';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';
import { VisualStore } from './visual-store';

describe(VisualStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, mediaAssetFake } = createStore();
    mediaAssetFake.setMediaAssets(mediaAssetMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.mediaAssets(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.mediaAssets(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideMediaAssetRepositoryFake(),
        provideCollectionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(VisualStore),
      mediaAssetFake: TestBed.inject(MediaAssetRepositoryFake),
    };
  }
});
