import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { assetTitle } from '@marketplace/entities/asset/model';
import {
  assetMother,
  provideAssetRepositoryFake,
  AssetRepositoryFake,
} from '@marketplace/entities/asset/testing';
import { AssetsPage } from './assets-page';

describe(AssetsPage, () => {
  it('shows what there is', async () => {
    const one = assetMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAssetRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(AssetRepositoryFake).setAssets([one]);
    TestBed.createComponent(AssetsPage);

    expect(
      (await screen.findAllByText(assetTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
