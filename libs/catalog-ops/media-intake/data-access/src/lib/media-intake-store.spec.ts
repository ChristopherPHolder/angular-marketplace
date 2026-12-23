import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';
import { MediaIntakeStore } from './media-intake-store';

describe(MediaIntakeStore, () => {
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
    expect(store.steps(mediaAssetMother.build({ status: 'ready' }))).toEqual(
      [],
    );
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

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'crop-and-tag-images',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'catalog-ops/media-intake/crop-and-tag-images',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideMediaAssetRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(MediaIntakeStore),
      api: TestBed.inject(ApiClientFake),
      mediaAssetFake: TestBed.inject(MediaAssetRepositoryFake),
    };
  }
});
