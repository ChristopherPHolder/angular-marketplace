import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  sellerMother,
  provideSellerRepositoryFake,
  SellerRepositoryFake,
} from '@marketplace/entities/seller/testing';
import { SellersPage } from './sellers-page';

describe(SellersPage, () => {
  it('shows what there is', async () => {
    const one = sellerMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSellerRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(SellerRepositoryFake).setSellers([one]);
    TestBed.createComponent(SellersPage);

    expect(
      (await screen.findAllByText(sellerTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
