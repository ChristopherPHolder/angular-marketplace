import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { MediaAssetRepository } from '@marketplace/entities/media-asset/data-access';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import { PicturesStore } from '@marketplace/product-data/pictures/data-access';
import { providePicturesFakes } from './provide-pictures-fakes';

describe(providePicturesFakes, () => {
  it('starts with a few files', async () => {
    TestBed.configureTestingModule({
      providers: [providePicturesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PicturesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePicturesFakes({
          mediaAssets: [mediaAssetMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MediaAssetRepositoryFake).getMediaAssets(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePicturesFakes()] });
    TestBed.inject(MediaAssetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MediaAssetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
