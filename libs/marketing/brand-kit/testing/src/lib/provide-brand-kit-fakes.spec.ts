import { TestBed } from '@angular/core/testing';
import { MediaAssetRepository } from '@marketplace/entities/media-asset/data-access';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import { BrandKitStore } from '@marketplace/marketing/brand-kit/data-access';
import { provideBrandKitFakes } from './provide-brand-kit-fakes';

describe(provideBrandKitFakes, () => {
  it('starts with a few files', async () => {
    TestBed.configureTestingModule({ providers: [provideBrandKitFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(BrandKitStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideBrandKitFakes({
          mediaAssets: [mediaAssetMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(MediaAssetRepositoryFake).getMediaAssets(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideBrandKitFakes()] });
    TestBed.inject(MediaAssetRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(MediaAssetRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
