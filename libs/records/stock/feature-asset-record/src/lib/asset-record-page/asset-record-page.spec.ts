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
import { assetTitle } from '@marketplace/entities/asset/model';
import {
  assetMother,
  provideAssetRepositoryFake,
  AssetRepositoryFake,
} from '@marketplace/entities/asset/testing';
import { AssetRecordPage } from './asset-record-page';

describe(AssetRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = assetMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAssetRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(AssetRepositoryFake).setAssets([one]);
    TestBed.createComponent(AssetRecordPage);

    expect(
      (await screen.findAllByText(assetTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
