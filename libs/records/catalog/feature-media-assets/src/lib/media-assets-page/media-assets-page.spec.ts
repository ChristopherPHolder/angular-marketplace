import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { mediaAssetTitle } from '@marketplace/entities/media-asset/model';
import {
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
  MediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';
import { MediaAssetsPage } from './media-assets-page';

describe(MediaAssetsPage, () => {
  it('shows what there is', async () => {
    const one = mediaAssetMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMediaAssetRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(MediaAssetRepositoryFake).setMediaAssets([one]);
    TestBed.createComponent(MediaAssetsPage);

    expect(
      (await screen.findAllByText(mediaAssetTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
