import { TestBed } from '@angular/core/testing';
import { MediaAssetRepository } from '@marketplace/entities/media-asset/data-access';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import { provideVisualFakes } from './provide-visual-fakes';

describe(provideVisualFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideVisualFakes({
          mediaAssets: [mediaAssetMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MediaAssetRepositoryFake).getMediaAssets(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideVisualFakes()] });
    TestBed.inject(MediaAssetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MediaAssetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
