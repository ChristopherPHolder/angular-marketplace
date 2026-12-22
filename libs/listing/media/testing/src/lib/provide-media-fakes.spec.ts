import { TestBed } from '@angular/core/testing';
import { MediaAssetRepository } from '@marketplace/entities/media-asset/data-access';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import { MediaStore } from '@marketplace/listing/media/data-access';
import { provideMediaFakes } from './provide-media-fakes';

describe(provideMediaFakes, () => {
  it('starts with a few files', async () => {
    TestBed.configureTestingModule({ providers: [provideMediaFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(MediaStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideMediaFakes({
          mediaAssets: [mediaAssetMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MediaAssetRepositoryFake).getMediaAssets(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideMediaFakes()] });
    TestBed.inject(MediaAssetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MediaAssetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
