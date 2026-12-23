import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { mediaAssetTitle } from '@marketplace/entities/media-asset/model';
import {
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
  MediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';
import { MediaAssetRecordPage } from './media-asset-record-page';

describe(MediaAssetRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = mediaAssetMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMediaAssetRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(MediaAssetRepositoryFake).setMediaAssets([one]);
    TestBed.createComponent(MediaAssetRecordPage);

    expect(
      (await screen.findAllByText(mediaAssetTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
